import React from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, Camera, Heart } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface FamilyPortraitTraditionStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const FamilyPortraitTraditionStep: React.FC<FamilyPortraitTraditionStepProps> = ({ 
  consultationState,
  onSelection, 
  onNext 
}) => {
  const [generations, setGenerations] = React.useState<number>(
    consultationState.generationsIncluded || 2
  );

  const handleFrequencySelect = (frequency: ConsultationState['portraitFrequency']) => {
    onSelection({ 
      portraitFrequency: frequency,
      generationsIncluded: generations
    });
    onNext();
  };

  const frequencies = [
    {
      id: 'first-time' as const,
      icon: Camera,
      title: 'First Professional Family Portrait',
      description: 'Starting a new family tradition',
      sentiment: 'Exciting new beginning for family documentation'
    },
    {
      id: 'annual' as const,
      icon: Calendar,
      title: 'Annual Family Tradition',
      description: 'We do this every year',
      sentiment: 'Continuing cherished family documentation ritual'
    },
    {
      id: 'occasional' as const,
      icon: Users,
      title: 'Every Few Years',
      description: 'Special occasions when family gathers',
      sentiment: 'Capturing important moments of family unity'
    },
    {
      id: 'milestone' as const,
      icon: Heart,
      title: 'Milestone Celebration',
      description: 'Special family achievement or event',
      sentiment: 'Honoring significant family moment'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto p-6"
    >
      <div className="text-center mb-8">
        <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
        <h2 className="text-3xl font-playfair text-primary mb-3">
          Tell Us About Your Family Portrait Tradition
        </h2>
        <p className="text-lg text-muted-foreground">
          Understanding your family documentation helps us prepare appropriately
        </p>
      </div>

      <div className="mb-6 max-w-md mx-auto">
        <Label htmlFor="generations" className="text-base mb-2 block">
          How many generations will be in the portrait?
        </Label>
        <Input
          id="generations"
          type="number"
          min="1"
          max="5"
          value={generations}
          onChange={(e) => setGenerations(parseInt(e.target.value) || 2)}
          className="text-center text-lg"
        />
        <p className="text-sm text-muted-foreground mt-2 text-center">
          {generations === 1 && "Single generation (parents and children)"}
          {generations === 2 && "Two generations (grandparents included)"}
          {generations === 3 && "Three generations (great-grandparents included)"}
          {generations >= 4 && "Four or more generations - a blessed family!"}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {frequencies.map((frequency) => {
          const Icon = frequency.icon;
          return (
            <Card
              key={frequency.id}
              className="p-6 cursor-pointer hover:border-primary transition-all group"
              onClick={() => handleFrequencySelect(frequency.id)}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">{frequency.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{frequency.description}</p>
                  <p className="text-xs text-primary/80 italic">{frequency.sentiment}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </motion.div>
  );
};

export default FamilyPortraitTraditionStep;
