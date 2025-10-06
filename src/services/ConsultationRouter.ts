import { ConsultationState, ConsultationStep } from '@/types/ConsultationTypes';

interface RouteDefinition {
  from: ConsultationStep;
  to: (state: ConsultationState) => ConsultationStep;
  validates?: (state: ConsultationState) => boolean;
}

interface ServiceFlowConfig {
  routes: RouteDefinition[];
  skipLogic: {
    [step: string]: (state: ConsultationState) => boolean;
  };
}

// Wedding/Cultural/Family Flow Configuration
const WEDDING_FLOW: ServiceFlowConfig = {
  routes: [
    { from: 'welcome', to: () => 'entry-motivation' },
    { 
      from: 'entry-motivation', 
      to: (state) => {
        if (state.entryMotivation === 'referred') return 'referral-details';
        if (state.entryMotivation === 'trauma') return 'trauma-resolution';
        return 'budget-reality';
      }
    },
    { from: 'referral-details', to: () => 'budget-reality' },
    { from: 'trauma-resolution', to: () => 'budget-reality' },
    {
      from: 'budget-reality',
      to: (state) => state.budgetRange === 'figuring-out' ? 'budget-education' : 'decision-maker'
    },
    { from: 'budget-education', to: () => 'budget-reality' },
    { from: 'decision-maker', to: () => 'service-type' },
    { from: 'service-type', to: () => 'pain-point-detection' },
    {
      from: 'pain-point-detection',
      to: (state) => {
        if (state.primaryPainPoint === 'venue') return 'venue-intelligence';
        if (state.primaryPainPoint === 'timeline') return 'timeline-urgency';
        if (state.primaryPainPoint === 'cultural-balance') return 'cultural-approach';
        if (state.primaryPainPoint === 'privacy') return 'privacy-preferences';
        if (state.primaryPainPoint === 'vendor-trauma') return 'vendor-trauma-details';
        return 'event-scale';
      }
    },
    {
      from: 'venue-intelligence',
      to: (state) => state.venueStatus === 'challenges' ? 'venue-challenges' : 'event-scale'
    },
    { from: 'venue-challenges', to: () => 'event-scale' },
    { from: 'timeline-urgency', to: () => 'event-scale' },
    {
      from: 'cultural-approach',
      to: (state) => state.culturalApproach === 'very-traditional' ? 'religious-requirements' : 'event-scale'
    },
    { from: 'religious-requirements', to: () => 'event-scale' },
    { from: 'privacy-preferences', to: () => 'event-scale' },
    { from: 'vendor-trauma-details', to: () => 'event-scale' },
    {
      from: 'event-scale',
      to: (state) => state.eventScale === 'Intimate gathering (up to 50 guests)' ? 'scale-intent' : 'family-dynamics'
    },
    { from: 'scale-intent', to: () => 'family-dynamics' },
    { from: 'family-dynamics', to: () => 'coverage-context' },
    { from: 'coverage-context', to: () => 'priority-ranking' },
    { from: 'priority-ranking', to: () => 'hesitation-surfacing' },
    { from: 'hesitation-surfacing', to: () => 'tier-calculation' },
    {
      from: 'tier-calculation',
      to: (state) => state.budgetMismatch ? 'budget-mismatch-education' : 'dignitas-qualification'
    },
    { from: 'budget-mismatch-education', to: () => 'dignitas-qualification' },
    { from: 'dignitas-qualification', to: () => 'lingering-concerns' },
    { from: 'lingering-concerns', to: () => 'recommendation' }
  ],
  skipLogic: {}
};

// Atelier Studio Flow Configuration
const ATELIER_FLOW: ServiceFlowConfig = {
  routes: [
    { from: 'welcome', to: () => 'entry-motivation' },
    { 
      from: 'entry-motivation', 
      to: (state) => {
        if (state.entryMotivation === 'referred') return 'referral-details';
        if (state.entryMotivation === 'trauma') return 'trauma-resolution';
        return 'budget-reality';
      }
    },
    { from: 'referral-details', to: () => 'budget-reality' },
    { from: 'trauma-resolution', to: () => 'budget-reality' },
    {
      from: 'budget-reality',
      to: (state) => state.budgetRange === 'figuring-out' ? 'budget-education' : 'decision-maker'
    },
    { from: 'budget-education', to: () => 'budget-reality' },
    { from: 'decision-maker', to: () => 'service-type' },
    { from: 'service-type', to: () => 'pain-point-detection' },
    { from: 'pain-point-detection', to: () => 'event-scale' },
    { from: 'event-scale', to: () => 'family-dynamics' },
    { from: 'family-dynamics', to: () => 'hesitation-surfacing' }, // Skip coverage-context & priority-ranking
    { from: 'hesitation-surfacing', to: () => 'dignitas-qualification' }, // Skip tier-calculation
    { from: 'dignitas-qualification', to: () => 'lingering-concerns' },
    { from: 'lingering-concerns', to: () => 'recommendation' }
  ],
  skipLogic: {
    'coverage-context': () => true,
    'priority-ranking': () => true,
    'tier-calculation': () => true,
    'budget-mismatch-education': () => true
  }
};

