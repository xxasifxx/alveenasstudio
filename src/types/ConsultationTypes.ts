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
  
  // NEW: Geographic & Professional Context
  location?: 'gujranwala' | 'lahore' | 'islamabad' | 'other';
  localVenue?: string;
  familyProfession?: 'doctor' | 'business' | 'education' | 'government' | 'other';
  communityStanding?: 'very-important' | 'somewhat-important' | 'not-important';
  
  // NEW: Multi-Event Potential
  otherEventsPlanned?: string[];
  familyNetworkSize?: 'small' | 'medium' | 'large';
  referralPotential?: 'high' | 'medium' | 'low';
  
  // NEW: Previous Experience Detail
  previousPhotographerName?: string;
  previousExperienceSatisfaction?: 'very-unsatisfied' | 'unsatisfied' | 'neutral' | 'satisfied';
  whatWentWrong?: string;
  
  // NEW: Atelier-Specific
  atelierSessionType?: 'studio-portraits' | 'location-shoot' | 'bridal-prep' | 'family-formal';
  atelierDuration?: '2-hours' | 'half-day' | 'full-day';
  
  // NEW: Cultural Event Specifics
  culturalEventType?: 'eid' | 'aqiqah' | 'valima' | 'milestone' | 'other';
  
  // NEW: Family Portrait Specifics
  portraitFrequency?: 'first-time' | 'annual' | 'occasional' | 'milestone';
  generationsIncluded?: number;
  
  // NEW: Contact Context
  bestContactTime?: 'morning' | 'afternoon' | 'evening';
  preferredContactMethod?: 'whatsapp' | 'call' | 'email';
  urgencyLevel?: 'emergency' | 'urgent' | 'normal';
  
  // NEW: Journey Metadata
  consultationStartTime?: Date;
  consultationEndTime?: Date;
  totalTimeSpent?: number;
  pathComplexity?: 'simple' | 'moderate' | 'complex';
  dropOffPoints?: string[];
  
  // NEW: Qualification Scores
  culturalAuthenticityScore?: number;
  budgetAlignmentScore?: number;
  timelineReadinessScore?: number;
  familyApprovalScore?: number;
  overallQualificationScore?: number;
  
  // NEW: Recommendation Confidence
  recommendationConfidence?: 'very-high' | 'high' | 'moderate' | 'low';
  reasonForConfidence?: string;
  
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
  
  // Phase 2 steps
  | 'pain-point-detection'
  | 'venue-intelligence'
  | 'venue-challenges'
  | 'venue-recommendations'
  | 'timeline-urgency'
  | 'cultural-approach'
  | 'religious-requirements'
  | 'privacy-preferences'
  | 'vendor-trauma-details'
  
  // NEW: Geographic & Professional Context
  | 'location-detection'
  | 'professional-family-assessment'
  | 'community-standing-assessment'
  
  // NEW: Multi-Event Potential
  | 'multi-event-detection'
  | 'family-network-assessment'
  
  // NEW: Service-Specific Deep Dives
  | 'atelier-session-planning'
  | 'cultural-event-type'
  | 'family-portrait-tradition'
  
  // Phase 3 steps
  | 'scale-intent'
  | 'family-dynamics'
  | 'coverage-context'
  | 'priority-ranking'
  | 'hesitation-surfacing'
  | 'micro-consultation'
  
  // Phase 4 steps
  | 'tier-calculation'
  | 'budget-mismatch-education'
  | 'dignitas-qualification'
  
  // Phase 5 steps
  | 'lingering-concerns'
  
  // Existing steps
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
