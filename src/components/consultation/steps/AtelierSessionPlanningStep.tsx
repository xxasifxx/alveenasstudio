import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Sparkles, Heart, Users } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Card } from '@/components/ui/card';

interface AtelierSessionPlanningStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const AtelierSessionPlanningStep: React.FC<AtelierSessionPlanningStepProps> = ({ 
  consultationState,
  onSelection, 
  onNext 
}) => {
  const handleSessionSelect = (sessionType: ConsultationState['atelierSessionType']) => {
    onSelection({ atelierSessionType: sessionType });
    onNext();
  };

  const sessions = [
    {
      id: 'studio-portraits' as const,
      icon: Camera,
      title: 'Classic Studio Portraits',
      description: 'Timeless, elegant studio photography',
      details: 'Perfect for formal family portraits and professional headshots'
    },
    {
      id: 'location-shoot' as const,
      icon: Sparkles,
      title: 'Location Shoot',
      description: 'On-location outdoor or indoor photography',
      details: 'Natural settings, meaningful locations, artistic environmental portraits'
    },
    {
      id: 'bridal-prep' as const,
      icon: Heart,
      title: 'Bridal Preparation Session',
      description: 'Pre-wedding bridal photography',
      details: 'Capture the anticipation, makeup, jewelry, and intimate moments'
    },
    {
      id: 'family-formal' as const,
      icon: Users,
      title: 'Family Formal Session',
      description: 'Multi-generational family photography',
      details: 'Document family legacy with professional formal portraits'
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
        <Camera className="w-12 h-12 mx-auto mb-4 text-primary" />
        <h2 className="text-3xl font-playfair text-primary mb-3">
          What Type of Atelier Session?
        </h2>
        <p className="text-lg text-muted-foreground">
          Each session type has a unique approach and atmosphere
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {sessions.map((session) => {
          const Icon = session.icon;
          return (
            <Card
              key={session.id}
              className="p-6 cursor-pointer hover:border-primary transition-all group"
              onClick={() => handleSessionSelect(session.id)}
            >
              <div className="flex flex-col items-center text-center gap-4">
                <Icon className="w-10 h-10 text-primary group-hover:scale-110 transition-transform" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">{session.title}</h3>
                  <p className="text-muted-foreground mb-3">{session.description}</p>
                  <p className="text-sm text-primary/80 italic">{session.details}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AtelierSessionPlanningStep;
