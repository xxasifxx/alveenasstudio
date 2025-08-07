import React, { useState, useEffect } from 'react';
import { Camera, Heart, Star, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import OptimizedImage from './OptimizedImage';
import { PortfolioSkeleton } from './LoadingFallbacks';

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState('weddings');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading time for demonstration
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { id: 'weddings', name: 'Weddings', description: 'Sacred unions captured with reverence' },
    { id: 'portraits', name: 'Portraits', description: 'Timeless elegance in every frame' },
    { id: 'events', name: 'Events', description: 'Celebrations that honor tradition' },
    { id: 'family', name: 'Family', description: 'Generations united in love' }
  ];

  const portfolioImages = {
    weddings: [
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&h=600&fit=crop'
    ],
    portraits: [
      'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&h=600&fit=crop'
    ],
    events: [
      'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop'
    ],
    family: [
      'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop'
    ]
  };

  const currentImages = portfolioImages[activeCategory] || portfolioImages.weddings;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % currentImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + currentImages.length) % currentImages.length);
  };

  if (isLoading) {
    return <PortfolioSkeleton />;
  }

  return (
    <section className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Ornate background decorations */}
      <div className="absolute top-20 right-20 w-40 h-40 border border-yellow-400/10 rounded-full"></div>
      <div className="absolute bottom-20 left-20 w-28 h-28 border-2 border-yellow-400/15 rounded-full"></div>
      <div className="absolute top-1/2 right-10 w-20 h-20 border border-yellow-400/8 rounded-full"></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-ballet gold-text-gradient mb-6">
            Our Sacred Portfolio
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6"></div>
          <p className="text-2xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
            "Each frame tells a story of love, tradition, and timeless moments"
          </p>
        </div>

        {/* Category Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              className={`px-8 py-4 text-lg font-playfair transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700'
                  : 'border-yellow-400/40 text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400/60'
              }`}
              onClick={() => {
                setActiveCategory(category.id);
                setCurrentImageIndex(0);
              }}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Featured Image Carousel */}
        <div className="mb-12">
          <div className="relative max-w-4xl mx-auto group">
            <div className="relative overflow-hidden rounded-3xl ornate-border-deluxe">
              <OptimizedImage
                src={currentImages[currentImageIndex]}
                alt={`${activeCategory} photography`}
                className="w-full h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
                priority={true}
                onLoad={() => {}}
              />
              
              {/* Overlay with navigation */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <h3 className="text-2xl font-playfair mb-2">
                        {categories.find(c => c.id === activeCategory)?.name}
                      </h3>
                      <p className="text-gray-300">
                        {categories.find(c => c.id === activeCategory)?.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="w-6 h-6" />
                      <Eye className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Navigation buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-yellow-400 p-3 rounded-full transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-yellow-400 p-3 rounded-full transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {currentImages.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-500 hover:scale-105 ${
                index === currentImageIndex ? 'ring-2 ring-yellow-400' : ''
              }`}
              onClick={() => setCurrentImageIndex(index)}
            >
              <OptimizedImage
                src={image}
                alt={`${activeCategory} ${index + 1}`}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                priority={index < 4}
                onLoad={() => {}}
              />
              
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between text-white">
                    <span className="text-sm font-medium">View</span>
                    <Camera className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-10 py-4 text-xl font-semibold transition-all duration-300 hover:scale-105"
          >
            <Camera className="mr-2 h-5 w-5" />
            View Complete Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
