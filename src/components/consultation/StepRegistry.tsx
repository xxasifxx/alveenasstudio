import React from 'react';
import { ConsultationStep, ConsultationState } from '@/types/ConsultationTypes';

// Import step components
import WelcomeStep from './steps/WelcomeStep';
import ServiceTypeStep from './steps/ServiceTypeStep';
import EventScaleStep from './steps/EventScaleStep';
import CoverageStyleStep from './steps/CoverageStyleStep';
import PrioritiesStep from './steps/PrioritiesStep';
import TimelineStep from './steps/TimelineStep';
import BudgetStep from './steps/BudgetStep';
import RecommendationStep from './steps/RecommendationStep';

// Import phase-specific steps
import {
  EntryMotivationStep,
  ReferralDetailsStep,
  TraumaResolutionStep,
  BudgetRealityStep,
  BudgetEducationStep,
  DecisionMakerStep
} from './Phase1Steps';
import PainPointDetectionStep from './PainPointDetectionStep';
import EnhancedVenueIntelligenceStep from './EnhancedVenueIntelligenceStep';
import VenueChallengesStep from './VenueChallengesStep';
import VenueRecommendationsStep from './VenueRecommendationsStep';
import TimelineUrgencyStep from './TimelineUrgencyStep';
import CulturalApproachStep from './CulturalApproachStep';
import ReligiousRequirementsStep from './ReligiousRequirementsStep';
import PrivacyPreferencesStep from './PrivacyPreferencesStep';
import VendorTraumaDetailsStep from './VendorTraumaDetailsStep';
import EnhancedScaleIntentStep from './EnhancedScaleIntentStep';
import FamilyDynamicsStep from './FamilyDynamicsStep';
import CoverageContextStep from './CoverageContextStep';
import PriorityRankingStep from './PriorityRankingStep';
import HesitationSurfacingStep from './HesitationSurfacingStep';
import TierCalculationStep from './TierCalculationStep';
import BudgetMismatchEducationStep from './BudgetMismatchEducationStep';
import DignitasQualificationStep from './DignitasQualificationStep';
import LingeringConcernsStep from './LingeringConcernsStep';

// Import adventure steps
import {
  AdventureDestinationStep,
  AdventureTravelStep,
  AdventureStyleStep,
  AdventureDurationStep
} from './AdventureSteps';

// Import missing step components
import MicroConsultationStep from './steps/MicroConsultationStep';
import DignitasInvitationStep from './steps/DignitasInvitationStep';
import LocationDetectionStep from './steps/LocationDetectionStep';
import ProfessionalFamilyAssessmentStep from './steps/ProfessionalFamilyAssessmentStep';
import CommunityStandingAssessmentStep from './steps/CommunityStandingAssessmentStep';
import MultiEventDetectionStep from './steps/MultiEventDetectionStep';
import FamilyNetworkAssessmentStep from './steps/FamilyNetworkAssessmentStep';
import AtelierSessionPlanningStep from './steps/AtelierSessionPlanningStep';
import CulturalEventTypeStep from './steps/CulturalEventTypeStep';
import FamilyPortraitTraditionStep from './steps/FamilyPortraitTraditionStep';

export interface StepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

export interface StepConfig {
  component: React.ComponentType<any>;
  showBackButton: boolean;
  showProgress: boolean;
}

