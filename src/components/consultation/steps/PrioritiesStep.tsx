import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ConsultationState } from '@/types/ConsultationTypes';

interface PrioritiesStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const PrioritiesStep: React.FC<PrioritiesStepProps> = ({ consultationState, onSelection, onNext }) => {
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>(consultationState.priorities || []);

  const priorities = [
    {
      id: 'cultural-authenticity',
      title: 'Cultural Authenticity',
      description: 'Prayer times honored, modesty respected, traditions documented with deep understanding',
      icon: Shield
    },
    {
      id: 'artistic-excellence',
      title: 'Artistic Excellence',
      description: 'Baroque compositions, museum-quality prints, heirloom albums that become family treasures',
      icon: Award
    },
    {
      id: 'family-inclusion',
      title: 'Multi-Generational Legacy',
      description: 'Dadi to grandchildren—every generation honored, family bonds preserved beautifully',
      icon: Users
    },
    {
      id: 'privacy',
      title: 'Privacy & Discretion',
      description: 'Ladies-only options, family-first approach, your boundaries respected completely',
      icon: Heart
    },
    {
      id: 'speed',
      title: 'Quick Delivery',
      description: 'Fast turnaround for albums, sneak peeks within 48 hours, digital galleries expedited',
      icon: Sparkles
    }
  ];

  const togglePriority = (id: string) => {
    setSelectedPriorities(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    onSelection({ priorities: selectedPriorities });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        What matters most to your family?
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        Select all that resonate with you (minimum 2)
      </p>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {priorities.map((priority) => (
          <motion.div
            key={priority.id}
            className={`group relative overflow-hidden rounded-xl border cursor-pointer transition-all p-5 ${
              selectedPriorities.includes(priority.id)
                ? 'border-primary bg-primary/10'
                : 'border-primary/30 hover:border-primary/60 bg-black/40'
            } backdrop-blur-sm`}
            whileHover={{ scale: 1.02 }}
            onClick={() => togglePriority(priority.id)}
          >
            <div className="flex items-start gap-3">
              <priority.icon className={`w-6 h-6 mt-1 ${
                selectedPriorities.includes(priority.id) ? 'text-primary' : 'text-primary/60'
              }`} />
              <div className="flex-1">
                <h3 className="text-lg font-playfair text-primary mb-2 font-semibold">
                  {priority.title}
                </h3>
                <p className="text-sm text-foreground/80 font-playfair leading-relaxed">
                  {priority.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <Button
          onClick={handleContinue}
          disabled={selectedPriorities.length < 2}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-12"
        >
          Continue ({selectedPriorities.length} selected)
        </Button>
      </div>
    </motion.div>
  );
};

export default PrioritiesStep;
