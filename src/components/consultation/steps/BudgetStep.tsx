import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Award, Sparkles, Crown } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';

interface BudgetStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const BudgetStep: React.FC<BudgetStepProps> = ({ onSelection, onNext }) => {
  const budgets: Array<{
    id: 'bronze' | 'silver' | 'gold' | 'platinum' | 'figuring-out';
    title: string;
    subtitle: string;
    description: string;
    icon: typeof Heart;
    color: string;
  }> = [
    {
      id: 'bronze',
      title: 'Bronze Dignity',
      subtitle: '₨85,000 - ₨150,000',
      description: 'Essential coverage with professional excellence. Perfect for budget-conscious families.',
      icon: Heart,
      color: 'text-amber-600'
    },
    {
      id: 'silver',
      title: 'Silver Excellence',
      subtitle: '₨150,000 - ₨250,000',
      description: 'Complete day coverage with artistic storytelling. Comprehensive documentation.',
      icon: Award,
      color: 'text-gray-400'
    },
    {
      id: 'gold',
      title: 'Gold Heritage',
      subtitle: '₨250,000 - ₨400,000',
      description: 'Multi-event coverage with premium albums. Complete wedding journey.',
      icon: Sparkles,
      color: 'text-yellow-500'
    },
    {
      id: 'platinum',
      title: 'Platinum Legacy',
      subtitle: '₨400,000+',
      description: 'Ultimate documentation with luxury albums. Complete family archive.',
      icon: Crown,
      color: 'text-purple-400'
    },
    {
      id: 'figuring-out',
      title: 'Help Me Understand',
      subtitle: 'Not sure yet',
      description: 'Let us guide you to the right investment for your celebration.',
      icon: Heart,
      color: 'text-primary'
    }
  ];

  const handleBudgetSelect = (budgetId: 'bronze' | 'silver' | 'gold' | 'platinum' | 'figuring-out') => {
    onSelection({ budgetRange: budgetId });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        What investment range are you considering?
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        Honest pricing helps us recommend the perfect fit for your family
      </p>

      <div className="space-y-4">
        {budgets.map((budget) => (
          <motion.div
            key={budget.id}
            className="group relative overflow-hidden rounded-xl border border-primary/30 hover:border-primary/60 bg-black/40 backdrop-blur-sm p-6 cursor-pointer transition-all"
            whileHover={{ scale: 1.01 }}
            onClick={() => handleBudgetSelect(budget.id)}
          >
            <div className="flex items-start gap-4">
              <budget.icon className={`w-8 h-8 ${budget.color} mt-1 flex-shrink-0`} />
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-playfair text-primary font-semibold">
                    {budget.title}
                  </h3>
                  <p className="text-sm text-primary/70 font-playfair italic">
                    {budget.subtitle}
                  </p>
                </div>
                <p className="text-sm text-foreground/80 font-playfair">
                  {budget.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default BudgetStep;
