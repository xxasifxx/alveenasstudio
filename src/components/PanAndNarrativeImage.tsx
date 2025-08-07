import React, { useRef, useEffect, useState } from "react";

interface PanAndNarrativeImageProps {
  src: string;
  alt: string;
  narrative: React.ReactNode;
  animatePan: boolean;
  duration?: number; // in seconds
  maxWidth?: number;
  maxHeight?: number;
  finalStatement?: React.ReactNode;
  overlay?: boolean;
  viewportMode?: boolean; // New prop for restricted viewport panning
}

const PanAndNarrativeImage: React.FC<PanAndNarrativeImageProps> = ({
  src,
  alt,
  narrative,
  animatePan,
  duration = 18,
  maxWidth = 1200,
  maxHeight = 700,
  finalStatement,
  overlay,
  viewportMode = false,
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [imageAspectRatio, setImageAspectRatio] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);
  const animationRef = useRef<number>();


  // Enable pan based on mode and image characteristics
  useEffect(() => {
    if (!imgRef.current || !animatePan) {
      setShouldAnimate(false);
      return;
    }
    const handle = () => {
      const img = imgRef.current!;
      const aspectRatio = img.naturalWidth / img.naturalHeight;
      setImageAspectRatio(aspectRatio);
      
      if (viewportMode) {
        // For viewport mode, only animate if image is actually wider than viewport
        const imageWidthAtHeight = aspectRatio * maxHeight;
        const shouldPan = imageWidthAtHeight > maxWidth;
        setShouldAnimate(shouldPan);
        console.log(`Image dimensions: ${img.naturalWidth}x${img.naturalHeight}, aspect: ${aspectRatio.toFixed(2)}`);
        console.log(`At ${maxHeight}px height, image would be ${imageWidthAtHeight.toFixed(0)}px wide`);
        console.log(`Viewport is ${maxWidth}px wide, should pan: ${shouldPan}`);
      } else {
        // For standard mode, check aspect ratio
        setShouldAnimate(aspectRatio >= 1.5);
      }
    };
    if (imgRef.current.complete) {
      handle();
    } else {
      imgRef.current.onload = handle;
    }
  }, [src, animatePan, viewportMode, maxWidth, maxHeight]);

  // Handle smooth animation with proper pause behavior
  useEffect(() => {
    if (!shouldAnimate || !viewportMode) return;

    const animate = () => {
      if (!isPaused) {
        setAnimationProgress(prev => {
          const increment = 100 / (duration * 60); // 60fps
          return (prev + increment) % 100;
        });
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [shouldAnimate, viewportMode, isPaused, duration]);



  return (
    <div
      className="relative flex flex-col items-center justify-end shadow-lg rounded-2xl bg-black/60 mx-auto"
      style={{
        maxWidth,
        maxHeight,
        aspectRatio: `${maxWidth} / ${maxHeight}`,
        width: "100%",
        height: "100%",
        minHeight: 290,
        overflow: "hidden",
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="w-full h-full relative overflow-hidden">
        {viewportMode && shouldAnimate ? (
          // Single image with smooth pan using object-position
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            style={{
              objectFit: "cover",
              width: `${imageAspectRatio * maxHeight}px`,
              height: "100%",
              objectPosition: `${(animationProgress / 100) * 100}% center`,
              transition: isPaused ? 'none' : 'object-position 0.016s linear',
            }}
            className="rounded-2xl border-2 border-white/70 shadow-lg"
          />
        ) : (
          // Single image for non-viewport mode or non-animating images
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            style={{
              objectFit: viewportMode ? "cover" : "cover",
              objectPosition: !viewportMode && shouldAnimate
                ? "left center"
                : "center center",
              width: shouldAnimate ? "auto" : "100%",
              height: "100%",
              minWidth: shouldAnimate ? "100%" : "100%",
              minHeight: "100%",
              maxHeight: "100%",
              transition: "object-position 0.8s cubic-bezier(0.55,0,0.1,1)",
              ...(shouldAnimate && !isPaused
                ? {
                    animation: `pan-horizontal ${duration}s linear forwards`,
                  }
                : {}),
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
            className="rounded-2xl border-2 border-white/70 shadow-lg"
          />
        )}
        

        
        {/* CSS keyframes for non-viewport mode */}
        {shouldAnimate && !viewportMode && (
        <style>{`
          @keyframes pan-horizontal {
            0% {
              object-position: left center;
            }
            95% {
              object-position: right center;
            }
            100% {
              object-position: right center;
            }
          }
        `}</style>
        )}
      </div>
      {/* Optionally overlay narrative/final statement for baby/family collage */}
      {overlay && (
        <div className="absolute bottom-0 left-0 w-full px-2 md:px-8 pb-3 md:pb-8 z-20 pointer-events-none transition-opacity duration-1000">
          <div
            className="max-w-3xl mx-auto"
            style={{
              color: "#fff",
              textShadow: "0 2px 14px rgba(20,20,24,0.6)",
            }}
          >
            {narrative}
          </div>
          {finalStatement && (
            <div className="mt-5 text-xl md:text-2xl text-yellow-100 italic font-playfair drop-shadow-lg text-center transition-opacity duration-700">
              {finalStatement}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PanAndNarrativeImage;
