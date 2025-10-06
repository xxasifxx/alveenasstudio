export interface ConsultationState {
  // Phase 1: Entry & Trust Building
  entryMotivation?: 'exploring' | 'serious' | 'referred' | 'trauma' | 'urgent' | 'planning';
  referralSource?: string;
  referredBy?: string;
  previousVendorIssues?: string[];
  budgetRange?: 'figuring-out' | 'bronze' | 'silver' | 'gold' | 'platinum';
  decisionMaker?: 'couple' | 'mother' | 'grandmother' | 'father' | 'council' | 'discussing';
  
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
  // Phase 1 steps (NEW)
  | 'welcome'
  | 'entry-motivation'
  | 'referral-details'
  | 'trauma-resolution'
  | 'budget-reality'
  | 'budget-education'
  | 'decision-maker'
  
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
