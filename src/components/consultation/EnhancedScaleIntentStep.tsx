import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, DollarSign, Users, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ConsultationState } from '@/types/ConsultationTypes';
import MicroConsultationModal from './MicroConsultationModal';

interface EnhancedScaleIntentStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const EnhancedScaleIntentStep: React.FC<EnhancedScaleIntentStepProps> = ({ consultationState, onSelection, onNext }) => {
  const [showMicroConsultation, setShowMicroConsultation] = useState(false);
  const [microConsultationType, setMicroConsultationType] = useState<'budget-dignity' | null>(null);

  const handleReasonSelect = (reason: 'choice' | 'budget' | 'cultural') => {
    onSelection({ scaleReason: reason });
    
    // If budget reason, show Bronze Dignity micro-consultation
    if (reason === 'budget') {
      setMicroConsultationType('budget-dignity');
      setShowMicroConsultation(true);
    } else {
      onNext();
    }
  };

  const handleMicroConsultationClose = () => {
    setShowMicroConsultation(false);
    onNext();
  };

  const reasonOptions = [
    {
      id: 'choice' as const,
      icon: Heart,
      title: 'By choice - we prefer intimate',
      subtitle: 'Intentional intimacy',
      description: 'We value quality over quantity and prefer a close-knit celebration',
      messaging: 'Perfect! Intimate celebrations allow for deeper moments and authentic connections.'
    },
    {
      id: 'budget' as const,
      icon: DollarSign,
      title: 'Budget constraints',
      subtitle: 'Making it work within our means',
      description: 'We\'re keeping guest count manageable due to budget considerations',
      messaging: 'Absolutely respected. Bronze Dignity is designed for families like yours.',
      showMicroConsultation: true
    },
    {
      id: 'cultural' as const,
      icon: Users,
      title: 'Cultural/family reasons',
      subtitle: 'Family dynamics or traditions',
      description: 'Our family prefers smaller, more traditional celebrations',
      messaging: 'We understand and honor your family\'s cultural approach completely.'
    }
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-4">
            Is your intimate gathering by choice or necessity?
          </h2>
          <p className="text-lg text-muted-foreground font-playfair">
            This helps us understand your priorities better
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reasonOptions.map((option) => {
            const Icon = option.icon;
            
            return (
              <motion.button
                key={option.id}
                onClick={() => handleReasonSelect(option.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="text-left p-6 rounded-lg border-2 border-border hover:border-primary bg-card hover:bg-accent/10 transition-all group"
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-playfair font-semibold text-foreground mb-1">
                      {option.title}
                    </h3>
                    <p className="text-sm text-accent font-playfair italic mb-2">
                      {option.subtitle}
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      {option.description}
                    </p>
                    <p className="text-xs text-primary/80 italic">
                      {option.messaging}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Micro-Consultation Modal */}
      {microConsultationType && (
        <MicroConsultationModal
          type={microConsultationType}
          isOpen={showMicroConsultation}
          onClose={handleMicroConsultationClose}
          context={consultationState}
        />
      )}
    </>
  );
};

export default EnhancedScaleIntentStep;
