import React from 'react';
import { motion } from 'framer-motion';
import { ConsultationState } from '@/types/ConsultationTypes';

interface VenueIntelligenceStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const VenueIntelligenceStep: React.FC<VenueIntelligenceStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const handleSelection = (status: string) => {
    onSelection({ venueStatus: status as any });
    setTimeout(() => onNext(), 300);
  };

  const venueOptions = [
    {
      id: 'booked',
      title: 'Venue Already Booked',
      description: "We'd love to hear about it - we may have experience there!",
      icon: '✅'
    },
    {
      id: 'looking',
      title: 'Still Looking for Venue',
      description: 'We can help guide you toward photography-friendly spaces',
      icon: '🔍'
    },
    {
      id: 'challenges',
      title: 'Have Venue Challenges',
      description: 'Technical, cultural, or logistical concerns with the venue',
      icon: '⚡'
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
          Tell Us About Your Venue
        </h2>
        <p className="text-lg text-muted-foreground">
          Understanding your venue helps us prepare to capture every beautiful moment perfectly
        </p>
      </div>

      <div className="space-y-4">
        {venueOptions.map((option) => (
          <motion.button
            key={option.id}
            onClick={() => handleSelection(option.id)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full bg-card border border-border rounded-lg p-6 text-left transition-all hover:border-primary hover:shadow-lg group"
          >
            <div className="flex items-center gap-4">
              <span className="text-4xl">{option.icon}</span>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {option.title}
                </h3>
                <p className="text-muted-foreground">
                  {option.description}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default VenueIntelligenceStep;
