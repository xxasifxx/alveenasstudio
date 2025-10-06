import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Crown, CheckCircle, XCircle, Sparkles } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Card } from '@/components/ui/card';

interface DignitasQualificationStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const calculateDignitasScore = (state: ConsultationState): { score: number; criteria: Array<{ met: boolean; label: string }> } => {
  const criteria = [
    {
      met: state.budgetRange === 'gold' || state.budgetRange === 'platinum',
      label: 'Premium Investment (Gold/Platinum tier)'
    },
    {
      met: state.coverageStyle?.toLowerCase().includes('cinematic') || 
           state.coverageStyle?.toLowerCase().includes('comprehensive') ||
           state.coverageStyle?.toLowerCase().includes('storytelling'),
      label: 'Comprehensive or Cinematic Coverage'
    },
    {
      met: state.prioritiesRanked?.slice(0, 3).includes('cultural-authenticity') ||
           state.culturalApproach === 'very-traditional' ||
           (state.religiousRequirements && state.religiousRequirements.length > 0),
      label: 'Cultural Depth (Authenticity priority, traditional values, or religious requirements)'
    },
    {
      met: state.prioritiesRanked?.slice(0, 3).includes('artistic-excellence') ||
           state.prioritiesRanked?.slice(0, 3).includes('family-inclusion'),
      label: 'Artistic Excellence or Family Legacy Focus'
    },
    {
      met: state.eventScale?.includes('Grand') || 
           state.eventScale?.includes('large') ||
           state.familyDynamics === 'multiple-branches' ||
           state.familyDynamics === 'professional-community' ||
           state.familyDynamics === 'community-standing' ||
           (state.venueChallenges && state.venueChallenges.length >= 2),
      label: 'Complexity (Large/Grand event, multi-generational family, or venue challenges)'
    },
    {
      met: state.decisionMaker === 'grandmother' || 
           state.decisionMaker === 'mother' ||
           state.decisionMaker === 'council' ||
           state.familyDynamics === 'elder-led',
      label: 'Multi-Generational Decision Making (Elder wisdom valued)'
    }
  ];

  const score = criteria.filter(c => c.met).length;
  return { score, criteria };
};

const DignitasQualificationStep: React.FC<DignitasQualificationStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const { score, criteria } = calculateDignitasScore(consultationState);
  const qualified = score >= 4;

  useEffect(() => {
    onSelection({ 
      dignitasScore: score,
      dignitasQualified: qualified 
    });

    // Auto-advance after showing qualification
    const timer = setTimeout(() => {
      onNext();
    }, qualified ? 4000 : 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!qualified) {
    // Quick pass-through for non-qualified
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="space-y-8"
      >
        <div className="text-center space-y-4">
          <Sparkles className="w-16 h-16 text-primary mx-auto" />
          <h3 className="text-3xl font-playfair gold-text-gradient">
            Preparing Your Recommendation
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Creating a personalized package just for you...
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          <Crown className="w-20 h-20 text-primary mx-auto" />
        </motion.div>
        <h3 className="text-3xl font-playfair gold-text-gradient">
          Dignitas Experience Qualified
        </h3>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Your vision aligns with our premium Digital Heritage OS
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        <Card className="p-8 bg-gradient-to-br from-primary/20 to-primary/10 backdrop-blur-sm border-primary/30">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <p className="text-2xl font-bold text-foreground">
                Qualification Score: {score}/6
              </p>
              <p className="text-muted-foreground">
                You've met {score} of 6 criteria for our Dignitas Experience
              </p>
            </div>

            <div className="space-y-3">
              {criteria.map((criterion, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + (index * 0.1) }}
                  className={`flex items-start gap-3 p-3 rounded-lg ${
                    criterion.met 
                      ? 'bg-green-500/10 border border-green-500/20' 
                      : 'bg-muted/50 border border-border'
                  }`}
                >
                  {criterion.met ? (
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                  )}
                  <span className={`text-sm ${criterion.met ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {criterion.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="pt-6 border-t border-border text-center"
            >
              <p className="text-foreground font-medium mb-2">
                What This Means:
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Your consultation reveals a family that values legacy preservation, cultural depth, 
                and artistic excellence. You qualify for our <span className="text-primary font-semibold">Dignitas Experience</span> — 
                a three-pillar approach combining Atelier sessions, Curated Encounters, and Digital Vault archiving.
              </p>
            </motion.div>
          </div>
        </Card>
      </motion.div>

      <div className="text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="text-sm text-muted-foreground"
        >
          Preparing your personalized Dignitas recommendation...
        </motion.p>
      </div>
    </motion.div>
  );
};

export default DignitasQualificationStep;
