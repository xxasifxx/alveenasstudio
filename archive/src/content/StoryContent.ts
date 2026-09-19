// Story Content System for Emotional Journey & Story Continuity
// Sacred Moments Photography - Pakistani/South Asian Wedding Photography

export interface StoryBridge {
  id: string;
  fromSection: string;
  toSection: string;
  emotionalState: 'inspiration' | 'consideration' | 'confidence' | 'excitement';
  title: string;
  message: string;
  culturalContext?: string;
  familyFocus?: 'parents' | 'couples' | 'elders' | 'multi-generational';
}

export interface PhotographerPersonality {
  name: string;
  culturalBackground: string;
  approach: string;
  values: string[];
  familyPhilosophy: string;
  culturalUnderstanding: string;
  personalTouch: string;
  trustBuilders: string[];
}

export interface EmotionalTouchpoint {
  id: string;
  section: string;
  emotion: string;
  trigger: string;
  outcome: string;
  culturalResonance: string;
}

export interface FamilyDecisionSupport {
  concernType: 'investment' | 'cultural-sensitivity' | 'photographer-competency' | 'family-approval';
  targetAudience: 'concerned-mother' | 'modern-couple' | 'extended-family' | 'decision-makers';
  supportMessage: string;
  reassurance: string;
  culturalValidation: string;
}

// Story Continuity Bridges
export const storyBridges: StoryBridge[] = [
  {
    id: 'hero-to-portfolio',
    fromSection: 'hero',
    toSection: 'portfolio',
    emotionalState: 'inspiration',
    title: 'Now See Your Story Come to Life',
    message: 'You\'ve chosen your celebration type - now witness how we transform these sacred moments into timeless memories that honor your family\'s heritage.',
    culturalContext: 'Pakistani wedding traditions deserve photographers who understand their deep significance',
    familyFocus: 'multi-generational'
  },
  {
    id: 'portfolio-to-services',
    fromSection: 'portfolio',
    toSection: 'services',
    emotionalState: 'consideration',
    title: 'Feeling Inspired? Here\'s How We Create These Sacred Moments',
    message: 'The images you\'ve seen represent real Pakistani families whose celebrations we\'ve had the honor to document. Now discover how we can create this same magic for your family\'s most precious moments.',
    culturalContext: 'Each package designed with Pakistani wedding traditions and family values in mind',
    familyFocus: 'parents'
  },
  {
    id: 'services-to-contact',
    fromSection: 'services',
    toSection: 'contact',
    emotionalState: 'excitement',
    title: 'Ready to Begin Your Family\'s Sacred Moment Journey?',
    message: 'You\'ve seen our work, understood our approach, and discovered how we honor Pakistani traditions. Now let\'s start planning how we\'ll preserve your family\'s most treasured celebrations.',
    culturalContext: 'Consultation process designed to respect family decision-making and cultural considerations',
    familyFocus: 'multi-generational'
  }
];

// Photographer Personality Content
export const photographerPersonality: PhotographerPersonality = {
  name: 'Alveena Asif',
  culturalBackground: 'Born and raised in the heart of Pakistani culture, with deep understanding of our traditions',
  approach: 'I believe every Pakistani family celebration tells a unique story that deserves to be preserved with cultural authenticity and artistic excellence',
  values: [
    'Cultural Respect & Understanding',
    'Family Honor & Dignity',
    'Traditional Values with Modern Artistry',
    'Multi-Generational Celebration',
    'Islamic Tradition Sensitivity'
  ],
  familyPhilosophy: 'Your wedding isn\'t just your day - it\'s your family\'s celebration, your parents\' dreams realized, and your grandparents\' blessings manifested. I photograph with this understanding.',
  culturalUnderstanding: 'From the significance of Mehndi patterns to the sacred nature of Nikah ceremonies, from Baraat processions to Walima receptions - I understand what each moment means to your family.',
  personalTouch: 'Having documented over 200 Pakistani family celebrations, I know how to capture not just the events, but the emotions, traditions, and connections that make them meaningful.',
  trustBuilders: [
    '8+ years serving Pakistani families in Gujranwala and Punjab',
    'Deep understanding of Islamic wedding traditions and requirements',
    'Fluent in Urdu and Punjabi for seamless family communication',
    'Respectful approach to family hierarchy and decision-making',
    'Portfolio of authentic Pakistani family celebrations'
  ]
};

