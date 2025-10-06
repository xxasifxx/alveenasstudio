import React from 'react';
import { motion } from 'framer-motion';
import { Award, Heart, Users, Sparkles } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';

interface EventScaleStepProps {
  consultationState: ConsultationState;
  onSelect: (scale: string) => void;
  onNext: () => void;
}

const EventScaleStep: React.FC<EventScaleStepProps> = ({ consultationState, onSelect, onNext }) => {
  const getScaleOptions = (serviceType: string) => {
    switch(serviceType) {
      case 'wedding':
      case 'cultural':
        return [
          {
            id: 'Intimate gathering (up to 50 guests)',
            title: 'Intimate Gathering',
            subtitle: 'Close family and friends',
            description: 'Up to 50 guests, single location, focused moments',
            icon: Heart,
            examples: serviceType === 'wedding' ? 'Simple Nikah ceremony, close family Walima' : 'Private ladies gathering, 30-50 guests'
          },
          {
            id: 'Family celebration (50-150 guests)',
            title: 'Family Celebration',
            subtitle: 'Extended family and community',
            description: '50-150 guests, 1-2 locations, traditional ceremonies',
            icon: Users,
            examples: serviceType === 'wedding' ? 'Mehndi + Nikah + Walima, extended family' : 'Cultural event with multiple family groups'
          },
          {
            id: 'Large celebration (150-300 guests)',
            title: 'Grand Celebration',
            subtitle: 'Community-wide event',
            description: '150-300 guests, multiple venues, multi-day celebrations',
            icon: Sparkles,
            examples: serviceType === 'wedding' ? 'Full wedding: Dholki + Mehndi + Nikah + Baraat + Walima' : 'Major cultural celebration, 150+ ladies'
          },
          {
            id: 'Grand celebration (300+ guests)',
            title: 'Legendary Event',
            subtitle: 'Prestigious family occasion',
            description: '300+ guests, luxury venues, comprehensive documentation',
            icon: Award,
            examples: serviceType === 'wedding' ? 'Destination wedding, 5+ events, VIP guests' : 'Prestigious cultural gala, 300+ guests'
          }
        ];
      
      case 'atelier':
        return [
          {
            id: 'individual',
            title: 'Individual/Couple',
            subtitle: 'Personal portrait session',
            description: '1-2 people, studio setting, intimate atmosphere',
            icon: Heart,
            examples: 'Bridal portraits, couple session, individual headshots'
          },
          {
            id: 'small-family',
            title: 'Small Family',
            subtitle: 'Nuclear family grouping',
            description: '3-6 members, multiple setups, family dynamics',
            icon: Users,
            examples: 'Parents with children, immediate family portraits'
          },
          {
            id: 'extended',
            title: 'Extended Family',
            subtitle: 'Multi-generational session',
            description: '8-12 members, complex groupings, heritage focus',
            icon: Sparkles,
            examples: 'Three generations, extended family reunion portraits'
          },
          {
            id: 'multi-generational',
            title: 'Multi-Generational Legacy',
            subtitle: 'Complete family archive',
            description: '15+ members, full-day session, legacy documentation',
            icon: Award,
            examples: 'Four generations, complete family tree portraits'
          }
        ];
      
      case 'family':
        return [
          {
            id: 'immediate',
            title: 'Immediate Family',
            subtitle: 'Parents and children',
            description: '3-8 members, relaxed session, natural interactions',
            icon: Heart,
            examples: 'Nuclear family, parents with young children'
          },
          {
            id: 'extended',
            title: 'Extended Family',
            subtitle: 'Multiple generations',
            description: '10-20 members, coordinated groupings, legacy documentation',
            icon: Users,
            examples: 'Grandparents, aunts, uncles, cousins together'
          },
          {
            id: 'reunion',
            title: 'Family Reunion',
            subtitle: 'Large gathering',
            description: '20+ members, all-day session, comprehensive family archive',
            icon: Sparkles,
            examples: 'Annual reunion, multiple family branches'
          }
        ];
        
      default:
        return [];
    }
  };

  const scales = getScaleOptions(consultationState.serviceType || 'wedding');

  const handleScaleSelect = (scaleId: string) => {
    onSelect(scaleId);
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
        Tell us about your celebration
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        Understanding scale helps us recommend the perfect coverage
      </p>

      <div className="space-y-4">
        {scales.map((scale) => (
          <motion.div
            key={scale.id}
            className="group relative overflow-hidden rounded-xl border border-primary/30 hover:border-primary/60 bg-black/40 backdrop-blur-sm p-6 cursor-pointer transition-all"
            whileHover={{ scale: 1.01 }}
            onClick={() => handleScaleSelect(scale.id)}
          >
            <div className="flex items-start gap-4">
              <scale.icon className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-2xl font-playfair text-primary mb-1 font-semibold">
                  {scale.title}
                </h3>
                <p className="text-sm text-primary/70 font-playfair italic mb-2">
                  {scale.subtitle}
                </p>
                <p className="text-sm text-foreground/80 font-playfair mb-2">
                  {scale.description}
                </p>
                <p className="text-xs text-muted-foreground font-playfair italic">
                  Examples: {scale.examples}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default EventScaleStep;
