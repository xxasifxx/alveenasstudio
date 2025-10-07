import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ConsultationStep, ConsultationState } from '@/types/ConsultationTypes';

// Phase 2 & 3: Import services and step registry
import { ConsultationStateManager } from '@/services/ConsultationStateManager';
import { consultationRouter } from '@/services/ConsultationRouter';
import { getStepComponent, getStepConfig } from './StepRegistry';
import ProgressIndicator from './ProgressIndicator';

const ConsultationFlow: React.FC = () => {
  // Phase 2: Use ConsultationStateManager
  const stateManager = useRef(new ConsultationStateManager()).current;
  const [currentStep, setCurrentStep] = useState<ConsultationStep>('welcome');
  const [consultationState, setConsultationState] = useState<ConsultationState>(stateManager.getState());
  
  // Subscribe to state changes
  useEffect(() => {
    return stateManager.subscribe((newState) => {
      setConsultationState(newState);
    });
  }, [stateManager]);
  
  // Handle state updates from step components
  const handleSelection = (updates: Partial<ConsultationState>) => {
    stateManager.updateState(updates, currentStep);
  };
  
  // Advance to next step using router
  const advanceToNextStep = () => {
    const state = stateManager.getState();
    const nextStep = consultationRouter.getNextStep(currentStep, state);
    setCurrentStep(nextStep);
  };
  
  // Handle back button
  const handleBack = () => {
    const previousState = stateManager.goBack();
    if (previousState) {
      const previousStep = stateManager.getPreviousStep();
      if (previousStep) {
        setCurrentStep(previousStep);
      }
    }
  };
  
  // Calculate progress
  const calculateProgress = () => {
    if (!consultationState.pathTaken || consultationState.pathTaken.length === 0) {
      return 0;
    }
    
    const currentIndex = consultationState.pathTaken.indexOf(currentStep);
    if (currentIndex === -1) {
      return ((consultationState.pathTaken.length + 1) / (consultationState.pathTaken.length + 5)) * 100;
    }
    
    const estimatedTotal = consultationState.pathTaken.length + 5;
    return ((currentIndex + 1) / estimatedTotal) * 100;
  };
  
  const progress = calculateProgress();
  
  // Get step configuration
  const stepConfig = getStepConfig(currentStep);
  const StepComponent = getStepComponent(currentStep);
  
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white py-16 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('/lovable-uploads/wedding-venue-chandeliers.jpg')] opacity-5 bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Progress Indicator */}
        {stepConfig.showProgress && (
          <ProgressIndicator 
            currentStep={currentStep}
            consultationState={consultationState}
          />
        )}
        
        {/* Step Content */}
        <AnimatePresence mode="wait">
          <StepComponent
            key={currentStep}
            consultationState={consultationState}
            onSelection={handleSelection}
            onNext={advanceToNextStep}
          />
        </AnimatePresence>
        
        {/* Back Button */}
        {stepConfig.showBackButton && stateManager.canGoBack() && (
          <div className="mt-8 text-center">
            <button
              onClick={handleBack}
              className="text-primary/70 hover:text-primary font-playfair text-sm transition-colors"
            >
              ← Go back
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ConsultationFlow;
