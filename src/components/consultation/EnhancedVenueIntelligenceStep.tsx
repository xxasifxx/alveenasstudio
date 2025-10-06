import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building2, Home, Church, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ConsultationState } from '@/types/ConsultationTypes';
import { findVenue, VenueData } from '@/data/venueDatabase';
import MicroConsultationModal from './MicroConsultationModal';

interface EnhancedVenueIntelligenceStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const EnhancedVenueIntelligenceStep: React.FC<EnhancedVenueIntelligenceStepProps> = ({ consultationState, onSelection, onNext }) => {
  const [venueStatus, setVenueStatus] = useState<'booked' | 'looking' | 'challenges' | null>(null);
  const [venueName, setVenueName] = useState('');
  const [venueData, setVenueData] = useState<VenueData | null>(null);
  const [showVenueExpertise, setShowVenueExpertise] = useState(false);

  useEffect(() => {
    if (venueName.length > 3) {
      const found = findVenue(venueName);
      if (found) {
        setVenueData(found);
      }
    }
  }, [venueName]);

  const handleStatusSelect = (status: 'booked' | 'looking' | 'challenges') => {
    setVenueStatus(status);
    onSelection({ venueStatus: status });
  };

  const handleVenueSubmit = () => {
    onSelection({ 
      venueName,
      venueType: venueData?.type || 'unique'
    });
    
    if (venueData) {
      // We know this venue - show expertise
      setShowVenueExpertise(true);
    } else if (venueStatus === 'challenges') {
      // Unknown venue with challenges - continue to venue challenges step
      onNext();
    } else {
      // Unknown venue, no challenges - skip to next
      onNext();
    }
  };

  const statusOptions = [
    {
      id: 'booked' as const,
      icon: CheckCircle,
      title: 'Venue already booked',
      subtitle: 'Tell us about it'
    },
    {
      id: 'looking' as const,
      icon: MapPin,
      title: 'Still looking for venue',
      subtitle: 'We can help'
    },
    {
      id: 'challenges' as const,
      icon: AlertCircle,
      title: 'Having venue challenges',
      subtitle: 'Let\'s solve them'
    }
  ];

  if (!venueStatus) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-4">
            Tell us about your venue situation
          </h2>
          <p className="text-lg text-muted-foreground font-playfair">
            Venue knowledge helps us plan better coverage
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statusOptions.map((option) => {
            const Icon = option.icon;
            
            return (
              <motion.button
                key={option.id}
                onClick={() => handleStatusSelect(option.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="text-left p-6 rounded-lg border-2 border-border hover:border-primary bg-card hover:bg-accent/10 transition-all"
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="p-4 rounded-full bg-primary/10">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-playfair font-semibold text-foreground mb-1">
                      {option.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {option.subtitle}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-4">
            {venueStatus === 'booked' ? 'Which venue did you book?' : 
             venueStatus === 'looking' ? 'What type of venue interests you?' :
             'What venue are you considering?'}
          </h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-playfair text-foreground mb-2">
              Venue name or location
            </label>
            <Input
              type="text"
              value={venueName}
              onChange={(e) => setVenueName(e.target.value)}
              placeholder="e.g., Pearl Continental, Grand Palace, Faisal Mosque"
              className="text-lg font-playfair"
            />
          </div>

          {venueData && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-primary/5 border-2 border-primary/30 rounded-lg p-6"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-playfair font-semibold text-primary mb-2">
                    We know {venueData.name}!
                  </h3>
                  <p className="text-sm text-foreground/80 font-playfair mb-3">
                    We've shot {venueData.weddingsShot} weddings there. We know the lighting challenges, best photo locations, and venue coordination details.
                  </p>
                  <div className="space-y-2 text-sm text-foreground/70">
                    <p><strong>Location:</strong> {venueData.location}</p>
                    <p><strong>Type:</strong> {venueData.type}</p>
                    <p><strong>Experience:</strong> {venueData.weddingsShot} celebrations documented</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="outline"
              onClick={() => setVenueStatus(null)}
              className="flex-1"
            >
              ← Back
            </Button>
            <Button
              onClick={handleVenueSubmit}
              disabled={venueName.length < 3}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              Continue
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Venue Expertise Modal */}
      {venueData && (
        <MicroConsultationModal
          type="venue-expertise"
          isOpen={showVenueExpertise}
          onClose={() => {
            setShowVenueExpertise(false);
            onNext();
          }}
          context={{ ...consultationState, venueName, venueData }}
        />
      )}
    </>
  );
};

export default EnhancedVenueIntelligenceStep;
