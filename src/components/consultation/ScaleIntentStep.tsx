import React from 'react';
import { motion } from 'framer-motion';
import { Heart, DollarSign, Users } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';

interface ScaleIntentStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const ScaleIntentStep: React.FC<ScaleIntentStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const handleSelection = (reason: 'choice' | 'budget' | 'cultural') => {
    onSelection({ scaleReason: reason });
    setTimeout(() => onNext(), 300);
  };

  // Show this step only for intimate gatherings
  if (consultationState.eventScale !== 'Intimate gathering (up to 50 guests)') {
    onNext();
    return null;
  }

  const reasonOptions = [
    {
      id: 'choice',
      title: 'Our Choice',
      description: 'We prefer intimate celebrations',
      icon: Heart,
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop'
    },
    {
      id: 'budget',
      title: 'Budget Conscious',
      description: 'Making our celebration affordable',
      icon: DollarSign,
      image: 'https://images.unsplash.com/photo-1554224311-beee460ae6a7?w=800&auto=format&fit=crop'
    },
    {
      id: 'cultural',
      title: 'Family Preference',
      description: 'Cultural or family reasons',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-4">
        <h3 className="text-3xl font-playfair gold-text-gradient">
          Understanding Your Intimacy
        </h3>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          An intimate gathering is beautiful. Help us understand what makes it intimate for you.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {reasonOptions.map((option) => {
          const Icon = option.icon;
          return (
            <motion.button
              key={option.id}
              onClick={() => handleSelection(option.id as any)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative overflow-hidden backdrop-blur-sm border border-gold-warm/30 rounded-xl p-8 text-left hover:shadow-lg hover:shadow-gold-warm/20 transition-all duration-300 group"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity"
                style={{ backgroundImage: `url(${option.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-gold-warm/10 to-gold-deep/10" />
              
              <div className="relative z-10">
                <Icon className="w-12 h-12 mb-4 text-gold-pure group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-semibold mb-2 text-foreground group-hover:text-gold-pure transition-colors">
                  {option.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {option.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ScaleIntentStep;
