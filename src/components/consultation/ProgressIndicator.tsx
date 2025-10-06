import React from 'react';
import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { ConsultationStep, ConsultationState } from '@/types/ConsultationTypes';

interface ProgressIndicatorProps {
  currentStep: ConsultationStep;
  consultationState: ConsultationState;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ currentStep, consultationState }) => {
  const calculateExpectedPath = (): { totalSteps: number; currentIndex: number; pathName: string } => {
    const { entryMotivation, budgetRange, serviceType, primaryPainPoint, venueStatus, culturalApproach } = consultationState;
    
    // Base steps everyone sees
    const baseSteps: ConsultationStep[] = ['welcome', 'entry-motivation'];
    
    // Conditional Phase 1 steps
    if (entryMotivation === 'referred') {
      baseSteps.push('referral-details');
    }
    if (entryMotivation === 'trauma') {
      baseSteps.push('trauma-resolution');
    }
    
    baseSteps.push('budget-reality');
    
    if (budgetRange === 'figuring-out') {
      baseSteps.push('budget-education');
    }
    
    baseSteps.push('decision-maker', 'service-type');
    
    // Phase 2: Pain Point Detection (always shown after service-type)
    baseSteps.push('pain-point-detection');
    
    // Conditional Phase 2 steps based on pain point
    if (primaryPainPoint === 'venue') {
      baseSteps.push('venue-intelligence');
      if (venueStatus === 'challenges') {
        baseSteps.push('venue-challenges');
      }
    }
    if (primaryPainPoint === 'timeline') {
      baseSteps.push('timeline-urgency');
    }
    if (primaryPainPoint === 'cultural-balance') {
      baseSteps.push('cultural-approach');
      if (culturalApproach === 'very-traditional') {
        baseSteps.push('religious-requirements');
      }
    }
    if (primaryPainPoint === 'privacy') {
      baseSteps.push('privacy-preferences');
    }
    if (primaryPainPoint === 'vendor-trauma') {
      baseSteps.push('vendor-trauma-details');
    }
    
    // Service-specific steps (Phase 3+)
    if (serviceType === 'adventure') {
      baseSteps.push('adventure-destination', 'adventure-travel', 'adventure-style', 'adventure-duration');
    } else {
      baseSteps.push('event-scale', 'coverage-style', 'priorities', 'timeline', 'budget');
    }
    
    baseSteps.push('recommendation');
    
    // Dignitas step is conditional but add to total
    baseSteps.push('dignitas-invitation');
    
    const currentIndex = baseSteps.indexOf(currentStep);
    const totalSteps = baseSteps.length;
    
    // Determine path name for messaging
    let pathName = 'Standard Consultation';
    if (entryMotivation === 'referred') pathName = 'Referred Family Fast Track';
    if (entryMotivation === 'trauma') pathName = 'Trust Building Journey';
    if (entryMotivation === 'urgent') pathName = 'Urgent Booking Path';
    if (entryMotivation === 'serious') pathName = 'Serious Inquiry Path';
    if (primaryPainPoint === 'venue') pathName = 'Venue Intelligence Path';
    if (primaryPainPoint === 'timeline') pathName = 'Time-Sensitive Path';
    if (primaryPainPoint === 'vendor-trauma') pathName = 'Trust Rebuilding Path';
    
    return { totalSteps, currentIndex, pathName };
  };
  
  const { totalSteps, currentIndex, pathName } = calculateExpectedPath();
  const progress = ((currentIndex + 1) / totalSteps) * 100;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-primary/20"
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-playfair text-muted-foreground">
            {pathName}
          </span>
          <span className="text-xs font-playfair text-primary">
            Step {currentIndex + 1} of {totalSteps}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>
    </motion.div>
  );
};

export default ProgressIndicator;
