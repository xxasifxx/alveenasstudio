import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroContent, BubbleData } from '@/content/HeroContent';
import OptimizedImage from './OptimizedImage';

interface HeroBubblesProps {
  content?: HeroContent;
  onBubbleClick?: (category: string) => void;
}

const HeroBubbles: React.FC<HeroBubblesProps> = ({ 
  content,
  onBubbleClick 
}) => {
  const [expandedBubble, setExpandedBubble] = useState<string | null>(null);

  // Use provided content or fallback to default
  const heroData = content || {
    mainTitle: "Alveena Asif",
    subtitle: "Capturing the poetry of human connection through timeless photography",
    ctaText: "Begin Your Story",
    bubbles: []
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Main Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 text-center">
        <motion.h1 
          className="text-6xl md:text-8xl font-ballet gold-text-gradient mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {heroData.mainTitle}
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl text-gray-300 font-playfair italic mb-12 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {heroData.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-4 text-xl font-semibold transition-all duration-300 hover:scale-105"
          >
            <Camera className="mr-2 h-5 w-5" />
            {heroData.ctaText}
          </Button>
        </motion.div>
      </div>

      {/* Floating Portfolio Bubbles */}
      {heroData.bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute z-20 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-black rounded-full"
          tabIndex={0}
          role="button"
          aria-label={`View ${bubble.title} gallery`}
          style={{ 
            left: bubble.position.x, 
            top: bubble.position.y,
            transform: 'translate(-50%, -50%)'
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 0.6, 
            delay: heroData.bubbles.findIndex(b => b.id === bubble.id) * 0.15 + 0.8 
          }}
          onHoverStart={() => setExpandedBubble(bubble.id)}
          onHoverEnd={() => setExpandedBubble(null)}
          onClick={() => onBubbleClick?.(bubble.category)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onBubbleClick?.(bubble.category);
            }
          }}
        >
          <motion.div
            className="relative"
            animate={{
              scale: expandedBubble === bubble.id ? 1.2 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            {/* Base Bubble - Improved touch targets */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-yellow-400/50 shadow-lg shadow-yellow-400/20">
              <OptimizedImage
                src={bubble.image}
                alt={bubble.title}
                className="w-full h-full object-cover"
                priority={true}
                onLoad={() => {}}
              />
            </div>

            {/* Expanded Content */}
            <AnimatePresence>
              {expandedBubble === bubble.id && (
                <motion.div
                  className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-64 bg-black/90 backdrop-blur-md rounded-xl p-4 border border-yellow-400/30"
                  initial={{ opacity: 0, y: -10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-yellow-400 font-playfair text-lg font-semibold mb-2">
                    {bubble.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-3">
                    {bubble.description}
                  </p>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full border-yellow-400/40 text-yellow-400 hover:bg-yellow-400/10"
                    onClick={() => onBubbleClick?.(bubble.category)}
                  >
                    See Stories Like Yours
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      ))}

      {/* Subtle Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 right-1/4 w-40 h-40 border border-yellow-400/10 rounded-full"></div>
        <div className="absolute bottom-1/3 left-1/4 w-28 h-28 border-2 border-yellow-400/15 rounded-full"></div>
        <div className="absolute top-1/2 left-1/6 w-20 h-20 border border-yellow-400/8 rounded-full"></div>
      </div>
    </section>
  );
};

export default HeroBubbles;