// Adventure Photography Flow Configuration
const ADVENTURE_FLOW: ServiceFlowConfig = {
  routes: [
    { from: 'welcome', to: () => 'entry-motivation' },
    { 
      from: 'entry-motivation', 
      to: (state) => {
        if (state.entryMotivation === 'referred') return 'referral-details';
        if (state.entryMotivation === 'trauma') return 'trauma-resolution';
        return 'budget-reality';
      }
    },
    { from: 'referral-details', to: () => 'budget-reality' },
    { from: 'trauma-resolution', to: () => 'budget-reality' },
    {
      from: 'budget-reality',
      to: (state) => state.budgetRange === 'figuring-out' ? 'budget-education' : 'decision-maker'
    },
    { from: 'budget-education', to: () => 'budget-reality' },
    { from: 'decision-maker', to: () => 'service-type' },
    { from: 'service-type', to: () => 'pain-point-detection' },
    { from: 'pain-point-detection', to: () => 'adventure-destination' },
    { from: 'adventure-destination', to: () => 'adventure-travel' },
    { from: 'adventure-travel', to: () => 'adventure-style' },
    { from: 'adventure-style', to: () => 'adventure-duration' },
    { from: 'adventure-duration', to: () => 'recommendation' }
  ],
  skipLogic: {
    'event-scale': () => true,
    'family-dynamics': () => true,
    'coverage-context': () => true,
    'priority-ranking': () => true,
    'hesitation-surfacing': () => true,
    'tier-calculation': () => true,
    'budget-mismatch-education': () => true,
    'dignitas-qualification': () => true,
    'lingering-concerns': () => true
  }
};

// Family Portraits Flow (same as wedding for now)
const FAMILY_FLOW: ServiceFlowConfig = WEDDING_FLOW;

// Cultural Events Flow (same as wedding for now)
const CULTURAL_FLOW: ServiceFlowConfig = WEDDING_FLOW;

export class ConsultationRouter {
  private flows: Map<string, ServiceFlowConfig>;
  
  constructor() {
    this.flows = new Map([
      ['wedding', WEDDING_FLOW],
      ['atelier', ATELIER_FLOW],
      ['adventure', ADVENTURE_FLOW],
      ['family', FAMILY_FLOW],
      ['cultural', CULTURAL_FLOW]
    ]);
  }
  
  getNextStep(current: ConsultationStep, state: ConsultationState): ConsultationStep {
    const serviceType = state.serviceType || 'wedding';
    const flow = this.flows.get(serviceType);
    
    if (!flow) {
      console.error(`Unknown service type: ${serviceType}, falling back to wedding flow`);
      return this.getNextStepFromFlow(current, state, WEDDING_FLOW);
    }
    
    return this.getNextStepFromFlow(current, state, flow);
  }
  
  private getNextStepFromFlow(
    current: ConsultationStep,
    state: ConsultationState,
    flow: ServiceFlowConfig
  ): ConsultationStep {
    // Find route definition
    const route = flow.routes.find(r => r.from === current);
    
    if (!route) {
      console.error(`No route defined for step: ${current} in service: ${state.serviceType}`);
      return 'recommendation'; // Fallback to end
    }
    
    const nextStep = route.to(state);
    
    // Check if next step should be skipped
    const shouldSkip = flow.skipLogic[nextStep];
    if (shouldSkip && shouldSkip(state)) {
      // Recursively skip to next valid step
      return this.getNextStepFromFlow(nextStep, state, flow);
    }
    
    return nextStep;
  }
  
  validateStateForStep(step: ConsultationStep, state: ConsultationState): boolean {
    // Basic validation - can be expanded
    if (step === 'recommendation' && !state.serviceType) {
      console.warn('Cannot show recommendation without service type');
      return false;
    }
    return true;
  }
  
  getFlowConfig(serviceType: string): ServiceFlowConfig | undefined {
    return this.flows.get(serviceType);
  }
}

export const consultationRouter = new ConsultationRouter();
