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
      image: 'https://images.unsplash.com/photo-1519-1b-c-8d7e-0a0a0d-7d-be-8e0e?w=600&q=80'
    },
    {
      id: 'timeline',
      title: 'Time Pressure',
      description: 'Short timeline or urgent booking needed',
      icon: '⏰',
      image: 'https://images.unsplash.com/photo-1501-1c7f5-bc68-d2a8-2cdd-7ecd?w=600&q=80'
    },
    {
      id: 'cultural-balance',
      title: 'Cultural Authenticity',
      description: 'Balance between traditional and modern approaches',
      icon: '🎨',
      image: 'https://images.unsplash.com/photo-1583-c2-f5-d8-b92-c8f-d2-c8d?w=600&q=80'
    },
    {
      id: 'privacy',
      title: 'Privacy & Modesty',
      description: 'Gender separation or ladies-only coverage needs',
      icon: '🔒',
      image: 'https://images.unsplash.com/photo-1583-8d-f5-cc-b8-c8d-1c-d8-c?w=600&q=80'
    },
    {
      id: 'vendor-trauma',
      title: 'Previous Bad Experience',
      description: 'Concerned after disappointing vendor experience',
      icon: '⚠️',
      image: 'https://images.unsplash.com/photo-1573-a-c8-f5-d8-cc-8d-b8-c8?w=600&q=80'
    },
    {
      id: 'budget-concern',
      title: 'Budget Questions',
      description: 'Want to understand investment and value',
      icon: '💎',
      image: 'https://images.unsplash.com/photo-1633-b8-f5-d2-c8-cc-8d-b8-c?w=600&q=80'
    },
    {
      id: 'none',
      title: 'No Specific Concerns',
      description: 'Let\'s explore your vision together',
      icon: '✨',
      image: 'https://images.unsplash.com/photo-1511-c8-d2-c8-c8-d8-c8-d8?w=600&q=80'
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
        <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-4">
          Before We Continue...
        </h2>
        <p className="text-lg text-muted-foreground">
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
            className="relative overflow-hidden bg-card border border-primary/20 rounded-lg p-6 text-left transition-all hover:border-primary hover:shadow-lg group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
              <img 
                src={painPoint.image} 
                alt={painPoint.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10 flex items-start gap-4">
              <span className="text-4xl">{painPoint.icon}</span>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-primary mb-2">
                  {painPoint.title}
                </h3>
                <p className="text-sm text-foreground/90">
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