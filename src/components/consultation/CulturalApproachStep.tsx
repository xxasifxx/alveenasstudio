import React from 'react';
import { motion } from 'framer-motion';
import { ConsultationState } from '@/types/ConsultationTypes';

interface CulturalApproachStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const CulturalApproachStep: React.FC<CulturalApproachStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const handleSelection = (approach: string) => {
    onSelection({ culturalApproach: approach as any });
    setTimeout(() => onNext(), 300);
  };

  const culturalOptions = [
    {
      id: 'very-traditional',
      title: 'Very Traditional / Conservative',
      description: 'Deep respect for religious and cultural protocols, elder guidance valued',
      icon: '🕌',
      emphasis: 'We honor traditional values with complete understanding'
    },
    {
      id: 'mixed',
      title: 'Mix of Traditional & Modern',
      description: 'Honoring heritage while embracing contemporary aesthetics',
      icon: '⚖️',
      emphasis: 'Our specialty - balancing both worlds beautifully',
      featured: true
    },
    {
      id: 'mostly-modern',
      title: 'Mostly Modern with Cultural Respect',
      description: 'Contemporary approach while honoring important traditions',
      icon: '✨',
      emphasis: 'Modern storytelling rooted in cultural understanding'
    },
    {
      id: 'progressive',
      title: 'Progressive / Contemporary',
      description: 'Forward-thinking while maintaining cultural authenticity',
      icon: '🌟',
      emphasis: 'Progressive Pakistani aesthetics with artistic freedom'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-3xl mx-auto px-4"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-4">
          Your Family's Cultural Approach
        </h2>
        <p className="text-lg text-muted-foreground">
          This helps us ensure our photography honors your values authentically
        </p>
      </div>

      <div className="space-y-4">
        {culturalOptions.map((option) => (
          <motion.button
            key={option.id}
            onClick={() => handleSelection(option.id)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className={`w-full border rounded-lg p-6 text-left transition-all hover:shadow-lg group ${
              option.featured
                ? 'bg-primary/5 border-primary border-2'
                : 'bg-card border-border hover:border-primary'
            }`}
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">{option.icon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {option.title}
                  </h3>
                  {option.featured && (
                    <span className="text-xs font-bold px-2 py-1 rounded-full bg-primary text-primary-foreground">
                      ALVEENA'S SPECIALTY
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground mb-2">
                  {option.description}
                </p>
                <p className="text-sm text-primary/80 italic">
                  {option.emphasis}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-muted-foreground">
          🎭 <span className="font-semibold">Cultural Authenticity Guarantee:</span> We understand nuances others miss
        </p>
      </div>
    </motion.div>
  );
};

export default CulturalApproachStep;
