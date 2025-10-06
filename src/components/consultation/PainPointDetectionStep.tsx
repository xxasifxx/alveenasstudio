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
      title: 'Venue Concerns',
      description: 'Unique venue, challenging space, or technical requirements',
      icon: '🏛️'
    },
    {
      id: 'timeline',
      title: 'Time Pressure',
      description: 'Short timeline or urgent booking needed',
      icon: '⏰'
    },
    {
      id: 'cultural-balance',
      title: 'Cultural Authenticity',
      description: 'Balance between traditional and modern approaches',
      icon: '🎭'
    },
    {
      id: 'privacy',
      title: 'Privacy & Modesty',
      description: 'Gender separation or ladies-only coverage needs',
      icon: '🔒'
    },
    {
      id: 'vendor-trauma',
      title: 'Previous Bad Experience',
      description: 'Concerned after disappointing vendor experience',
      icon: '⚠️'
    },
    {
      id: 'budget-concern',
      title: 'Budget Questions',
      description: 'Want to understand investment and value',
      icon: '💎'
    },
    {
      id: 'none',
      title: 'No Specific Concerns',
      description: "Let's explore your vision together",
      icon: '✨'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-4xl mx-auto px-4"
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
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-card border border-border rounded-lg p-6 text-left transition-all hover:border-primary hover:shadow-lg group"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">{painPoint.icon}</span>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {painPoint.title}
                </h3>
                <p className="text-sm text-muted-foreground">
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
