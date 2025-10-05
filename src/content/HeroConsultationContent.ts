export interface ConsultationQuestion {
  id: string;
  question: string;
  subtitle?: string;
  options: ConsultationOption[];
  category: 'motivation' | 'timeline' | 'values';
}

export interface ConsultationOption {
  id: string;
  label: string;
  sublabel?: string;
  urgency: number; // 1-10 scale
  icon?: string;
  category: string;
  filterTags: string[];
}

export interface HeroConsultationContent {
  credentials: {
    badge: string;
    tagline: string;
    subtitle: string;
  };
  mainTitle: string;
  entryQuestion: ConsultationQuestion;
  secondaryPath: {
    label: string;
    action: 'portfolio' | 'whatsapp';
  };
}

// Consultation flow structure
export const heroConsultationContent: HeroConsultationContent = {
  credentials: {
    badge: "Founding Member, Dignitas Professional Network",
    tagline: "Courtier-Level Photography for Pakistan's Modern Royalty",
    subtitle: "Where cultural authenticity meets heritage documentation excellence"
  },
  
  mainTitle: "Alveena Asif",
  
  entryQuestion: {
    id: 'entry_motivation',
    question: "What brings you to us today?",
    subtitle: "Let us guide you to the perfect photography experience",
    category: 'motivation',
    options: [
      {
        id: 'wedding',
        label: "Wedding Photography",
        sublabel: "Sacred moments, family legacy",
        urgency: 9,
        category: 'weddings',
        filterTags: ['nikah', 'mehndi', 'baraat', 'walima', 'bridal']
      },
      {
        id: 'professional_family',
        label: "Professional Family Portraits",
        sublabel: "Multi-generational heritage",
        urgency: 7,
        category: 'portraits',
        filterTags: ['family', 'professional', 'formal', 'heritage']
      },
      {
        id: 'cultural_celebrations',
        label: "Cultural Celebrations",
        sublabel: "Traditions, events, gatherings",
        urgency: 6,
        category: 'events',
        filterTags: ['cultural', 'celebrations', 'events', 'traditions']
      },
      {
        id: 'heritage_documentation',
        label: "Heritage Documentation",
        sublabel: "Preserving family stories",
        urgency: 5,
        category: 'lifestyle',
        filterTags: ['heritage', 'documentary', 'storytelling', 'legacy']
      }
    ]
  },
  
  secondaryPath: {
    label: "Or view our portfolio first",
    action: 'portfolio'
  }
};

// Timeline refinement question
export const timelineQuestion: ConsultationQuestion = {
  id: 'refinement_timeline',
  question: "What's your timeline?",
  subtitle: "This helps us provide the right level of planning support",
  category: 'timeline',
  options: [
    {
      id: 'immediate',
      label: "Within 3 months",
      sublabel: "High priority booking",
      urgency: 9,
      category: 'urgent',
      filterTags: ['immediate', 'urgent', 'priority']
    },
    {
      id: 'moderate',
      label: "3-6 months",
      sublabel: "Advance planning",
      urgency: 6,
      category: 'moderate',
      filterTags: ['planning', 'moderate']
    },
    {
      id: 'flexible',
      label: "6+ months",
      sublabel: "Flexible scheduling",
      urgency: 3,
      category: 'flexible',
      filterTags: ['flexible', 'planning-ahead']
    }
  ]
};

// Values refinement question
export const valuesQuestion: ConsultationQuestion = {
  id: 'refinement_values',
  question: "What matters most to your family?",
  subtitle: "We tailor our approach to honor your priorities",
  category: 'values',
  options: [
    {
      id: 'cultural_authenticity',
      label: "Cultural Authenticity & Islamic Tradition",
      sublabel: "Honoring faith and heritage",
      urgency: 8,
      category: 'cultural',
      filterTags: ['islamic', 'cultural', 'tradition', 'authentic']
    },
    {
      id: 'family_presence',
      label: "Family Multi-Generational Presence",
      sublabel: "Capturing family bonds",
      urgency: 7,
      category: 'family',
      filterTags: ['family', 'generations', 'bonds', 'legacy']
    },
    {
      id: 'celebration_grandeur',
      label: "Venue & Celebration Grandeur",
      sublabel: "Capturing scale and beauty",
      urgency: 6,
      category: 'celebration',
      filterTags: ['venue', 'grandeur', 'celebration', 'scale']
    },
    {
      id: 'intimate_moments',
      label: "Intimate, Sacred Moments",
      sublabel: "Personal, meaningful connections",
      urgency: 8,
      category: 'intimate',
      filterTags: ['intimate', 'sacred', 'personal', 'meaningful']
    }
  ]
};