export const STEP_REGISTRY: Record<ConsultationStep, StepConfig> = {
  // Welcome
  'welcome': {
    component: WelcomeStep,
    showBackButton: false,
    showProgress: false
  },
  
  // Phase 1: Entry & Trust Building
  'entry-motivation': {
    component: EntryMotivationStep,
    showBackButton: true,
    showProgress: true
  },
  'referral-details': {
    component: ReferralDetailsStep,
    showBackButton: true,
    showProgress: true
  },
  'trauma-resolution': {
    component: TraumaResolutionStep,
    showBackButton: true,
    showProgress: true
  },
  'budget-reality': {
    component: BudgetRealityStep,
    showBackButton: true,
    showProgress: true
  },
  'budget-education': {
    component: BudgetEducationStep,
    showBackButton: true,
    showProgress: true
  },
  'decision-maker': {
    component: DecisionMakerStep,
    showBackButton: true,
    showProgress: true
  },
  
  // Service Type
  'service-type': {
    component: ServiceTypeStep,
    showBackButton: true,
    showProgress: true
  },
  
  // Phase 2: Pain Point Detection
  'pain-point-detection': {
    component: PainPointDetectionStep,
    showBackButton: true,
    showProgress: true
  },
  'venue-intelligence': {
    component: EnhancedVenueIntelligenceStep,
    showBackButton: true,
    showProgress: true
  },
  'venue-challenges': {
    component: VenueChallengesStep,
    showBackButton: true,
    showProgress: true
  },
  'venue-recommendations': {
    component: VenueRecommendationsStep,
    showBackButton: true,
    showProgress: true
  },
  'timeline-urgency': {
    component: TimelineUrgencyStep,
    showBackButton: true,
    showProgress: true
  },
  'cultural-approach': {
    component: CulturalApproachStep,
    showBackButton: true,
    showProgress: true
  },
  'religious-requirements': {
    component: ReligiousRequirementsStep,
    showBackButton: true,
    showProgress: true
  },
  'privacy-preferences': {
    component: PrivacyPreferencesStep,
    showBackButton: true,
    showProgress: true
  },
  'vendor-trauma-details': {
    component: VendorTraumaDetailsStep,
    showBackButton: true,
    showProgress: true
  },
  
  // Phase 3: Deep Qualification
  'event-scale': {
    component: EventScaleStep,
    showBackButton: true,
    showProgress: true
  },
  'scale-intent': {
    component: EnhancedScaleIntentStep,
    showBackButton: true,
    showProgress: true
  },
  'family-dynamics': {
    component: FamilyDynamicsStep,
    showBackButton: true,
    showProgress: true
  },
  'coverage-context': {
    component: CoverageContextStep,
    showBackButton: true,
    showProgress: true
  },
  'coverage-style': {
    component: CoverageStyleStep,
    showBackButton: true,
    showProgress: true
  },
  'priority-ranking': {
    component: PriorityRankingStep,
    showBackButton: true,
    showProgress: true
  },
  'hesitation-surfacing': {
    component: HesitationSurfacingStep,
    showBackButton: true,
    showProgress: true
  },
  'micro-consultation': {
    component: MicroConsultationStep,
    showBackButton: true,
    showProgress: true
  },
  
  // Phase 4: Budget Qualification
  'tier-calculation': {
    component: TierCalculationStep,
    showBackButton: true,
    showProgress: true
  },
  'budget-mismatch-education': {
    component: BudgetMismatchEducationStep,
    showBackButton: true,
    showProgress: true
  },
  'dignitas-qualification': {
    component: DignitasQualificationStep,
    showBackButton: true,
    showProgress: true
  },
  
  // Phase 5: Recommendation
  'lingering-concerns': {
    component: LingeringConcernsStep,
    showBackButton: true,
    showProgress: true
  },
  'recommendation': {
    component: RecommendationStep,
    showBackButton: false,
    showProgress: false
  },
  'dignitas-invitation': {
    component: DignitasInvitationStep,
    showBackButton: false,
    showProgress: false
  },
  
  // Adventure Branch
  'adventure-destination': {
    component: AdventureDestinationStep,
    showBackButton: true,
    showProgress: true
  },
  'adventure-travel': {
    component: AdventureTravelStep,
    showBackButton: true,
    showProgress: true
  },
  'adventure-style': {
    component: AdventureStyleStep,
    showBackButton: true,
    showProgress: true
  },
  'adventure-duration': {
    component: AdventureDurationStep,
    showBackButton: true,
    showProgress: true
  },
  'adventure-hesitation': {
    component: HesitationSurfacingStep,
    showBackButton: true,
    showProgress: true
  },
  'adventure-qualification': {
    component: DignitasQualificationStep,
    showBackButton: true,
    showProgress: true
  },
  
  // Legacy steps
  'priorities': {
    component: PrioritiesStep,
    showBackButton: true,
    showProgress: true
  },
  'timeline': {
    component: TimelineStep,
    showBackButton: true,
    showProgress: true
  },
  'budget': {
    component: BudgetStep,
    showBackButton: true,
    showProgress: true
  },
  
  // New context-aware steps
  'location-detection': {
    component: LocationDetectionStep,
    showBackButton: true,
    showProgress: true
  },
  'professional-family-assessment': {
    component: ProfessionalFamilyAssessmentStep,
    showBackButton: true,
    showProgress: true
  },
  'community-standing-assessment': {
    component: CommunityStandingAssessmentStep,
    showBackButton: true,
    showProgress: true
  },
  'multi-event-detection': {
    component: MultiEventDetectionStep,
    showBackButton: true,
    showProgress: true
  },
  'family-network-assessment': {
    component: FamilyNetworkAssessmentStep,
    showBackButton: true,
    showProgress: true
  },
  'atelier-session-planning': {
    component: AtelierSessionPlanningStep,
    showBackButton: true,
    showProgress: true
  },
  'cultural-event-type': {
    component: CulturalEventTypeStep,
    showBackButton: true,
    showProgress: true
  },
  'family-portrait-tradition': {
    component: FamilyPortraitTraditionStep,
    showBackButton: true,
    showProgress: true
  }
};

/**
 * Get step component by step name
 */
export function getStepComponent(step: ConsultationStep): React.ComponentType<any> {
  const config = STEP_REGISTRY[step];
  if (!config) {
    console.error(`Unknown step: ${step}`);
    return () => <div>Unknown step: {step}</div>;
  }
  return config.component;
}

/**
 * Get step configuration
 */
export function getStepConfig(step: ConsultationStep): StepConfig {
  const config = STEP_REGISTRY[step];
  if (!config) {
    console.error(`Unknown step: ${step}`);
    return {
      component: () => <div>Unknown step: {step}</div>,
      showBackButton: true,
      showProgress: true
    };
  }
  return config;
}
