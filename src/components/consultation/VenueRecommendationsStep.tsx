import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Phone, ExternalLink, ChevronRight } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface VenueRecommendationsStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const VenueRecommendationsStep: React.FC<VenueRecommendationsStepProps> = ({ consultationState, onSelection, onNext }) => {
  const eventScale = consultationState.eventScale || '';
  
  // Determine guest count range
  const getGuestRange = () => {
    if (eventScale.includes('Intimate')) return { min: 20, max: 50 };
    if (eventScale.includes('Medium') || eventScale.includes('Family')) return { min: 50, max: 150 };
    if (eventScale.includes('large') || eventScale.includes('Large')) return { min: 150, max: 300 };
    if (eventScale.includes('Grand') || eventScale.includes('Legendary')) return { min: 300, max: 1000 };
    return { min: 50, max: 150 };
  };

  const guestRange = getGuestRange();

  // Curated venue recommendations based on scale
  const getRecommendations = () => {
    if (guestRange.max <= 50) {
      return [
        { name: 'Pearl Continental Hotel', capacity: '30-50 guests', type: 'Intimate banquet halls', contact: '+92-42-111-505-505' },
        { name: 'The Nishat Hotel', capacity: '20-40 guests', type: 'Private dining rooms', contact: '+92-42-111-100-200' },
        { name: 'Home Celebration', capacity: 'Flexible', type: 'Professional home setup support available', contact: 'We can guide you' }
      ];
    } else if (guestRange.max <= 150) {
      return [
        { name: 'Pearl Continental Hotel', capacity: '80-150 guests', type: 'Mid-size banquet halls', contact: '+92-42-111-505-505' },
        { name: 'Avari Hotel', capacity: '100-150 guests', type: 'Garden + indoor options', contact: '+92-42-111-282-747' },
        { name: 'Faletti\'s Hotel', capacity: '80-120 guests', type: 'Heritage venue with charm', contact: '+92-42-37636391' }
      ];
    } else if (guestRange.max <= 300) {
      return [
        { name: 'Royal Palm Golf & Country Club', capacity: '200-300 guests', type: 'Luxury outdoor + indoor', contact: '+92-42-111-999-200' },
        { name: 'Packages Mall Convention Centre', capacity: '150-300 guests', type: 'Modern event spaces', contact: '+92-42-111-111-456' },
        { name: 'Pearl Continental Hotel', capacity: '200-300 guests', type: 'Grand ballrooms', contact: '+92-42-111-505-505' }
      ];
    } else {
      return [
        { name: 'Expo Centre Lahore', capacity: '500-1000+ guests', type: 'Grand-scale events', contact: '+92-42-99203301' },
        { name: 'Royal Palm Golf & Country Club', capacity: '300-800 guests', type: 'Prestigious luxury venue', contact: '+92-42-111-999-200' },
        { name: 'Packages Mall Convention Centre', capacity: '300-600 guests', type: 'Premium modern facilities', contact: '+92-42-111-111-456' }
      ];
    }
  };

  const recommendations = getRecommendations();

  const handleContinue = () => {
    onSelection({ venueRecommendationsSeen: true });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="text-center space-y-4">
        <MapPin className="w-16 h-16 text-primary mx-auto" />
        <h2 className="text-3xl font-playfair gold-text-gradient">
          Venue Recommendations for Your Event
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Based on your {eventScale.toLowerCase()} ({guestRange.min}-{guestRange.max} guests), 
          here are trusted venues we've worked with beautifully:
        </p>
      </div>

      <div className="space-y-4">
        {recommendations.map((venue, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-6 bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-playfair font-semibold text-foreground">
                      {venue.name}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">
                    <span className="font-medium text-foreground">Capacity:</span> {venue.capacity}
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    <span className="font-medium text-foreground">Venue Type:</span> {venue.type}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <Phone className="w-4 h-4" />
                    <span>{venue.contact}</span>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="p-6 bg-primary/10 backdrop-blur-sm border-primary/30">
        <div className="space-y-3">
          <h4 className="font-playfair font-semibold text-foreground">
            Why These Venues?
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>I've photographed beautiful weddings at each location</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Professional lighting and space management expertise</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Culturally respectful staff and prayer facilities available</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Reliable service quality that matches your investment level</span>
            </li>
          </ul>
          <p className="text-xs text-muted-foreground italic pt-2">
            These are independent recommendations - I have no financial relationship with these venues.
            My goal is simply to help you find spaces where I know we can create beautiful work together.
          </p>
        </div>
      </Card>

      <div className="flex justify-center pt-4">
        <Button 
          onClick={handleContinue}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Continue with Consultation
          <ChevronRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default VenueRecommendationsStep;
