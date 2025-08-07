import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Heart, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import OptimizedImage from './OptimizedImage';

interface PortfolioShowcaseProps {
  currentPersona: string;
}

const PortfolioShowcase = ({ currentPersona }: PortfolioShowcaseProps) => {
  const [activeCategory, setActiveCategory] = useState('mehndi');

  const portfolioData = {
    'modern-couple': {
      title: 'Trendy & Viral-Ready',
      categories: ['TikTok Moments', 'Instagram Stories', 'Boomerang Magic', 'Dance Videos'],
      style: 'Fun, energetic, social media optimized'
    },
    'traditional-family': {
      title: 'Elegant Cultural Heritage',
      categories: ['Nikah Ceremonies', 'Traditional Portraits', 'Family Gatherings', 'Religious Events'],
      style: 'Sophisticated, respectful, culturally rich'
    },
    'corporate-clients': {
      title: 'Professional Excellence',
      categories: ['Executive Headshots', 'Corporate Events', 'Team Photography', 'Brand Shoots'],
      style: 'Clean, professional, business-focused'
    },
    'luxury-events': {
      title: 'Premium Luxury Experience',
      categories: ['Destination Weddings', 'Luxury Venues', 'Celebrity Events', 'High-End Portraits'],
      style: 'Exclusive, premium, sophisticated'
    }
  };

  const currentData = portfolioData[currentPersona] || portfolioData['modern-couple'];

  const images = [
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop'
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            {currentData.title}
          </h2>
          <p className="text-xl text-purple-200 mb-8">
            Portfolio dynamically optimized for {currentData.style}
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {currentData.categories.map((category, index) => (
              <Button
                key={category}
                variant={activeCategory === category.toLowerCase() ? "default" : "outline"}
                className={`rounded-full px-6 py-2 transition-all duration-300 ${
                  activeCategory === category.toLowerCase()
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'border-white/30 text-white hover:bg-white/10'
                }`}
                onClick={() => setActiveCategory(category.toLowerCase())}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Dynamic Portfolio Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer transform transition-all duration-500 hover:scale-105"
            >
              <OptimizedImage
                src={image}
                alt={`Portfolio ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                priority={index < 4}
                onLoad={() => {}}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                      <Heart className="w-5 h-5" />
                      <span className="text-sm">2.4k</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Share2 className="w-5 h-5" />
                      <Play className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Platform-specific badge */}
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full px-3 py-1">
                <span className="text-white text-xs font-medium">
                  {currentPersona === 'modern-couple' ? 'TikTok Ready' : 
                   currentPersona === 'corporate-clients' ? 'LinkedIn Pro' : 
                   currentPersona === 'luxury-events' ? 'Premium' : 'Cultural'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Performance Metrics */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Dynamic Portfolio Performance
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-400 mb-2">94%</div>
              <div className="text-purple-200 text-sm">Portfolio Engagement Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">3.2M</div>
              <div className="text-purple-200 text-sm">Total Views Across Platforms</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">847</div>
              <div className="text-purple-200 text-sm">Bookings This Quarter</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">$2.1M</div>
              <div className="text-purple-200 text-sm">Revenue Generated</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioShowcase;
