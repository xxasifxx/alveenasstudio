// TypeScript interfaces for Hardcoded Stories System
// Sacred Moments Photography - Pakistani/South Asian Wedding Photography

export interface TeamSize {
  photographers: number;
  videographers: number;
  editors: number;
}

export interface FeaturedImage {
  src: string;
  title: string;
  description: string;
  culturalSignificance: string;
}

export interface HardcodedStory {
  id: string;
  clientName: string;
  eventType: 'Wedding' | 'Engagement' | 'Nikkah' | 'Anniversary';
  date: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  
  // Business Data (from CSV methodology)
  bookingPrice: number;
  duration: number;
  teamSize: TeamSize;
  
  // Professional Success Elements (from PROFESSIONAL_SUCCESS_CASESTUDY.md)
  operationsFeat: string;
  creativeHighlight: string;
  referralPath: string;
  
  // Emotional Journey Content (from EMOTIONAL_JOURNEY methodology)
  title: string;
  subtitle: string;
  narrativeDescription: string;
  culturalContext: string;
  familyMoments: string[];
  
  // Visual Evidence (from PHOTO_EVIDENCE_LOG.md methodology)
  featuredImages: FeaturedImage[];
  
  // Emotional Touchpoints
  inspirationQuote: string;
  familyTestimonial: string;
  photographerReflection: string;
}

export interface StoryIntegrationPoints {
  hero: {
    featuredStoryTeaser: string;
    culturalPromise: string;
  };
  portfolio: {
    storyContext: string;
    emotionalBridge: string;
  };
  services: {
    proofOfExcellence: string;
    trustBuilder: string;
  };
  contact: {
    inspirationCall: string;
    confidenceBuilder: string;
  };
}

export interface StoryDisplayProps {
  story: HardcodedStory;
  variant?: 'full' | 'summary' | 'teaser';
  showBusinessData?: boolean;
  showTestimonial?: boolean;
  culturalFocus?: boolean;
}

export interface StoryGalleryProps {
  images: FeaturedImage[];
  title: string;
  culturalContext?: string;
  onImageClick?: (image: FeaturedImage) => void;
}

// Story filtering and selection types
export type StoryTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
export type StoryEventType = 'Wedding' | 'Engagement' | 'Nikkah' | 'Anniversary';

export interface StoryFilter {
  tier?: StoryTier;
  eventType?: StoryEventType;
  year?: number;
  featured?: boolean;
}

export interface StoryMetrics {
  totalBookingValue: number;
  averageDuration: number;
  totalTeamMembers: number;
  culturalCelebrations: number;
}

export default {
  HardcodedStory,
  StoryIntegrationPoints,
  StoryDisplayProps,
  StoryGalleryProps,
  StoryFilter,
  StoryMetrics
};