// Emotional Touchpoints Throughout Journey
export const emotionalTouchpoints: EmotionalTouchpoint[] = [
  {
    id: 'hero-inspiration',
    section: 'hero',
    emotion: 'Wonder & Possibility',
    trigger: 'Seeing culturally authentic celebration imagery',
    outcome: 'Family begins to envision their own celebration documentation',
    culturalResonance: 'Recognition of authentic Pakistani wedding traditions'
  },
  {
    id: 'journey-connection',
    section: 'personalized-message',
    emotion: 'Understanding & Validation',
    trigger: 'Reading culturally resonant journey messaging',
    outcome: 'Family feels understood and culturally validated',
    culturalResonance: 'Deep connection with Pakistani family values and celebration significance'
  },
  {
    id: 'portfolio-inspiration',
    section: 'portfolio',
    emotion: 'Inspiration & Aspiration',
    trigger: 'Viewing authentic Pakistani family celebrations',
    outcome: 'Family imagines their own celebration captured with same beauty',
    culturalResonance: 'Seeing their traditions honored and beautifully documented'
  },
  {
    id: 'services-confidence',
    section: 'services',
    emotion: 'Confidence & Trust',
    trigger: 'Understanding culturally-aware service packages',
    outcome: 'Family gains confidence in photographer\'s cultural competency',
    culturalResonance: 'Services designed with Pakistani family needs and traditions in mind'
  },
  {
    id: 'contact-excitement',
    section: 'contact',
    emotion: 'Excitement & Anticipation',
    trigger: 'Feeling prepared and excited about consultation',
    outcome: 'Family eagerly anticipates working with Alveena',
    culturalResonance: 'Consultation process respects family decision-making and cultural considerations'
  }
];

// Family Decision Support Content
export const familyDecisionSupport: FamilyDecisionSupport[] = [
  {
    concernType: 'investment',
    targetAudience: 'concerned-mother',
    supportMessage: 'Your daughter\'s wedding photographs will become family heirlooms, treasured for generations. This investment preserves your family\'s most precious memories.',
    reassurance: 'Transparent pricing with no hidden costs, and satisfaction guarantee for complete peace of mind.',
    culturalValidation: 'Understanding that Pakistani mothers invest tremendous love and planning into their children\'s weddings'
  },
  {
    concernType: 'cultural-sensitivity',
    targetAudience: 'extended-family',
    supportMessage: 'Alveena understands the sacred nature of our traditions and photographs with the respect and cultural awareness your family deserves.',
    reassurance: 'Proven track record of honoring Islamic traditions, family values, and cultural celebrations with authenticity.',
    culturalValidation: 'Recognition that elders\' approval and cultural authenticity are essential for family harmony'
  },
  {
    concernType: 'photographer-competency',
    targetAudience: 'decision-makers',
    supportMessage: 'With 8+ years documenting Pakistani celebrations and deep cultural understanding, Alveena brings both artistic excellence and cultural competency.',
    reassurance: 'Portfolio of authentic Pakistani family celebrations and testimonials from satisfied families throughout Punjab.',
    culturalValidation: 'Understanding that choosing the right photographer is a significant family decision requiring careful consideration'
  },
  {
    concernType: 'family-approval',
    targetAudience: 'modern-couple',
    supportMessage: 'Alveena works respectfully with all family members, ensuring everyone feels comfortable and honored throughout the celebration documentation.',
    reassurance: 'Experience working with multi-generational families and understanding of Pakistani family dynamics and hierarchy.',
    culturalValidation: 'Recognition that couple\'s choice must also honor family values and gain elder approval'
  }
];

// Story Continuity Reinforcement Elements
export const storyContinuityElements = {
  sacredMomentsTheme: {
    heroIntroduction: 'Begin Your Story',
    portfolioConnection: 'Stories Come to Life',
    servicesProgression: 'Creating Your Sacred Moments',
    contactCompletion: 'Your Sacred Moment Journey Begins'
  },
  
  culturalNarrativeThread: {
    traditionRespect: 'Honoring the sacred traditions that make your celebration meaningful',
    familyLegacy: 'Preserving your family heritage for generations to come',
    culturalAuthenticity: 'Understanding the deep significance of every Pakistani wedding tradition',
    communityConnection: 'Celebrating with the cultural awareness your family deserves'
  },
  
  emotionalProgression: {
    discovery: 'Wonder at the possibility of beautifully documented celebrations',
    inspiration: 'Envisioning your own family\'s sacred moments captured with artistry',
    consideration: 'Understanding how cultural competency creates authentic documentation',
    confidence: 'Trusting in Alveena\'s ability to honor your family\'s traditions',
    excitement: 'Anticipating the creation of your family\'s treasured memories'
  }
};

// Integration Points for Photographer Personality
export const photographerIntegrationPoints = {
  hero: {
    subtitle: 'Cultural understanding woven into artistic excellence',
    personalTouch: 'Alveena Asif - Your family\'s story, told with cultural authenticity'
  },
  
  portfolio: {
    contextualHints: 'Through Alveena\'s culturally-aware lens',
    personalConnection: 'Each image reflects deep understanding of Pakistani celebration traditions'
  },
  
  services: {
    approachIntegration: 'Alveena\'s approach to honoring your family\'s sacred moments',
    culturalCompetency: 'Services designed with Pakistani family values and traditions in mind'
  },
  
  contact: {
    personalInvitation: 'A personal invitation from Alveena to begin your family\'s sacred moment journey',
    culturalConsultation: 'Consultation process designed to respect family decision-making and cultural considerations'
  }
};

export default {
  storyBridges,
  photographerPersonality,
  emotionalTouchpoints,
  familyDecisionSupport,
  storyContinuityElements,
  photographerIntegrationPoints
};

