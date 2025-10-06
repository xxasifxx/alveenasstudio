import React from 'react';
import { motion } from 'framer-motion';
import { ConsultationState } from '@/types/ConsultationTypes';
import { getToneForDecisionMaker } from '@/utils/toneAdapter';

interface PainPointDetectionStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const PainPointDetectionStep: React.FC<PainPointDetectionStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const tone = getToneForDecisionMaker(consultationState.decisionMaker);
  
  const handleSelection = (painPoint: string) => {
    onSelection({ primaryPainPoint: painPoint as any });
    setTimeout(() => onNext(), 300);
  };

  const painPoints = [
    {
      id: 'venue',
      title: 'Venue & Logistics',
      description: 'Unique space, technical challenges, or location concerns',
      icon: '🏛️',
      image: 'https://images.unsplash.com/photo-1519167758481-83f29da1a56e?w=600&q=80'
    },
    {
      id: 'timeline',
      title: 'Time Pressure',
      description: 'Short timeline or urgent booking needed',
      icon: '⏰',
      image: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?w=600&q=80'
    },
    {
      id: 'cultural-balance',
      title: 'Cultural Authenticity',
      description: 'Balance between traditional and modern approaches',
      icon: '🎨',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&q=80'
    },
    {
      id: 'privacy',
      title: 'Privacy & Modesty',
      description: 'Gender separation or ladies-only coverage needs',
      icon: '🔒',
      image: 'https://images.unsplash.com/photo-1583952734649-cf6f6c20a75e?w=600&q=80'
    },
    {
      id: 'vendor-trauma',
      title: 'Previous Bad Experience',
      description: 'Concerned after disappointing vendor experience',
      icon: '⚠️',
      image: 'https://images.unsplash.com/photo-1573497491208-6b1acb260507?w=600&q=80'
    },
    {
      id: 'budget-concern',
      title: 'Budget Questions',
      description: 'Want to understand investment and value',
      icon: '💎',
      image: 'https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=600&q=80'
    },
    {
      id: 'none',
      title: 'No Specific Concerns',
      description: 'Let\'s explore your vision together',
      icon: '✨',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-playfair gold-text-gradient mb-4">
          Before We Continue...
        </h2>
        <p className="text-lg text-muted-foreground font-playfair">
          {tone.emphasis === 'family-honor'
            ? "What's most important to ensure your family's celebration is honored beautifully?"
            : tone.emphasis === 'traditional-respect'
            ? "What concerns you most as we plan this sacred celebration?"
            : "What's your biggest concern or question about photography?"}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {painPoints.map((painPoint) => (
          <motion.button
            key={painPoint.id}
            onClick={() => handleSelection(painPoint.id)}
            className="relative overflow-hidden bg-card border-2 border-gold-warm/30 rounded-lg p-6 text-left transition-all hover:border-gold-warm hover:shadow-lg hover:shadow-gold-warm/20 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background opacity-90"></div>
            <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity">
              <img 
                src={painPoint.image} 
                alt={painPoint.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10 flex items-start gap-4">
              <span className="text-4xl drop-shadow-lg">{painPoint.icon}</span>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gold-warm mb-2 font-playfair">
                  {painPoint.title}
                </h3>
                <p className="text-sm text-foreground/90 font-playfair">
                  {painPoint.description}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default PainPointDetectionStep;