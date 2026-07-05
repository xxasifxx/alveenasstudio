import { Heart, Star, Users, Camera, LucideIcon } from 'lucide-react';

export interface EventType {
  value: string;
  label: string;
  icon: LucideIcon;
}

export interface PersonalizedContent {
  greeting: string;
  serviceRecommendations: string[];
  localInsights: string;
  culturalSpecializations: string[];
}

export interface LeadCaptureContent {
  eventTypes: EventType[];
  budgetRanges: string[];
  formLabels: {
    name: string;
    email: string;
    phone: string;
    eventDate: string;
    eventType: string;
    budget: string;
    notes: string;
    submit: string;
  };
  placeholders: {
    name: string;
    email: string;
    phone: string;
    notes: string;
    budget: string;
  };
  responseMessage: string;
  culturalSpecializationsTitle: string;
  locationServiceText: string;
}

export const leadCaptureContent: LeadCaptureContent = {
  eventTypes: [
    { value: 'wedding', label: 'Pakistani Wedding Celebration (Nikah, Mehndi, Walima)', icon: Heart },
    { value: 'engagement', label: 'Engagement & Family Union Ceremony', icon: Star },
    { value: 'family', label: 'Multi-Generational Family Heritage Portraits', icon: Users },
    { value: 'religious', label: 'Islamic Celebrations & Community Events', icon: Star },
    { value: 'cultural', label: 'Pakistani Cultural Celebrations', icon: Heart },
    { value: 'commercial', label: 'Professional Photography Services', icon: Camera }
  ],
  budgetRanges: [
    'PKR 40,000 - 90,000',
    'PKR 90,000 - 180,000',
    'PKR 180,000 - 300,000',
    'PKR 300,000+',
    'Investment upon consultation'
  ],
  formLabels: {
    name: 'Family Contact Person *',
    email: 'Email *',
    phone: 'Phone Number (WhatsApp preferred) *',
    eventDate: 'When is your sacred celebration?',
    eventType: 'What celebration can we honor for your family? *',
    budget: 'Family Investment Range',
    notes: 'Share your family\'s traditions and vision with us',
    submit: 'Begin Family Consultation'
  },
  placeholders: {
    name: 'Name of family member we should contact',
    email: 'your.email@example.com',
    phone: '+92 327 532 4081 (WhatsApp preferred)',
    notes: 'Tell us about your celebration, Islamic traditions important to your family, elder preferences, cultural customs we should honor...',
    budget: 'Select your family investment range'
  },
  responseMessage: "We'll respectfully connect with your family within 24 hours to discuss how we can honor your sacred celebrations with the cultural sensitivity they deserve",
  culturalSpecializationsTitle: "Our Cultural Specializations",
  locationServiceText: "Serving {location} and surrounding areas"
};

// Personalized content templates
export const personalizedContentTemplates = {
  greetings: {
    gujranwala: "Assalam-o-Alaikum! Welcome to your family's sacred celebration planning, from your trusted local Gujranwala photographers who understand Pakistani traditions!",
    lahore: "Assalam-o-Alaikum, respected Lahore families! Let's discuss how we can honor your family's precious celebrations.",
    sialkot: "Assalam-o-Alaikum, honored Sialkot families! Ready to plan your family's sacred moments?",
    gujrat: "Assalam-o-Alaikum, esteemed Gujrat families! Your family's celebration awaits our respectful service.",
    default: "Assalam-o-Alaikum! Welcome to the beginning of honoring your family's most sacred celebrations"
  },
  localInsights: {
    gujranwala: "We are proud to call Gujranwala home and have been blessed to serve over 150 Pakistani families across our beloved region with genuine understanding of Islamic traditions and cultural values.",
    other: "We are honored to travel and serve Pakistani families with cultural respect. We've had the privilege of capturing sacred celebrations for wonderful families in {location} with deep understanding of our traditions.",
    default: "We serve Pakistani families across Gujranwala, Lahore, Sialkot, and surrounding Punjab cities, honoring Islamic traditions and cultural values in every celebration we document."
  },
  serviceRecommendations: {
    gujranwala: ['Sacred Nikah & Walima Collections', 'Multi-Generational Pakistani Family Heritage'],
    other: ['Pakistani Wedding Celebrations', 'Islamic Family Heritage Sessions'],
    default: ['Pakistani Wedding Sacred Moments', 'Multi-Generational Family Portraits']
  },
  culturalSpecializations: {
    southAsian: [
      'Islamic Nikah Ceremony Protocols',
      'Mehndi & Henna Celebration Traditions',
      'Baraat & Walima Cultural Photography',
      'Pakistani Traditional Attire Mastery',
      'Multi-Generational Family Respect',
      'Religious Sensitivity & Modesty Awareness'
    ],
    default: []
  }
};

// Streamlined form content (based on user feedback: name, phone, event type, notes)
export const streamlinedLeadCaptureContent: LeadCaptureContent = {
  ...leadCaptureContent,
  formLabels: {
    ...leadCaptureContent.formLabels,
    email: 'Email', // Remove required indicator
    budget: 'Budget Range (Optional)'
  }
};
