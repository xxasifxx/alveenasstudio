
import React, { useState } from 'react';

interface CircularCarouselLayoutProps {
  images: string[];
  title: string;
  description: React.ReactNode;
  finalStatement?: React.ReactNode;
}

const CircularCarouselLayout = ({ images, title, description, finalStatement }: CircularCarouselLayoutProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) return null;

  return (
    <div className="w-full py-12 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Interactive image grid */}
          <div className="space-y-6">
            {/* Main featured image */}
            <div className="w-full h-96 rounded-2xl overflow-hidden shadow-xl">
              <img
                src={images[activeIndex]}
                alt={`Featured ${activeIndex + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            
            {/* Thumbnail navigation */}
            <div className="flex gap-3 justify-center">
              {images.map((src, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-16 h-16 rounded-lg overflow-hidden transition-all ${
                    index === activeIndex 
                      ? 'ring-3 ring-yellow-400 scale-110' 
                      : 'hover:scale-105 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={src}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Text content */}
          <div className="space-y-6">
            <h3 className="text-3xl md:text-4xl font-bold text-yellow-200 font-playfair">
              {title}
            </h3>
            <div className="text-gray-100 text-lg leading-relaxed">
              {description}
            </div>
            {finalStatement && (
              <div className="text-lg text-yellow-100 italic font-playfair border-l-4 border-yellow-400 pl-4">
                {finalStatement}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-screen overlay for expanded view */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Expanded view"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white text-2xl hover:text-yellow-400"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default CircularCarouselLayout;
