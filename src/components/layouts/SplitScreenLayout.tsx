
import React, { useState } from 'react';

interface SplitScreenLayoutProps {
  images: string[];
  title: string;
  description: React.ReactNode;
  finalStatement?: React.ReactNode;
}

const SplitScreenLayout = ({ images, title, description, finalStatement }: SplitScreenLayoutProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!images.length) return null;

  return (
    <div className="w-full py-12 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[500px]">
          {/* Left: Image showcase */}
          <div className="space-y-6">
            <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-xl">
              <img
                src={images[currentImageIndex]}
                alt={`Showcase ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            
            {/* Navigation dots */}
            {images.length > 1 && (
              <div className="flex justify-center gap-3">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentImageIndex 
                        ? 'bg-yellow-400 scale-125' 
                        : 'bg-white/50 hover:bg-white/80'
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <h3 className="text-3xl md:text-4xl font-bold text-yellow-200 font-playfair">
              {title}
            </h3>
            <div className="text-gray-100 text-lg leading-relaxed">
              {description}
            </div>
            {finalStatement && (
              <div className="text-lg text-yellow-100 italic font-playfair border-l-4 border-yellow-400 pl-6">
                {finalStatement}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplitScreenLayout;
