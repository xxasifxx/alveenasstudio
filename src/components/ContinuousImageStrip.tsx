import React, { useState, useEffect, useRef } from "react";

interface ContinuousImageStripProps {
  images: string[];
  narratives: React.ReactNode[];
  blurbs?: string[][];
  finalStatements?: React.ReactNode[];
  duration: number;
  maxWidth: number;
  maxHeight: number;
  onActiveImageChange?: (index: number) => void;
}

const ContinuousImageStrip = ({
  images,
  narratives,
  blurbs,
  finalStatements,
  duration,
  maxWidth,
  maxHeight,
  onActiveImageChange,
}: ContinuousImageStripProps) => {
  const [isPaused, setIsPaused] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageAspectRatios, setImageAspectRatios] = useState<number[]>([]);
  const animationRef = useRef<number>();
  const stripRef = useRef<HTMLDivElement>(null);

  // Load all images and calculate their aspect ratios
  useEffect(() => {
    const loadImages = async () => {
      const ratios = await Promise.all(
        images.map((src) => {
          return new Promise<number>((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img.width / img.height);
            img.onerror = () => resolve(16 / 9); // fallback ratio
            img.src = src;
          });
        })
      );
      setImageAspectRatios(ratios);
    };

    if (images.length > 0) {
      loadImages();
    }
  }, [images]);

  // Calculate total strip width and individual image widths
  const imageWidths = imageAspectRatios.map(ratio => ratio * maxHeight);
  const totalStripWidth = imageWidths.reduce((sum, width) => sum + width, 0);
  
  // For single image with multiple narratives, we need to create virtual segments
  const isMultiNarrative = images.length === 1 && narratives.length > 1;
  const effectiveSegmentCount = isMultiNarrative ? narratives.length : images.length;

  // Animation loop for continuous image strip
  useEffect(() => {
    if (!isPaused && totalStripWidth > 0) {
      const animate = () => {
        setAnimationProgress(prev => {
          const newProgress = (prev + (100 / (duration * 60))) % 100;
          
          // Calculate which image is currently most visible
          const currentOffset = (newProgress / 100) * totalStripWidth;
          let accumulatedWidth = 0;
          let newActiveIndex = 0;
          
          for (let i = 0; i < imageWidths.length; i++) {
            if (currentOffset >= accumulatedWidth && currentOffset < accumulatedWidth + imageWidths[i]) {
              newActiveIndex = i;
              break;
            }
            accumulatedWidth += imageWidths[i];
          }
          
          if (newActiveIndex !== activeImageIndex) {
            setActiveImageIndex(newActiveIndex);
            onActiveImageChange?.(newActiveIndex);
          }
          
          return newProgress;
        });
        
        animationRef.current = requestAnimationFrame(animate);
      };
      
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused, duration, totalStripWidth, imageWidths, activeImageIndex, onActiveImageChange]);

  if (imageAspectRatios.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex w-full h-full">
      {/* Image container */}
      <div 
        className="relative"
        style={{
          width: maxWidth,
          height: maxHeight,
          minHeight: 290,
          overflow: "hidden",
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="w-full h-full relative overflow-hidden">
          {/* Continuous horizontal strip of all images */}
          <div
            className="flex h-full"
            style={{
              width: `${totalStripWidth * 2}px`, // Double width for seamless loop
              height: "100%",
              transform: `translateX(-${(animationProgress / 100) * totalStripWidth}px)`,
              transition: isPaused ? 'none' : 'transform 0.016s linear',
            }}
          >
            {/* First set of images */}
            {images.map((src, index) => (
              <img
                key={`first-${index}`}
                src={src}
                alt={`Image ${index + 1}`}
                className="flex-shrink-0 object-cover rounded-2xl border-2 border-white/70 shadow-lg"
                style={{
                  width: `${imageWidths[index]}px`,
                  height: "100%",
                }}
              />
            ))}
            {/* Duplicate set for seamless loop */}
            {images.map((src, index) => (
              <img
                key={`second-${index}`}
                src={src}
                alt={`Image ${index + 1} duplicate`}
                className="flex-shrink-0 object-cover rounded-2xl border-2 border-white/70 shadow-lg"
                style={{
                  width: `${imageWidths[index]}px`,
                  height: "100%",
                }}
              />
            ))}
          </div>
        </div>
        
        {/* Fade overlays */}
        <div 
          className="absolute top-0 left-0 h-full w-12 md:w-16 pointer-events-none z-10"
          style={{
            background: "linear-gradient(to right, rgba(0,0,0,0.6) 0%, transparent 100%)"
          }}
        />
        <div 
          className="absolute top-0 right-0 h-full w-12 md:w-16 pointer-events-none z-10"
          style={{
            background: "linear-gradient(to left, rgba(0,0,0,0.6) 0%, transparent 100%)"
          }}
        />
      </div>
      
      {/* Text content area */}
      <div className="flex-1 flex flex-col justify-center max-w-[450px] px-2 md:px-4 w-full" style={{height: `${maxHeight}px`}}>
        {/* Top spacer - 20% of image height */}
        <div style={{height: `${maxHeight * 0.2}px`}}></div>
        
        {/* Content area - 60% of image height */}
        <div className="flex-1 flex flex-col justify-center" style={{height: `${maxHeight * 0.6}px`, maxHeight: `${maxHeight * 0.6}px`}}>
          {/* Active narrative */}
          <div className="mb-3 text-center md:text-left w-full transition-opacity duration-500">
            {narratives[activeImageIndex]}
          </div>
          
          {/* Active blurbs */}
          {blurbs && blurbs[activeImageIndex] && blurbs[activeImageIndex].length > 0 && (
            <div className="mb-3 w-full transition-opacity duration-500">
              <div className="text-xs md:text-sm text-white/90 leading-tight">
                {blurbs[activeImageIndex].map((blurb, index) => (
                  <div key={index} className="mb-2 last:mb-0">
                    {blurb}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Active final statement */}
          {finalStatements && finalStatements[activeImageIndex] && (
            <div className="text-xs md:text-sm text-yellow-100 italic font-playfair drop-shadow-lg transition-opacity duration-500 text-center md:text-left leading-tight">
              {finalStatements[activeImageIndex]}
            </div>
          )}
        </div>
        
        {/* Bottom spacer - 20% of image height */}
        <div style={{height: `${maxHeight * 0.2}px`}}></div>
      </div>
    </div>
  );
};

export default ContinuousImageStrip;
