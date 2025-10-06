import React from 'react';
import { motion } from 'framer-motion';
import { ConsultationState } from '@/types/ConsultationTypes';

interface PrivacyPreferencesStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const PrivacyPreferencesStep: React.FC<PrivacyPreferencesStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const handleSelection = (preference: string) => {
    onSelection({ privacyNeeds: preference as any });
    setTimeout(() => onNext(), 300);
  };

  const privacyOptions = [
    {
      id: 'strict-gender-separation',
      title: 'Strict Gender Separation Required',
      description: 'Complete separation of male and female coverage teams and spaces',
      icon: '🚫',
      details: 'Female photographer for ladies events, male photographer for gents events'
    },
    {
      id: 'ladies-only-preferred',
      title: 'Ladies-Only Events Preferred',
      description: 'Some events for women only, requiring female photographer',
      icon: '👩',
      details: 'We provide experienced female photographers for mehndi, dholki, and ladies celebrations'
    },
    {
      id: 'flexible',
      title: 'Flexible with Modesty Guidelines',
      description: 'Mixed events acceptable with understanding of hijab and modesty',
      icon: '🤝',
      details: 'Photographer understands and respects when to not photograph certain moments'
    },
    {
      id: 'not-applicable',
      title: 'Not a Concern',
      description: 'Standard mixed-gender photography approach works for us',
      icon: '✨',
      details: 'No specific gender separation requirements'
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
          Privacy & Modesty Preferences
        </h2>
        <p className="text-lg text-muted-foreground">
          We deeply respect your family's values and can accommodate any level of privacy needed
        </p>
      </div>

      <div className="space-y-4">
        {privacyOptions.map((option) => (
          <motion.button
            key={option.id}
            onClick={() => handleSelection(option.id)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full bg-card border border-border rounded-lg p-6 text-left transition-all hover:border-primary hover:shadow-lg group"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">{option.icon}</span>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {option.title}
                </h3>
                <p className="text-muted-foreground mb-2">
                  {option.description}
                </p>
                <p className="text-sm text-primary/70 italic">
                  {option.details}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg"
      >
        <p className="text-sm text-muted-foreground text-center">
          🔒 <span className="font-semibold">Privacy Guarantee:</span> Your comfort and values come first - always
        </p>
      </motion.div>
    </motion.div>
  );
};

export default PrivacyPreferencesStep;
