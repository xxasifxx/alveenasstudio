import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, Award, Sparkles } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Card } from '@/components/ui/card';

interface TierCalculationStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const calculateExpectedTier = (state: ConsultationState): ConsultationState['expectedTier'] => {
  let score = 0;
  
  // Event scale scoring
  if (state.eventScale?.includes('Grand celebration')) score += 3;
  else if (state.eventScale?.includes('Medium')) score += 2;
  else if (state.eventScale?.includes('Intimate')) score += 1;
  
  // Coverage style scoring
  if (state.coverageStyle?.toLowerCase().includes('cinematic')) score += 3;
  else if (state.coverageStyle?.toLowerCase().includes('comprehensive')) score += 2;
  else score += 1;
  
  // Timeline urgency scoring
  if (state.timelineUrgency === 'emergency') score += 2;
  else if (state.timelineUrgency === 'rushed') score += 1;
  
  // Priorities scoring - check top 3
  const topPriorities = state.prioritiesRanked?.slice(0, 3) || [];
  if (topPriorities.includes('artistic-excellence')) score += 1;
  if (topPriorities.includes('cultural-authenticity')) score += 1;
  
  // Family dynamics scoring
  if (state.familyDynamics === 'professional-community') score += 2;
  else if (state.familyDynamics === 'community-standing') score += 2;
  else if (state.familyDynamics === 'multiple-branches') score += 1;
  
  // Venue challenges scoring
  if (state.venueChallenges && state.venueChallenges.length > 2) score += 1;
  
  // Calculate tier based on score
  if (score >= 10) return 'platinum';
  if (score >= 7) return 'gold';
  if (score >= 4) return 'silver';
  return 'bronze';
};

const tierDetails = {
  bronze: {
    name: 'Bronze Dignity',
    range: '₨70,000 - ₨100,000',
    icon: Award,
    color: 'from-amber-500/20 to-orange-500/20 border-amber-400/30',
    description: 'Respectful documentation with professional excellence and cultural sensitivity'
  },
  silver: {
    name: 'Silver Excellence',
    range: '₨100,000 - ₨200,000',
    icon: Sparkles,
    color: 'from-slate-400/20 to-zinc-400/20 border-slate-400/30',
    description: 'Comprehensive coverage with artistic direction and family inclusion'
  },
  gold: {
    name: 'Gold Premium',
    range: '₨200,000 - ₨300,000',
    icon: TrendingUp,
    color: 'from-yellow-500/20 to-amber-500/20 border-yellow-400/30',
    description: 'Cinematic storytelling with premium service and cultural mastery'
  },
  platinum: {
    name: 'Platinum Legacy',
    range: '₨300,000+',
    icon: Sparkles,
    color: 'from-purple-500/20 to-pink-500/20 border-purple-400/30',
    description: 'Complete legacy preservation with Dignitas qualification potential'
  }
};

const TierCalculationStep: React.FC<TierCalculationStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  useEffect(() => {
    const expectedTier = calculateExpectedTier(consultationState);
    const budgetMismatch = consultationState.budgetRange !== expectedTier;
    
    onSelection({ 
      expectedTier,
      budgetMismatch 
    });
    
    // Auto-advance after showing calculation
    const timer = setTimeout(() => {
      onNext();
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  const expectedTier = calculateExpectedTier(consultationState);
  const tierInfo = tierDetails[expectedTier];
  const TierIcon = tierInfo.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-4">
        <Calculator className="w-16 h-16 text-primary mx-auto" />
        <h3 className="text-3xl font-playfair gold-text-gradient">
          Calculating Your Perfect Tier
        </h3>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Based on your preferences, timeline, and priorities...
        </p>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <Card className={`p-8 bg-gradient-to-br ${tierInfo.color} backdrop-blur-sm border-2`}>
          <div className="text-center space-y-4">
            <TierIcon className="w-16 h-16 text-primary mx-auto" />
            <h4 className="text-2xl font-bold text-foreground">
              {tierInfo.name}
            </h4>
            <p className="text-3xl font-playfair gold-text-gradient">
              {tierInfo.range}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {tierInfo.description}
            </p>
          </div>
        </Card>
      </motion.div>

      <div className="text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-sm text-muted-foreground"
        >
          Analyzing budget alignment...
        </motion.p>
      </div>
    </motion.div>
  );
};

export default TierCalculationStep;
