import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';

interface VenueChallengesStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const VenueChallengesStep: React.FC<VenueChallengesStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const [selectedChallenges, setSelectedChallenges] = useState<string[]>(
    consultationState.venueChallenges || []
  );

  const handleToggle = (challenge: string) => {
    setSelectedChallenges(prev => 
      prev.includes(challenge)
        ? prev.filter(c => c !== challenge)
        : [...prev, challenge]
    );
  };

  const handleContinue = () => {
    onSelection({ venueChallenges: selectedChallenges });
    setTimeout(() => onNext(), 300);
  };

  const challenges = [
    { id: 'lighting', label: 'Poor Lighting / Dark Spaces', icon: '💡' },
    { id: 'space', label: 'Limited Space / Crowded', icon: '📏' },
    { id: 'access', label: 'Difficult Access / Equipment Restrictions', icon: '🚪' },
    { id: 'outdoor', label: 'Outdoor Weather Concerns', icon: '🌤️' },
    { id: 'privacy', label: 'Privacy Requirements / Gender Separation', icon: '🔒' },
    { id: 'multiple', label: 'Multiple Locations / Complex Logistics', icon: '🗺️' },
    { id: 'technical', label: 'Technical Requirements (Permits, Power)', icon: '⚙️' },
    { id: 'other', label: 'Other Unique Challenges', icon: '✨' }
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
          What Venue Challenges Concern You?
        </h2>
        <p className="text-lg text-muted-foreground mb-2">
          Select all that apply - we've handled them all before
        </p>
        <p className="text-sm text-muted-foreground italic">
          Our technical expertise ensures beautiful results in any environment
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-3 mb-8">
        {challenges.map((challenge) => (
          <motion.button
            key={challenge.id}
            onClick={() => handleToggle(challenge.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`p-4 rounded-lg border-2 text-left transition-all ${
              selectedChallenges.includes(challenge.id)
                ? 'border-primary bg-primary/10'
                : 'border-border bg-card hover:border-primary/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{challenge.icon}</span>
              <span className={`text-sm font-medium ${
                selectedChallenges.includes(challenge.id)
                  ? 'text-primary'
                  : 'text-foreground'
              }`}>
                {challenge.label}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="text-center">
        <Button
          onClick={handleContinue}
          disabled={selectedChallenges.length === 0}
          size="lg"
          className="min-w-[200px]"
        >
          Continue
        </Button>
        {selectedChallenges.length === 0 && (
          <p className="text-sm text-muted-foreground mt-2">
            Please select at least one challenge
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default VenueChallengesStep;
