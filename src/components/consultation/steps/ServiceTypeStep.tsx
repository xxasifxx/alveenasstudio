import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import FilmReel from '@/components/FilmReel';
import { sacredMomentVisuals } from '@/content/ConsultationVisuals';

import { ConsultationState } from '@/types/ConsultationTypes';

interface ServiceTypeStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const ServiceTypeStep: React.FC<ServiceTypeStepProps> = ({ onSelection, onNext }) => {
  const services = [
    {
      id: 'wedding',
      title: 'Pakistani Wedding Photography',
      subtitle: 'Mehndi, Nikah, Baraat, Walima',
      description: 'Multi-ceremony coverage honoring Islamic traditions and family bonds',
      visuals: sacredMomentVisuals.wedding
    },
    {
      id: 'cultural',
      title: 'Cultural Celebrations',
      subtitle: 'Eid, Dholki, Ladies Events',
      description: 'Ladies-only gatherings with complete privacy and cultural sensitivity',
      visuals: sacredMomentVisuals.cultural
    },
    {
      id: 'atelier',
      title: 'Atelier Studio Portraits',
      subtitle: 'Family, Bridal, Professional',
      description: 'Baroque studio sessions with timeless elegance and artistic direction',
      visuals: sacredMomentVisuals.atelier
    },
    {
      id: 'family',
      title: 'Family Portraits',
      subtitle: 'Multi-Generational Legacy',
      description: 'Preserving family bonds from grandparents to grandchildren',
      visuals: sacredMomentVisuals.family
    },
    {
      id: 'adventure',
      title: 'Dignitas Luxury Adventures',
      subtitle: 'Destination Documentation',
      description: 'Custom travel photography with comprehensive planning and coordination',
      visuals: sacredMomentVisuals.wedding // Fallback to wedding visuals
    }
  ];

  const handleServiceSelect = (serviceId: string) => {
    onSelection({ serviceType: serviceId });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-6xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        What brings your family to us today?
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        See how we honor each sacred moment
      </p>

      <div className="space-y-12">
        {services.map(service => (
          <motion.div
            key={service.id}
            className="group relative overflow-hidden rounded-2xl border border-primary/30 hover:border-primary/60 bg-black/40 backdrop-blur-sm transition-all duration-300"
            whileHover={{ scale: 1.01 }}
          >
            {/* Film Reel Portfolio Showcase */}
            <div className="p-6">
              <FilmReel
                title={service.title}
                images={service.visuals.filmReelData}
                speed={20}
                direction="left"
              />
            </div>

            {/* Service Details */}
            <div className="px-6 pb-6">
              <p className="text-sm text-muted-foreground font-playfair italic mb-3">
                {service.subtitle}
              </p>
              <p className="text-sm text-foreground/80 font-playfair leading-relaxed mb-4">
                {service.description}
              </p>

              <Button
                onClick={() => handleServiceSelect(service.id)}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Explore This Journey
                <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ServiceTypeStep;
