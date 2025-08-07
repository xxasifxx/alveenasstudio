import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart, Users, Star, Award, MapPin } from 'lucide-react';
import { photographerPersonality } from '../content/StoryContent';

interface PhotographerStoryProps {
  variant?: 'hero' | 'portfolio' | 'services' | 'contact' | 'full';
  className?: string;
}

const PhotographerStory: React.FC<PhotographerStoryProps> = ({ 
  variant = 'full', 
  className = '' 
}) => {
  const getVariantContent = () => {
    switch (variant) {
      case 'hero':
        return {
          title: "Meet Alveena Asif",
          subtitle: "Your Cultural Heritage, Beautifully Preserved",
          content: photographerPersonality.culturalBackground,
          showCredentials: false,
          showValues: false,
          compact: true
        };
      
      case 'portfolio':
        return {
          title: "Through Alveena's Culturally-Aware Lens",
          subtitle: "Understanding What Each Moment Means to Your Family",
          content: photographerPersonality.approach,
          showCredentials: false,
          showValues: true,
          compact: true
        };
      
      case 'services':
        return {
          title: "Alveena's Approach to Your Family's Sacred Moments",
          subtitle: "Cultural Understanding Meets Artistic Excellence",
          content: photographerPersonality.familyPhilosophy,
          showCredentials: true,
          showValues: false,
          compact: false
        };
      
      case 'contact':
        return {
          title: "A Personal Invitation from Alveena",
          subtitle: "Let's Begin Your Family's Sacred Moment Journey",
          content: photographerPersonality.personalTouch,
          showCredentials: false,
          showValues: false,
          compact: true
        };
      
      default: // 'full'
        return {
          title: "Meet Alveena Asif",
          subtitle: "Your Family's Story, Told with Cultural Authenticity",
          content: photographerPersonality.culturalBackground,
          showCredentials: true,
          showValues: true,
          compact: false
        };
    }
  };

  const variantContent = getVariantContent();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`bg-gradient-to-r from-black/80 via-gray-900/80 to-black/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 ${variantContent.compact ? 'md:p-6' : 'md:p-8'} relative overflow-hidden ${className}`}
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-24 h-24 border border-yellow-400/10 rounded-full -translate-y-12 translate-x-12"></div>
      <div className="absolute bottom-0 left-0 w-16 h-16 border border-yellow-400/5 rounded-full translate-y-8 -translate-x-8"></div>
      
      <div className="relative z-10">
        {/* Header Section */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full border border-yellow-400/30">
              <Camera className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
          
          <h3 className="text-2xl md:text-3xl font-playfair text-yellow-400 mb-2">
            {variantContent.title}
          </h3>
          
          <p className="text-lg text-gray-300 font-playfair italic">
            {variantContent.subtitle}
          </p>
        </div>

        {/* Main Content */}
        <div className="text-center mb-6">
          <p className="text-gray-300 font-playfair leading-relaxed text-lg">
            {variantContent.content}
          </p>
        </div>

        {/* Cultural Understanding Section */}
        {!variantContent.compact && (
          <div className="mb-6 p-4 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 rounded-lg border border-yellow-400/20">
            <h4 className="text-yellow-400 font-playfair text-lg mb-3 text-center">
              Deep Cultural Understanding
            </h4>
            <p className="text-gray-300 font-playfair leading-relaxed text-center">
              {photographerPersonality.culturalUnderstanding}
            </p>
          </div>
        )}

        {/* Values Section */}
        {variantContent.showValues && (
          <div className="mb-6">
            <h4 className="text-yellow-400 font-playfair text-lg mb-4 text-center">
              Values That Guide Every Celebration
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {photographerPersonality.values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center space-x-3 p-3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-lg border border-gray-600/20"
                >
                  <div className="p-2 bg-yellow-500/20 rounded-full">
                    <Heart className="w-4 h-4 text-yellow-400" />
                  </div>
                  <span className="text-gray-300 font-playfair">
                    {value}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Trust Builders / Credentials */}
        {variantContent.showCredentials && (
          <div className="mb-6">
            <h4 className="text-yellow-400 font-playfair text-lg mb-4 text-center">
              Why Pakistani Families Trust Alveena
            </h4>
            <div className="space-y-3">
              {photographerPersonality.trustBuilders.map((builder, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start space-x-3 p-3 bg-gradient-to-r from-yellow-500/5 to-yellow-600/5 rounded-lg border border-yellow-400/10"
                >
                  <div className="p-2 bg-yellow-500/20 rounded-full mt-1">
                    {index === 0 && <Award className="w-4 h-4 text-yellow-400" />}
                    {index === 1 && <Star className="w-4 h-4 text-yellow-400" />}
                    {index === 2 && <Users className="w-4 h-4 text-yellow-400" />}
                    {index === 3 && <Heart className="w-4 h-4 text-yellow-400" />}
                    {index === 4 && <MapPin className="w-4 h-4 text-yellow-400" />}
                  </div>
                  <p className="text-gray-300 font-playfair leading-relaxed">
                    {builder}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Family Philosophy Section */}
        {variant === 'full' && (
          <div className="p-4 bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-lg border border-gray-600/20">
            <h4 className="text-yellow-400 font-playfair text-lg mb-3 text-center">
              Alveena's Family-Centered Philosophy
            </h4>
            <p className="text-gray-300 font-playfair leading-relaxed text-center italic">
              "{photographerPersonality.familyPhilosophy}"
            </p>
          </div>
        )}

        {/* Call to Action based on variant */}
        {variant === 'contact' && (
          <div className="text-center mt-6">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-4"></div>
            <p className="text-yellow-200 font-playfair italic">
              Ready to begin your family's sacred moment journey with someone who truly understands your traditions?
            </p>
          </div>
        )}

        {variant === 'services' && (
          <div className="text-center mt-6">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-4"></div>
            <p className="text-yellow-200 font-playfair italic">
              Every package is designed with Pakistani family values and traditions in mind
            </p>
          </div>
        )}

        {variant === 'portfolio' && (
          <div className="text-center mt-6">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-4"></div>
            <p className="text-yellow-200 font-playfair italic">
              Each image reflects deep understanding of Pakistani celebration traditions
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PhotographerStory;

