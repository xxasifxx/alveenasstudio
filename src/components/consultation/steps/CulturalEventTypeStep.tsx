import React from 'react';
import { motion } from 'framer-motion';
import { Star, Baby, Cake, Heart, Sparkles } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Card } from '@/components/ui/card';

interface CulturalEventTypeStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const CulturalEventTypeStep: React.FC<CulturalEventTypeStepProps> = ({ 
  consultationState,
  onSelection, 
  onNext 
}) => {
  const handleEventSelect = (eventType: ConsultationState['culturalEventType']) => {
    onSelection({ culturalEventType: eventType });
    onNext();
  };

  const events = [
    {
      id: 'eid' as const,
      icon: Star,
      title: 'Eid Celebration',
      description: 'Eid-ul-Fitr or Eid-ul-Adha family gathering',
      approach: 'Joyful, community-focused, traditional celebration photography'
    },
    {
      id: 'aqiqah' as const,
      icon: Baby,
      title: 'Aqiqah Ceremony',
      description: 'Baby naming and celebration',
      approach: 'Intimate family moments, religious ceremony respect, generational documentation'
    },
    {
      id: 'valima' as const,
      icon: Heart,
      title: 'Valima Reception',
      description: 'Groom-hosted wedding reception',
      approach: 'Grand celebration, family honor, community presence'
    },
    {
      id: 'milestone' as const,
      icon: Cake,
      title: 'Family Milestone',
      description: 'Anniversary, graduation, achievement celebration',
      approach: 'Personal storytelling, family pride, legacy documentation'
    },
    {
      id: 'other' as const,
      icon: Sparkles,
      title: 'Other Cultural Event',
      description: 'Any other family celebration',
      approach: 'Custom approach tailored to your event'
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
        <Sparkles className="w-12 h-12 mx-auto mb-4 text-primary" />
        <h2 className="text-3xl font-playfair text-primary mb-3">
          What Are You Celebrating?
        </h2>
        <p className="text-lg text-muted-foreground">
          Every cultural celebration has unique traditions we honor
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {events.map((event) => {
          const Icon = event.icon;
          return (
            <Card
              key={event.id}
              className="p-6 cursor-pointer hover:border-primary transition-all group"
              onClick={() => handleEventSelect(event.id)}
            >
              <div className="flex items-start gap-4">
                <Icon className="w-8 h-8 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
                  <p className="text-xs text-primary/80 italic">{event.approach}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </motion.div>
  );
};

export default CulturalEventTypeStep;
