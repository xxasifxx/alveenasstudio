import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';

interface VendorTraumaDetailsStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const VendorTraumaDetailsStep: React.FC<VendorTraumaDetailsStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const [selectedIssues, setSelectedIssues] = useState<string[]>(
    consultationState.previousVendorIssues || []
  );

  const handleToggle = (issue: string) => {
    setSelectedIssues(prev => 
      prev.includes(issue)
        ? prev.filter(i => i !== issue)
        : [...prev, issue]
    );
  };

  const handleContinue = () => {
    onSelection({ previousVendorIssues: selectedIssues });
    setTimeout(() => onNext(), 300);
  };

  const commonIssues = [
    { 
      id: 'missed-moments', 
      label: 'Missed Important Moments', 
      resolution: 'We use multiple shooters and detailed shot lists',
      icon: '📸' 
    },
    { 
      id: 'late-delivery', 
      label: 'Very Late Delivery', 
      resolution: 'Guaranteed timeline in contract with regular updates',
      icon: '⏰' 
    },
    { 
      id: 'poor-quality', 
      label: 'Poor Image Quality', 
      resolution: 'Professional equipment + backup gear + technical expertise',
      icon: '❌' 
    },
    { 
      id: 'unprofessional', 
      label: 'Unprofessional Behavior', 
      resolution: 'Experienced team trained in cultural respect and professionalism',
      icon: '⚠️' 
    },
    { 
      id: 'cultural-insensitivity', 
      label: 'Cultural Insensitivity', 
      resolution: 'Deep understanding of Pakistani and Islamic traditions',
      icon: '🎭' 
    },
    { 
      id: 'poor-communication', 
      label: 'Poor Communication', 
      resolution: 'Responsive on WhatsApp, clear expectations, regular check-ins',
      icon: '💬' 
    },
    { 
      id: 'hidden-costs', 
      label: 'Hidden Costs / Surprise Fees', 
      resolution: 'Transparent pricing, everything in writing, no surprises',
      icon: '💰' 
    },
    { 
      id: 'equipment-failure', 
      label: 'Equipment Failure', 
      resolution: 'Redundant backup systems for everything',
      icon: '⚙️' 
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
          What Went Wrong Before?
        </h2>
        <p className="text-lg text-muted-foreground mb-2">
          Select all that apply - we understand, and here's how we're different
        </p>
        <p className="text-sm text-muted-foreground italic">
          Your trust was broken. Let us show you how we earn it back.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {commonIssues.map((issue) => (
          <motion.button
            key={issue.id}
            onClick={() => handleToggle(issue.id)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className={`p-5 rounded-lg border-2 text-left transition-all ${
              selectedIssues.includes(issue.id)
                ? 'border-primary bg-primary/10'
                : 'border-border bg-card hover:border-primary/50'
            }`}
          >
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">{issue.icon}</span>
              <h3 className={`text-base font-semibold flex-1 ${
                selectedIssues.includes(issue.id)
                  ? 'text-primary'
                  : 'text-foreground'
              }`}>
                {issue.label}
              </h3>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                selectedIssues.includes(issue.id)
                  ? 'border-primary bg-primary'
                  : 'border-muted-foreground'
              }`}>
                {selectedIssues.includes(issue.id) && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
            {selectedIssues.includes(issue.id) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="pl-9"
              >
                <p className="text-sm text-primary bg-primary/5 p-2 rounded border border-primary/20">
                  ✓ <span className="font-semibold">Our Solution:</span> {issue.resolution}
                </p>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <Button
            onClick={handleContinue}
            disabled={selectedIssues.length === 0}
            size="lg"
            className="min-w-[200px]"
          >
            Continue
          </Button>
          {selectedIssues.length === 0 && (
            <p className="text-sm text-muted-foreground mt-2">
              Please select at least one issue you experienced
            </p>
          )}
        </div>

        {selectedIssues.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 bg-primary/5 border border-primary/20 rounded-lg"
          >
            <p className="text-sm text-muted-foreground text-center">
              💙 <span className="font-semibold">Trust Rebuilding Promise:</span> We understand your hesitation. Every concern you've selected will be directly addressed in our proposal.
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default VendorTraumaDetailsStep;
