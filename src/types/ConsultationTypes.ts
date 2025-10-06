export interface ConsultationState {
  // Phase 1: Entry & Trust Building
  entryMotivation?: 'exploring' | 'serious' | 'referred' | 'trauma' | 'urgent' | 'planning';
  referralSource?: string;
  referredBy?: string;
  previousVendorIssues?: string[];
  budgetRange?: 'figuring-out' | 'bronze' | 'silver' | 'gold' | 'platinum';
  decisionMaker?: 'couple' | 'mother' | 'grandmother' | 'father' | 'council' | 'discussing';
  
  // Phase 2: Pain Point Detection & Context
  primaryPainPoint?: 'venue' | 'timeline' | 'cultural-balance' | 'privacy' | 'vendor-trauma' | 'budget-concern' | 'none';
  venueStatus?: 'booked' | 'looking' | 'challenges';
  venueName?: string;
  venueType?: 'home' | 'banquet' | 'outdoor' | 'hotel' | 'mosque' | 'unique';
  venueChallenges?: string[];
  venueRecommendationsSeen?: boolean;
  timelineUrgency?: 'emergency' | 'rushed' | 'comfortable' | 'planning-ahead';
  culturalApproach?: 'very-traditional' | 'mixed' | 'mostly-modern' | 'progressive';
  religiousRequirements?: string[];
  privacyNeeds?: 'strict-gender-separation' | 'ladies-only-preferred' | 'flexible' | 'not-applicable';
  
  // Phase 3: Deep Qualification
  scaleReason?: 'choice' | 'budget' | 'cultural';
  familyDynamics?: 'close-immediate' | 'large-extended' | 'multiple-branches' | 'professional-community' | 'community-standing' | 'elder-led';
  coverageContext?: string;
  coverageDetails?: string[];
  prioritiesRanked?: string[];
  hesitations?: string[];
  microConsultationsViewed?: string[];
  
  // Phase 4: Budget Qualification & Mismatch
  expectedTier?: 'bronze' | 'silver' | 'gold' | 'platinum';
  budgetMismatch?: boolean;
  dignitasScore?: number;
  dignitasQualified?: boolean;
  
  // Existing fields (to preserve)
  serviceType?: string;
  eventScale?: string;
  coverageStyle?: string;
  priorities?: string[];
  timeline?: string;
  budget?: string;
  painPoints?: string[];
  adventureDestination?: string;
  adventureTravel?: string;
  adventureStyle?: string;
  adventureDuration?: string;
  
  // Phase 5: Recommendation & Conversion
  lingeringConcerns?: string[];
  recommendationNarrative?: string;
  whatsappMessageGenerated?: string;
  
  // Metadata
  pathTaken?: string[];
  completedSteps?: string[];
}

export type ConsultationStep = 
  // Phase 1 steps
  | 'welcome'
  | 'entry-motivation'
  | 'referral-details'
  | 'trauma-resolution'
  | 'budget-reality'
  | 'budget-education'
  | 'decision-maker'
  
  // Phase 2 steps (NEW)
  | 'pain-point-detection'
  | 'venue-intelligence'
  | 'venue-challenges'
  | 'venue-recommendations'
  | 'timeline-urgency'
  | 'cultural-approach'
  | 'religious-requirements'
  | 'privacy-preferences'
  | 'vendor-trauma-details'
  
  // Phase 3 steps (NEW)
  | 'scale-intent'
  | 'family-dynamics'
  | 'coverage-context'
  | 'priority-ranking'
  | 'hesitation-surfacing'
  | 'micro-consultation'
  
  // Phase 4 steps (NEW)
  | 'tier-calculation'
  | 'budget-mismatch-education'
  | 'dignitas-qualification'
  
  // Phase 5 steps (NEW)
  | 'lingering-concerns'
  
  // Existing steps (KEEP)
  | 'service-type'
  | 'event-scale'
  | 'coverage-style'
  | 'priorities'
  | 'timeline'
  | 'budget'
  | 'recommendation'
  | 'dignitas-invitation'
  | 'adventure-destination'
  | 'adventure-travel'
  | 'adventure-style'
  | 'adventure-duration'
  | 'adventure-hesitation'
  | 'adventure-qualification';
