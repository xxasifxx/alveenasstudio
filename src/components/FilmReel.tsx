import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, ChevronLeft, ChevronRight } from "lucide-react";

export interface ReelImageItem {
  id?: string;
  src: string;
  alt: string;
  title?: string;
  caption?: string;
}

interface FilmReelProps {
  title?: string;
  images: ReelImageItem[];
  speed?: number; // px/s
  direction?: "left" | "right";
  onSelect?: (index: number) => void;
}

// Enhanced film reel with user controls for better UX
const FilmReel: React.FC<FilmReelProps> = ({
  title,
  images,
  speed = 18,
  direction = "left",
  onSelect,
}) => {
  const [pos, setPos] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentSpeed, setCurrentSpeed] = useState(speed);
  const start = useRef({ x: 0, pos: 0 });
  const raf = useRef<number>();
  const containerRef = useRef<HTMLDivElement>(null);

  const ITEM_W = 272; // 16rem + gap
  const GAP = 16;
  const TOTAL = ITEM_W + GAP;
  const max = images.length * TOTAL;
  const loop = [...images, ...images, ...images];

  // Handle auto-scrolling animation with true infinite scrolling
  useEffect(() => {
    if (dragging || isPaused) return;
    
    const tick = () => {
      setPos((p) => {
        const dir = direction === "left" ? 1 : -1;
        const n = p + currentSpeed * dir * 0.016;
        
        // Ensure true infinite scrolling in both directions
        if (dir > 0 && n >= max) {
          return n - max;
        } else if (dir < 0 && n <= 0) {
          // For right-to-left scrolling, wrap around when reaching the start
          return max + n;
        }
        return n;
      });
      raf.current = requestAnimationFrame(tick);
    };
    
    // Start animation immediately regardless of direction
    raf.current = requestAnimationFrame(tick);
    return () => raf.current && cancelAnimationFrame(raf.current);
  }, [dragging, currentSpeed, direction, max, isPaused]);

  // Handle keyboard navigation for accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!containerRef.current?.contains(document.activeElement)) return;
      
      switch (e.key) {
        case "ArrowLeft":
          moveReel("left");
          break;
        case "ArrowRight":
          moveReel("right");
          break;
        case " ": // Space key
          e.preventDefault();
          togglePause();
          break;
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPaused]);

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  const moveReel = (dir: "left" | "right") => {
    const moveAmount = TOTAL;
    const moveDir = dir === "left" ? -1 : 1;
    
    setPos((p) => {
      const newPos = p + (moveAmount * moveDir);
      if (newPos >= max) return newPos - max;
      if (newPos <= -max) return newPos + max;
      return newPos;
    });
  };

  const changeSpeed = (newSpeed: number) => {
    setCurrentSpeed(newSpeed);
  };

  const down = (x: number) => {
    setDragging(true);
    start.current = { x, pos };
  };
  
  const move = (x: number) => {
    if (!dragging) return;
    const dx = x - start.current.x;
    const n = start.current.pos - dx;
    
    // Improved infinite scrolling for manual dragging
    if (n >= max) {
      // Wrap around when dragging past the end
      setPos(n - max);
      start.current = { x, pos: n - max };
    } else if (n <= 0) {
      // Wrap around when dragging past the beginning
      // This ensures consistent behavior with the auto-scrolling
      setPos(max + n);
      start.current = { x, pos: max + n };
    } else {
      setPos(n);
    }
  };
  
  const up = () => setDragging(false);

  return (
    <div className="relative mb-8" ref={containerRef}>
      <div className="flex items-center justify-between mb-3">
        {title && <h3 className="text-2xl font-playfair text-yellow-400">{title}</h3>}
        
        {/* User controls for better UX */}
        <div className={`flex items-center space-x-3 ${!title ? 'ml-auto' : ''}`}>
          <div className="flex items-center space-x-1">
            <button 
              onClick={() => moveReel("left")}
              className="p-1 rounded-full bg-yellow-400/20 hover:bg-yellow-400/40 transition-colors"
              aria-label="Move reel left"
            >
              <ChevronLeft className="h-4 w-4 text-yellow-400" />
            </button>
            
            <button 
              onClick={togglePause}
              className="p-1 rounded-full bg-yellow-400/20 hover:bg-yellow-400/40 transition-colors"
              aria-label={isPaused ? "Play reel" : "Pause reel"}
            >
              {isPaused ? (
                <Play className="h-4 w-4 text-yellow-400" />
              ) : (
                <Pause className="h-4 w-4 text-yellow-400" />
              )}
            </button>
            
            <button 
              onClick={() => moveReel("right")}
              className="p-1 rounded-full bg-yellow-400/20 hover:bg-yellow-400/40 transition-colors"
              aria-label="Move reel right"
            >
              <ChevronRight className="h-4 w-4 text-yellow-400" />
            </button>
          </div>
          
          {/* Speed control */}
          <div className="hidden sm:flex items-center space-x-2">
            <span className="text-xs text-gray-400">Speed:</span>
            <select 
              value={currentSpeed}
              onChange={(e) => changeSpeed(Number(e.target.value))}
              className="text-xs bg-black/50 border border-yellow-400/20 rounded text-yellow-400 px-1 py-0.5"
              aria-label="Reel speed"
            >
              <option value="5">Slow</option>
              <option value="15">Medium</option>
              <option value="25">Fast</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Accessible instructions */}
      <p className="text-xs text-gray-400 mb-2">
        <span className="sr-only">Accessibility instructions: </span>
        Use arrow keys to navigate, space to pause/play when focused
      </p>
      
      <div
        className="overflow-hidden bg-black/50 rounded-xl border border-yellow-400/20 p-3 cursor-grab active:cursor-grabbing"
        onMouseDown={(e) => down(e.clientX)}
        onMouseMove={(e) => move(e.clientX)}
        onMouseUp={up}
        onMouseLeave={up}
        onTouchStart={(e) => down(e.touches[0].clientX)}
        onTouchMove={(e) => move(e.touches[0].clientX)}
        onTouchEnd={up}
        tabIndex={0}
        role="region"
        aria-label={`${title || 'Photo'} film reel, ${images.length} images`}
      >
        <div
          className="flex gap-4 will-change-transform transition-transform"
          style={{ 
            transform: `translateX(-${pos}px)`, 
            width: `${loop.length * TOTAL}px`,
            transitionProperty: dragging ? 'none' : 'transform'
          }}
        >
          {loop.map((img, i) => (
            <motion.button
              key={`${img.id}-${i}`}
              className="flex-shrink-0 w-64 h-40 relative group rounded-lg overflow-hidden border border-yellow-400/30 hover-scale focus:outline-none focus:ring-2 focus:ring-yellow-400"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => !dragging && onSelect?.(i % images.length)}
              aria-label={`View ${img.title || "image"}`}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" decoding="async" />
              {/* Film perforation bar */}
              <div className="absolute left-0 top-0 bottom-0 w-3 bg-black/80 flex flex-col justify-evenly items-center">
                {Array.from({ length: 8 }).map((_, k) => (
                  <div key={k} className="w-2 h-1 bg-yellow-400/60 rounded-full" />
                ))}
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-300 grid place-items-center">
                <p className="text-white text-sm font-playfair italic">{img.caption || img.title || "View story"}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilmReel;
