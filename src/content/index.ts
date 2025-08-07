// Central content exports
export * from './HeroContent';
export * from './ContactContent';
export * from './LeadCaptureContent';
export * from './PortfolioContent';
export * from './ServicesContent';
export * from './StoryContent';
export * from './HardcodedStories';

// Content type definitions
export interface ContentModule {
  id: string;
  name: string;
  description: string;
  staticContent: any;
  dynamicContent: any;
  placeholderContent: any;
}

// Content registry for progressive loading
export const contentModules: ContentModule[] = [
  {
    id: 'hero',
    name: 'Hero Section',
    description: 'Main hero section with bubbles and primary CTA',
    staticContent: () => import('./HeroContent').then(m => m.heroContent),
    dynamicContent: () => import('./HeroContent').then(m => m.heroContent),
    placeholderContent: () => import('./HeroContent').then(m => m.heroPlaceholderContent)
  },
  {
    id: 'contact',
    name: 'Contact Section',
    description: 'Contact information and methods',
    staticContent: () => import('./ContactContent').then(m => m.contactContent),
    dynamicContent: () => import('./ContactContent').then(m => m.contactContent),
    placeholderContent: () => import('./ContactContent').then(m => m.contactPlaceholderContent)
  },
  {
    id: 'leadCapture',
    name: 'Lead Capture Form',
    description: 'Smart lead capture form with personalization',
    staticContent: () => import('./LeadCaptureContent').then(m => m.leadCaptureContent),
    dynamicContent: () => import('./LeadCaptureContent').then(m => m.streamlinedLeadCaptureContent),
    placeholderContent: () => import('./LeadCaptureContent').then(m => m.leadCaptureContent)
  },
  {
    id: 'portfolio',
    name: 'Portfolio Gallery',
    description: 'Photography portfolio with categories',
    staticContent: () => import('./PortfolioContent').then(m => m.portfolioContent),
    dynamicContent: () => import('./PortfolioContent').then(m => m.portfolioContent),
    placeholderContent: () => import('./PortfolioContent').then(m => m.portfolioPlaceholderContent)
  },
  {
    id: 'services',
    name: 'Services & Packages',
    description: 'Photography service packages and pricing',
    staticContent: () => import('./ServicesContent').then(m => m.servicesContent),
    dynamicContent: () => import('./ServicesContent').then(m => m.servicesContent),
    placeholderContent: () => import('./ServicesContent').then(m => m.servicesPlaceholderContent)
  }
];

// Content loading utilities
export const getContentModule = (id: string): ContentModule | undefined => {
  return contentModules.find(module => module.id === id);
};

export const getAllContentModules = (): ContentModule[] => {
  return contentModules;
};
