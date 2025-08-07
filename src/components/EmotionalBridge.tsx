import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Heart, Camera, Star, Users } from 'lucide-react';
import { storyBridges } from '../content/StoryContent';

interface EmotionalBridgeProps {
  bridgeType: 'hero-to-portfolio' | 'portfolio-to-services' | 'services-to-contact' | 'inspiration-to-action';
  className?: string;
}

const EmotionalBridge: React.FC<EmotionalBridgeProps> = ({ 
  bridgeType, 
  className = '' 
}) => {
  const getBridgeContent = () => {
    // Find the bridge content by ID from the array
    const findBridge = (id: string) => storyBridges.find(bridge => bridge.id === id);
    
    switch (bridgeType) {
      case 'hero-to-portfolio': {
        const bridge = findBridge('hero-to-portfolio');
        return {
          icon: Camera,
          title: bridge?.title || 'Now See Your Story Come to Life',
          message: bridge?.message || 'Discover how we transform sacred moments into timeless memories.',
          cta: 'View Our Portfolio',
          gradient: 'from-yellow-400/10 to-yellow-600/10',
          iconColor: 'text-yellow-400'
        };
      }
      
      case 'portfolio-to-services': {
        const bridge = findBridge('portfolio-to-services');
        return {
          icon: Heart,
          title: bridge?.title || 'Feeling Inspired? Here\'s How We Create These Sacred Moments',
          message: bridge?.message || 'Discover how we can create this same magic for your family\'s most precious moments.',
          cta: 'Explore Our Services',
          gradient: 'from-yellow-500/10 to-yellow-700/10',
          iconColor: 'text-yellow-500'
        };
      }
      
      case 'services-to-contact': {
        const bridge = findBridge('services-to-contact');
        return {
          icon: Star,
          title: bridge?.title || 'Ready to Begin Your Family\'s Sacred Moment Journey?',
          message: bridge?.message || 'Let\'s start planning how we\'ll preserve your family\'s most treasured celebrations.',
          cta: 'Start Your Journey',
          gradient: 'from-yellow-600/10 to-yellow-800/10',
          iconColor: 'text-yellow-600'
        };
      }
      
      case 'inspiration-to-action': {
        return {
          icon: Users,
          title: 'Your Family\'s Story Awaits',
          message: 'Every Pakistani family has a unique story. Let us help you tell yours with the honor and beauty it deserves.',
          cta: 'Begin Your Journey',
          gradient: 'from-yellow-300/10 to-yellow-500/10',
          iconColor: 'text-yellow-300'
        };
      }
      
      default:
        return {
          icon: Heart,
          title: 'Your Journey Continues',
          message: 'Every moment is precious. Let us help preserve yours.',
          cta: 'Learn More',
          gradient: 'from-gray-500/10 to-gray-600/10',
          iconColor: 'text-gray-400'
        };
    }
  };

  const bridgeContent = getBridgeContent();
  if (!bridgeContent) return null;

  const IconComponent = bridgeContent.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`relative py-16 px-8 ${className}`}
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-transparent"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Decorative top line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent mx-auto mb-8"
        ></motion.div>

        {/* Icon with animated background */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center mb-6"
        >
          <div className={`p-4 bg-gradient-to-r ${bridgeContent.gradient} rounded-full border border-yellow-400/20 relative`}>
            {/* Pulsing effect */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 rounded-full"
            ></motion.div>
            <IconComponent className={`w-8 h-8 ${bridgeContent.iconColor} relative z-10`} />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-2xl md:text-3xl font-playfair text-yellow-400 mb-4"
        >
          {bridgeContent.title}
        </motion.h3>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg text-gray-300 font-playfair leading-relaxed mb-6 max-w-3xl mx-auto"
        >
          {bridgeContent.message}
        </motion.p>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center space-x-3"
        >
          <span className="text-yellow-200 font-playfair italic text-lg">
            {bridgeContent.cta}
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-5 h-5 text-yellow-400" />
          </motion.div>
        </motion.div>

        {/* Decorative bottom line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1, delay: 0.7 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent mx-auto mt-8"
        ></motion.div>

        {/* Sacred Moments reinforcement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-6"
        >
          <p className="text-yellow-400/60 font-playfair text-sm italic">
            Sacred Moments, Captured Forever
          </p>
        </motion.div>
      </div>

      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-yellow-400 rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-yellow-400 rounded-full"></div>
        <div className="absolute top-1/2 right-1/3 w-16 h-16 border border-yellow-400 rounded-full"></div>
      </div>
    </motion.div>
  );
};

export default EmotionalBridge;
