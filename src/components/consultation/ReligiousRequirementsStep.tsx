import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';

interface ReligiousRequirementsStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const ReligiousRequirementsStep: React.FC<ReligiousRequirementsStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const [selectedRequirements, setSelectedRequirements] = useState<string[]>(
    consultationState.religiousRequirements || []
  );

  const handleToggle = (requirement: string) => {
    setSelectedRequirements(prev => 
      prev.includes(requirement)
        ? prev.filter(r => r !== requirement)
        : [...prev, requirement]
    );
  };

  const handleContinue = () => {
    onSelection({ religiousRequirements: selectedRequirements });
    setTimeout(() => onNext(), 300);
  };

  const requirements = [
    { 
      id: 'prayer-times', 
      label: 'Prayer Time Accommodation', 
      description: 'Respect for Salah times during events',
      icon: '🕌' 
    },
    { 
      id: 'gender-separation', 
      label: 'Gender-Separated Coverage', 
      description: 'Separate male/female photography teams',
      icon: '👥' 
    },
    { 
      id: 'hijab-friendly', 
      label: 'Hijab-Friendly Photography', 
      description: 'Understanding of modesty requirements',
      icon: '🧕' 
    },
    { 
      id: 'nikah-ceremony', 
      label: 'Nikah Ceremony Sensitivity', 
      description: 'Respectful documentation of religious ceremony',
      icon: '📿' 
    },
    { 
      id: 'no-music', 
      label: 'No Background Music (Videos)', 
      description: 'Islamic-appropriate video editing',
      icon: '🎬' 
    },
    { 
      id: 'family-approval', 
      label: 'Family Pre-Approval of Images', 
      description: 'Review before any sharing or posting',
      icon: '✓' 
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
          Islamic Protocols & Sensitivities
        </h2>
        <p className="text-lg text-muted-foreground mb-2">
          Select any that apply to your family's preferences
        </p>
        <p className="text-sm text-muted-foreground italic">
          We deeply understand and respect Islamic traditions in Pakistani weddings
        </p>
      </div>

      <div className="space-y-3 mb-8">
        {requirements.map((requirement) => (
          <motion.button
            key={requirement.id}
            onClick={() => handleToggle(requirement.id)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className={`w-full p-5 rounded-lg border-2 text-left transition-all ${
              selectedRequirements.includes(requirement.id)
                ? 'border-primary bg-primary/10'
                : 'border-border bg-card hover:border-primary/50'
            }`}
          >
            <div className="flex items-start gap-4">
              <span className="text-3xl">{requirement.icon}</span>
              <div className="flex-1">
                <h3 className={`text-lg font-semibold mb-1 ${
                  selectedRequirements.includes(requirement.id)
                    ? 'text-primary'
                    : 'text-foreground'
                }`}>
                  {requirement.label}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {requirement.description}
                </p>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                selectedRequirements.includes(requirement.id)
                  ? 'border-primary bg-primary'
                  : 'border-muted-foreground'
              }`}>
                {selectedRequirements.includes(requirement.id) && (
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <Button
            onClick={handleContinue}
            size="lg"
            className="min-w-[200px]"
          >
            Continue
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 bg-primary/5 border border-primary/20 rounded-lg"
        >
          <p className="text-sm text-muted-foreground text-center">
            🕌 <span className="font-semibold">Islamic Values Promise:</span> Your religious and cultural values are never just accommodated - they're honored with deep understanding
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ReligiousRequirementsStep;
