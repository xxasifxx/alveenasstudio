import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building2, Home } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface LocationDetectionStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const LocationDetectionStep: React.FC<LocationDetectionStepProps> = ({ 
  consultationState,
  onSelection, 
  onNext 
}) => {
  const handleLocationSelect = (location: ConsultationState['location']) => {
    onSelection({ location });
    onNext();
  };

  const locations = [
    {
      id: 'gujranwala' as const,
      icon: Home,
      title: 'Gujranwala',
      description: 'Local family - we know your venues and community',
      benefit: 'Venue-specific expertise, local family references'
    },
    {
      id: 'lahore' as const,
      icon: Building2,
      title: 'Lahore',
      description: 'Major city celebration',
      benefit: 'Experienced with Lahore venues and travel'
    },
    {
      id: 'islamabad' as const,
      icon: Building2,
      title: 'Islamabad',
      description: 'Capital city event',
      benefit: 'Familiar with Islamabad locations'
    },
    {
      id: 'other' as const,
      icon: MapPin,
      title: 'Other Location',
      description: 'Different city or destination',
      benefit: 'Experienced travelers, adaptable to any venue'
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
        <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
        <h2 className="text-3xl font-playfair text-primary mb-3">
          Where Will Your Celebration Take Place?
        </h2>
        <p className="text-lg text-muted-foreground">
          Knowing your location helps us show you venue-specific expertise
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {locations.map((location) => {
          const Icon = location.icon;
          return (
            <Card
              key={location.id}
              className="p-6 cursor-pointer hover:border-primary transition-all group"
              onClick={() => handleLocationSelect(location.id)}
            >
              <div className="flex items-start gap-4">
                <Icon className="w-8 h-8 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{location.title}</h3>
                  <p className="text-muted-foreground mb-3">{location.description}</p>
                  <p className="text-sm text-primary/80">{location.benefit}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {consultationState.location === 'gujranwala' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 p-6 bg-primary/10 rounded-xl"
        >
          <h3 className="text-lg font-semibold mb-2">Local Family Advantage</h3>
          <p className="text-muted-foreground">
            As Gujranwala locals, we know venues like Grand Palace, Pearl Continental, and Jamia Masjid intimately. 
            We can show you specific work from your exact venue and provide local family references.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default LocationDetectionStep;
