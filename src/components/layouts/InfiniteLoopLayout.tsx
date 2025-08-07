
import React, { useState } from 'react';

interface InfiniteLoopLayoutProps {
  images: string[];
  title: string;
  description: React.ReactNode;
  finalStatement?: React.ReactNode;
}

const InfiniteLoopLayout = ({ images, title, description, finalStatement }: InfiniteLoopLayoutProps) => {
  const [isPaused, setIsPaused] = useState(false);

  if (!images.length) return null;

  return (
    <div className="w-full py-12 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-6xl mx-auto px-6">
        {/* Text content first */}
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-6 text-yellow-200 font-playfair">
            {title}
          </h3>
          <div className="mb-6 text-gray-100 text-lg leading-relaxed max-w-3xl mx-auto">
            {description}
          </div>
          {finalStatement && (
            <div className="text-lg text-yellow-100 italic font-playfair">
              {finalStatement}
            </div>
          )}
        </div>

        {/* Horizontal scrolling gallery - slower, more controlled */}
        <div 
          className="relative overflow-hidden rounded-2xl bg-black/20 p-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div 
            className={`flex gap-6 ${isPaused ? '' : 'animate-[scroll_60s_linear_infinite]'}`}
            style={{
              width: `${images.length * 2 * 300}px`,
            }}
          >
            {/* Duplicate images for seamless loop */}
            {[...images, ...images].map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="flex-shrink-0 w-72 h-48 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
              >
                <img
                  src={src}
                  alt={`Gallery image ${(index % images.length) + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-${images.length * 300}px); }
          }
        `
      }} />
    </div>
  );
};

export default InfiniteLoopLayout;
