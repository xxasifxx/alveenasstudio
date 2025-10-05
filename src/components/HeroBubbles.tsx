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

  // WhatsApp handler
  const handleWhatsAppClick = (bubble?: BubbleData) => {
    let message = "Hi Alveena! I'm interested in your photography services.";
    
    if (bubble) {
      message = `Hi Alveena! I'm interested in ${bubble.title} photography. Can we discuss my ${bubble.category} event?`;
    }
    
    const whatsappUrl = `https://wa.me/923460346072?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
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
          className="text-lg md:text-xl text-gray-300 font-playfair italic mb-12 max-w-3xl"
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
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button 
            size="lg" 
            onClick={() => handleWhatsAppClick()}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
          >
            <Camera className="mr-2 h-5 w-5" />
            WhatsApp: Quick Consultation
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 px-8 py-6 text-lg"
          >
            View Portfolio First
          </Button>
        </motion.div>
      </div>

      {/* Floating Portfolio Bubbles - Desktop */}
      <div className="hidden md:block">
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
            onClick={() => handleWhatsAppClick(bubble)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleWhatsAppClick(bubble);
              }
            }}
          >
            <motion.div
              className="relative"
              animate={{
                scale: expandedBubble === bubble.id ? 1.15 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Base Bubble - Larger for better interaction */}
              <div className="w-32 h-32 lg:w-36 lg:h-36 rounded-full overflow-hidden border-3 border-yellow-400/60 shadow-xl shadow-yellow-400/30 hover:border-yellow-400/80 transition-all duration-300 flex items-center justify-center">
                <div className="w-[200%] h-[200%] flex items-center justify-center">
                  <OptimizedImage
                    src={bubble.image}
                    alt={bubble.title}
                    className="min-w-full min-h-full object-cover hover:scale-110 transition-transform duration-300"
                    priority={true}
                    onLoad={() => {}}
                  />
                </div>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {expandedBubble === bubble.id && (
                  <motion.div
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-72 bg-black/95 backdrop-blur-md rounded-xl p-5 border border-yellow-400/40 shadow-2xl"
                    initial={{ opacity: 0, y: -10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="text-yellow-400 font-playfair text-xl font-semibold mb-2">
                      {bubble.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                      {bubble.description}
                    </p>
                    <Button 
                      size="sm" 
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWhatsAppClick(bubble);
                      }}
                    >
                      WhatsApp: Discuss This
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Mobile Bubble Grid */}
      <div className="md:hidden absolute bottom-20 left-0 right-0 z-20 px-4">
        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
          {heroData.bubbles.map((bubble, index) => (
            <motion.div
              key={bubble.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 + 0.6 }}
              onClick={() => handleWhatsAppClick(bubble)}
              className="aspect-square rounded-xl overflow-hidden border-2 border-yellow-400/50 shadow-lg active:scale-95 transition-transform"
            >
              <div className="w-full h-full flex items-center justify-center overflow-hidden">
                <OptimizedImage
                  src={bubble.image}
                  alt={bubble.title}
                  className="min-w-full min-h-full object-cover"
                  priority={false}
                  onLoad={() => {}}
                />
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-gray-400 text-sm mt-4 font-playfair">
          Tap any image to discuss your event via WhatsApp
        </p>
      </div>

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
