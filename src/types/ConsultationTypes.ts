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
  venueType?: 'home' | 'banquet' | 'outdoor' | 'hotel' | 'unique';
  venueChallenges?: string[];
  timelineUrgency?: 'emergency' | 'rushed' | 'comfortable' | 'planning-ahead';
  culturalApproach?: 'very-traditional' | 'mixed' | 'mostly-modern' | 'progressive';
  religiousRequirements?: string[];
  privacyNeeds?: 'strict-gender-separation' | 'ladies-only-preferred' | 'flexible' | 'not-applicable';
  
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
  | 'timeline-urgency'
  | 'cultural-approach'
  | 'religious-requirements'
  | 'privacy-preferences'
  | 'vendor-trauma-details'
  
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
  | 'adventure-duration';
