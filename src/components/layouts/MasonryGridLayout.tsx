
import React from 'react';

interface MasonryGridLayoutProps {
  images: string[];
  title: string;
  description: React.ReactNode;
  finalStatement?: React.ReactNode;
}

const MasonryGridLayout = ({ images, title, description, finalStatement }: MasonryGridLayoutProps) => {
  if (!images.length) return null;

  return (
    <div className="w-full py-12 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-6xl mx-auto px-6">
        {/* Text content at top */}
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

        {/* Clean grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <div
              key={index}
              className={`relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div className={`${index === 0 ? 'h-96' : 'h-48'}`}>
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MasonryGridLayout;
