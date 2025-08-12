import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export interface ReelImageItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
}

interface FilmReelProps {
  title: string;
  images: ReelImageItem[];
  speed?: number; // px/s
  direction?: "left" | "right";
  onSelect?: (index: number) => void;
}

// Lightweight infinite film reel used on FamilyReturn; clicks are delegated to parent (modal)
const FilmReel: React.FC<FilmReelProps> = ({
  title,
  images,
  speed = 18,
  direction = "left",
  onSelect,
}) => {
  const [pos, setPos] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef({ x: 0, pos: 0 });
  const raf = useRef<number>();

  const ITEM_W = 272; // 16rem + gap
  const GAP = 16;
  const TOTAL = ITEM_W + GAP;
  const max = images.length * TOTAL;
  const loop = [...images, ...images, ...images];

  useEffect(() => {
    if (dragging) return;
    const tick = () => {
      setPos((p) => {
        const dir = direction === "left" ? 1 : -1;
        const n = p + speed * dir * 0.016;
        if (dir > 0 && n >= max) return n - max;
        if (dir < 0 && n <= -max) return n + max;
        return n;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => raf.current && cancelAnimationFrame(raf.current);
  }, [dragging, speed, direction, max]);

  const down = (x: number) => {
    setDragging(true);
    start.current = { x, pos };
  };
  const move = (x: number) => {
    if (!dragging) return;
    const dx = x - start.current.x;
    const n = start.current.pos - dx;
    if (n >= max) {
      setPos(n - max);
      start.current = { x, pos: n - max };
    } else if (n <= -max) {
      setPos(n + max);
      start.current = { x, pos: n + max };
    } else {
      setPos(n);
    }
  };
  const up = () => setDragging(false);

  return (
    <div className="relative mb-8">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-2xl font-playfair text-yellow-400">{title}</h3>
        <span className="text-xs text-gray-400 hidden sm:block">{direction === "left" ? "←" : "→"} auto</span>
      </div>
      <div
        className="overflow-hidden bg-black/50 rounded-xl border border-yellow-400/20 p-3 cursor-grab active:cursor-grabbing"
        onMouseDown={(e) => down(e.clientX)}
        onMouseMove={(e) => move(e.clientX)}
        onMouseUp={up}
        onMouseLeave={up}
        onTouchStart={(e) => down(e.touches[0].clientX)}
        onTouchMove={(e) => move(e.touches[0].clientX)}
        onTouchEnd={up}
      >
        <div
          className="flex gap-4 will-change-transform"
          style={{ transform: `translateX(-${pos}px)`, width: `${loop.length * TOTAL}px` }}
        >
          {loop.map((img, i) => (
            <motion.button
              key={`${img.id}-${i}`}
              className="flex-shrink-0 w-64 h-40 relative group rounded-lg overflow-hidden border border-yellow-400/30 hover-scale"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => !dragging && onSelect?.(i % images.length)}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" decoding="async" />
              {/* Film perforation bar */}
              <div className="absolute left-0 top-0 bottom-0 w-3 bg-black/80 flex flex-col justify-evenly items-center">
                {Array.from({ length: 8 }).map((_, k) => (
                  <div key={k} className="w-2 h-1 bg-yellow-400/60 rounded-full" />
                ))}
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 grid place-items-center">
                <p className="text-white text-sm font-playfair italic">{img.title || "View story"}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilmReel;
