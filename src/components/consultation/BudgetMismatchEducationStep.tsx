import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, CheckCircle, ChevronRight } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface BudgetMismatchEducationStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const tierRanges = {
  bronze: { min: 70000, max: 100000, name: 'Bronze Dignity' },
  silver: { min: 100000, max: 200000, name: 'Silver Excellence' },
  gold: { min: 200000, max: 300000, name: 'Gold Premium' },
  platinum: { min: 300000, max: 500000, name: 'Platinum Legacy' }
};

const BudgetMismatchEducationStep: React.FC<BudgetMismatchEducationStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const { budgetRange, expectedTier, budgetMismatch } = consultationState;

  // Skip if no mismatch - use useEffect to avoid setState during render
  useEffect(() => {
    if (!budgetMismatch || budgetRange === expectedTier) {
      onNext();
    }
  }, [budgetMismatch, budgetRange, expectedTier, onNext]);

  // Still return null during first render if no mismatch
  if (!budgetMismatch || budgetRange === expectedTier) {
    return null;
  }

  const currentTier = tierRanges[budgetRange as keyof typeof tierRanges];
  const recommendedTier = tierRanges[expectedTier as keyof typeof tierRanges];

  const isUnderBudget = budgetRange && expectedTier && 
    tierRanges[budgetRange as keyof typeof tierRanges].max < 
    tierRanges[expectedTier as keyof typeof tierRanges].min;

  const handleAcceptRecommendation = () => {
    onSelection({ budgetRange: expectedTier });
    onNext();
  };

  const handleKeepBudget = () => {
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-4">
        <h3 className="text-3xl font-playfair gold-text-gradient">
          Let's Talk About Your Investment
        </h3>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Based on what you've shared, here's what we need to discuss:
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingDown className="w-5 h-5" />
              <span className="text-sm font-medium">Your Current Budget</span>
            </div>
            <h4 className="text-2xl font-bold text-foreground">
              {currentTier.name}
            </h4>
            <p className="text-xl text-primary">
              ₨{currentTier.min.toLocaleString()} - ₨{currentTier.max.toLocaleString()}
            </p>
          </div>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">Recommended Tier</span>
            </div>
            <h4 className="text-2xl font-bold text-foreground">
              {recommendedTier.name}
            </h4>
            <p className="text-xl text-primary">
              ₨{recommendedTier.min.toLocaleString()} - ₨{recommendedTier.max.toLocaleString()}
            </p>
          </div>
        </Card>
      </div>

      <Card className="max-w-3xl mx-auto p-8 bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-sm border-primary/20">
        <div className="space-y-4">
          <h4 className="text-xl font-semibold text-foreground">
            {isUnderBudget ? 'Here\'s What\'s Realistic:' : 'Great News - You Have Options:'}
          </h4>
          
          {isUnderBudget ? (
            <div className="space-y-3">
              <p className="text-muted-foreground leading-relaxed">
                Your vision for a {consultationState.eventScale?.toLowerCase()} with{' '}
                {consultationState.coverageStyle?.toLowerCase()} coverage typically falls in the{' '}
                <span className="text-primary font-semibold">{recommendedTier.name}</span> range.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <span className="text-foreground font-semibold">However</span>, we honor every budget with equal dignity. 
                At <span className="text-primary font-semibold">{currentTier.name}</span>, we can still deliver 
                professional excellence and cultural respect. We'll adjust the scope while maintaining quality.
              </p>
              <div className="mt-6 space-y-2">
                <p className="text-sm font-medium text-foreground">What changes at your budget level:</p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Essential coverage focused on key moments</li>
                  <li>• Streamlined editing timeline</li>
                  <li>• Same cultural respect and professionalism</li>
                  <li>• Same technical quality standards</li>
                </ul>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground leading-relaxed">
              Your budget allows for the <span className="text-primary font-semibold">{recommendedTier.name}</span> experience, 
              which perfectly matches what you're looking for. This investment ensures we can deliver everything you've described.
            </p>
          )}
        </div>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        {isUnderBudget && (
          <Button 
            onClick={handleAcceptRecommendation}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Adjust to {recommendedTier.name}
            <ChevronRight className="ml-2 w-4 h-4" />
          </Button>
        )}
        
        <Button 
          onClick={handleKeepBudget}
          size="lg"
          variant={isUnderBudget ? "outline" : "default"}
          className={isUnderBudget ? "" : "bg-primary hover:bg-primary/90 text-primary-foreground"}
        >
          <CheckCircle className="mr-2 w-4 h-4" />
          {isUnderBudget ? `Continue with ${currentTier.name}` : 'Continue'}
        </Button>
      </div>
    </motion.div>
  );
};

export default BudgetMismatchEducationStep;
