import React, { useEffect, useState } from "react";

interface StoryBlurbCarouselProps {
  blurbs: string[];
  duration?: number; // total time to cycle through all blurbs (seconds)
}

const StoryBlurbCarousel: React.FC<StoryBlurbCarouselProps> = ({
  blurbs,
  duration = 18,
}) => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (blurbs.length <= 1) return;
    
    // Calculate timing to show each blurb for equal portions of the panning duration
    const perBlurb = (duration * 1000) / blurbs.length;
    const fadeOutTime = 500; // 500ms fade out for smoother transitions
    
    const timer = setTimeout(() => {
      // Start fade out
      setIsTransitioning(true);
      
      // After fade out, change content and fade in
      setTimeout(() => {
        setCurrent((c) => (c + 1) % blurbs.length);
        setIsTransitioning(false);
      }, fadeOutTime);
    }, perBlurb - fadeOutTime);
    
    return () => clearTimeout(timer);
  }, [current, blurbs.length, duration]);

  return (
    <div className="relative min-h-[3.5rem] flex flex-col items-start justify-center overflow-hidden">
      <div
        className={`transition-opacity duration-500 ease-in-out text-left md:text-left
        ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
      >
        <span className="block text-sm md:text-base text-yellow-50 font-playfair drop-shadow-lg leading-snug">
          {blurbs[current]}
        </span>
      </div>
    </div>
  );
};

export default StoryBlurbCarousel;
