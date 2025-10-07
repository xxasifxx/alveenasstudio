import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Star, Check, ChevronRight, Sparkles } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface DignitasInvitationStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const DignitasInvitationStep: React.FC<DignitasInvitationStepProps> = ({ 
  consultationState, 
  onSelection, 
  onNext 
}) => {
  const [interested, setInterested] = useState<boolean | null>(null);

  const handleInterest = (isInterested: boolean) => {
    setInterested(isInterested);
    onSelection({ 
      dignitasQualified: isInterested,
      expectedTier: isInterested ? 'platinum' : consultationState.expectedTier 
    });
    
    // Auto-advance after brief delay
    setTimeout(() => onNext(), 1500);
  };

  const dignitasFeatures = [
    {
      icon: Crown,
      title: 'Unlimited Coverage',
      description: 'Multiple events, unlimited hours, complete documentation'
    },
    {
      icon: Sparkles,
      title: 'Artistic Excellence',
      description: 'Magazine-worthy imagery that becomes family legacy'
    },
    {
      icon: Star,
      title: 'Cultural Mastery',
      description: 'Deep understanding of Islamic traditions and Pakistani customs'
    },
    {
      icon: Check,
      title: 'Multi-Event Partnership',
      description: 'Engagement, Mehndi, Nikah, Valima, Reception - we\'re there for it all'
    },
    {
      icon: Check,
      title: 'Family Legacy',
      description: 'Not just wedding photos - generational documentation'
    },
    {
      icon: Check,
      title: 'Premium Deliverables',
      description: 'Custom album design, fine art prints, family portraits included'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto p-6"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="inline-block mb-6"
        >
          <div className="relative">
            <Crown className="w-20 h-20 text-primary mx-auto" />
            <Sparkles className="w-6 h-6 text-primary/60 absolute -top-2 -right-2 animate-pulse" />
            <Sparkles className="w-4 h-4 text-primary/40 absolute -bottom-1 -left-1 animate-pulse" style={{ animationDelay: '0.3s' }} />
          </div>
        </motion.div>
        
        <h2 className="text-4xl md:text-5xl font-playfair text-primary mb-4">
          You Qualify for Dignitas
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Based on your values, timeline, and vision, you're eligible for our most exclusive photography partnership
        </p>
      </div>

      {/* Why You Qualify */}
      <Card className="p-8 mb-8 bg-gradient-to-br from-primary/5 via-background to-primary/5">
        <h3 className="text-2xl font-semibold mb-6 text-center">Why You're a Dignitas Fit</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {consultationState.culturalApproach === 'very-traditional' && (
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium">Cultural Authenticity Priority</p>
                <p className="text-sm text-muted-foreground">You value deep respect for Islamic traditions and Pakistani customs</p>
              </div>
            </div>
          )}
          
          {consultationState.timelineUrgency && ['comfortable', 'planning-ahead'].includes(consultationState.timelineUrgency) && (
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium">Thoughtful Planning</p>
                <p className="text-sm text-muted-foreground">You're investing time in getting this right, not rushing</p>
              </div>
            </div>
          )}
          
          {consultationState.familyDynamics && ['professional-community', 'community-standing', 'elder-led'].includes(consultationState.familyDynamics) && (
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium">Family & Community Values</p>
                <p className="text-sm text-muted-foreground">Your family's reputation and dignity matter deeply</p>
              </div>
            </div>
          )}
          
          {consultationState.prioritiesRanked?.includes('artistic-excellence') && (
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium">Artistic Excellence</p>
                <p className="text-sm text-muted-foreground">You recognize photography as art, not just documentation</p>
              </div>
            </div>
          )}

          {consultationState.budgetRange && ['gold', 'platinum'].includes(consultationState.budgetRange) && (
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium">Investment Mindset</p>
                <p className="text-sm text-muted-foreground">You understand quality documentation is worth proper investment</p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
            <div>
              <p className="font-medium">Generational Legacy</p>
              <p className="text-sm text-muted-foreground">Your wedding photos will be family heirlooms for decades</p>
            </div>
          </div>
        </div>
      </Card>

      {/* What Dignitas Includes */}
      <div className="mb-12">
        <h3 className="text-2xl font-semibold mb-8 text-center">The Dignitas Experience</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {dignitasFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="p-6 h-full hover:border-primary transition-all">
                <feature.icon className="w-10 h-10 text-primary mb-4" />
                <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Investment Range */}
      <Card className="p-8 mb-8 text-center bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10">
        <p className="text-sm text-muted-foreground mb-2">Dignitas Partnership Investment</p>
        <p className="text-4xl font-playfair text-primary mb-2">₨200,000 - ₨500,000</p>
        <p className="text-sm text-muted-foreground">
          Based on number of events, locations, and deliverables. Final quote after detailed consultation.
        </p>
      </Card>

      {/* CTA */}
      {interested === null ? (
        <div className="text-center space-y-4">
          <p className="text-lg mb-6">Would you like to explore Dignitas for your celebration?</p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => handleInterest(true)}
              size="lg"
              className="px-8"
            >
              <Crown className="w-5 h-5 mr-2" />
              Yes, I'm Interested
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              onClick={() => handleInterest(false)}
              variant="outline"
              size="lg"
              className="px-8"
            >
              Not Right Now
            </Button>
          </div>
        </div>
      ) : interested ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-8 bg-primary/10 rounded-xl"
        >
          <Check className="w-16 h-16 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-semibold mb-2">Wonderful!</h3>
          <p className="text-muted-foreground">
            We'll include Dignitas options in your personalized recommendation
          </p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-8 bg-muted/50 rounded-xl"
        >
          <h3 className="text-2xl font-semibold mb-2">Understood</h3>
          <p className="text-muted-foreground">
            We'll focus on packages that fit your current needs
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default DignitasInvitationStep;
