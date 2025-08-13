import React from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageModalProps {
  title: string;
  image: string;
  alt: string;
  content?: string;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  currentIndex: number;
  totalItems: number;
  type: 'story' | 'collage';
  // Optional preview images for adjacent items
  prevImage?: string;
  nextImage?: string;
}

const ImageModal: React.FC<ImageModalProps> = ({
  title,
  image,
  alt,
  content,
  onClose,
  onNext,
  onPrev,
  currentIndex,
  totalItems,
  type,
  prevImage,
  nextImage
}) => {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-yellow-400 z-10"
          aria-label="Close modal"
        >
          <X className="h-6 w-6" />
        </button>
        
        {/* Navigation Arrows with Preview */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center z-10">
          <button
            onClick={onPrev}
            className="text-white hover:text-yellow-400 bg-black/50 rounded-full p-2 group relative"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
            
            {/* Preview of previous image */}
            {prevImage && (
              <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <img 
                  src={prevImage} 
                  alt="Previous image preview" 
                  className="w-full h-full object-cover rounded border border-yellow-400/30"
                />
              </div>
            )}
          </button>
        </div>
        
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center z-10">
          <button
            onClick={onNext}
            className="text-white hover:text-yellow-400 bg-black/50 rounded-full p-2 group relative"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
            
            {/* Preview of next image */}
            {nextImage && (
              <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <img 
                  src={nextImage} 
                  alt="Next image preview" 
                  className="w-full h-full object-cover rounded border border-yellow-400/30"
                />
              </div>
            )}
          </button>
        </div>
        
        <div className="p-8">
          {type === 'story' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <img
                  src={image}
                  alt={alt}
                  className="w-full h-64 md:h-80 object-cover rounded-lg"
                  loading="lazy" 
                  decoding="async"
                />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-ballet gold-text-gradient mb-6">
                  {title}
                </h3>
                {content && (
                  <p className="text-gray-300 leading-relaxed font-playfair text-lg">
                    {content}
                  </p>
                )}
                
                {/* Progress Indicator */}
                <div className="mt-6 flex items-center space-x-2">
                  {Array.from({ length: totalItems }).map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 w-2 rounded-full ${
                        index === currentIndex ? 'bg-yellow-400' : 'bg-gray-600'
                      }`}
                    />
                  ))}
                  <span className="text-gray-400 text-sm ml-2">
                    {currentIndex + 1} of {totalItems}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <>
              <h3 className="text-2xl md:text-3xl font-ballet gold-text-gradient mb-6 text-center">
                {title}
              </h3>
              <img
                src={image}
                alt={alt}
                className="w-full rounded-lg"
                loading="lazy" 
                decoding="async"
              />
              
              {/* Progress Indicator for Collages */}
              <div className="mt-6 flex items-center justify-center space-x-2">
                {Array.from({ length: totalItems }).map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 w-2 rounded-full ${
                      index === currentIndex ? 'bg-yellow-400' : 'bg-gray-600'
                    }`}
                  />
                ))}
                <span className="text-gray-400 text-sm ml-2">
                  {currentIndex + 1} of {totalItems}
                </span>
              </div>
            </>
          )}
        </div>
        
        {/* Keyboard navigation instructions */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-400 text-xs">
          Use arrow keys to navigate • Esc to close
        </div>
      </motion.div>
    </div>
  );
};

export default ImageModal;

