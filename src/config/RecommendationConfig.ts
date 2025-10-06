export interface TierRecommendation {
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  investment: string;
  needsGuidance: boolean;
  features?: string[];
}

export interface ServiceRecommendations {
  [tier: string]: TierRecommendation;
}

export const WEDDING_RECOMMENDATIONS: ServiceRecommendations = {
  bronze: {
    title: "Bronze Dignity",
    subtitle: "Essential Coverage with Honor",
    description: "Core ceremony moments captured beautifully. Perfect for intimate celebrations focused on what truly matters.",
    cta: "Book Bronze Package",
    investment: "Starting at PKR 75,000",
    needsGuidance: false,
    features: [
      "4-6 hours of coverage",
      "Single photographer",
      "Ceremony + portraits",
      "300+ edited images",
      "Online gallery delivery"
    ]
  },
  silver: {
    title: "Silver Excellence",
    subtitle: "Complete Day Coverage",
    description: "Full-day storytelling with multi-angle coverage. Captures the complete journey from preparation to celebration.",
    cta: "Book Silver Package",
    investment: "Starting at PKR 150,000",
    needsGuidance: false,
    features: [
      "8-10 hours of coverage",
      "Two photographers",
      "Preparation through reception",
      "600+ edited images",
      "Online gallery + USB delivery"
    ]
  },
  gold: {
    title: "Gold Heritage",
    subtitle: "Premium Multi-Event Documentation",
    description: "Comprehensive coverage across multiple events. Preserves your family's legacy with artistic excellence.",
    cta: "Book Gold Package",
    investment: "Starting at PKR 250,000",
    needsGuidance: false,
    features: [
      "Multiple events (Mehndi, Nikah, Walima)",
      "Full team coverage",
      "1000+ edited images",
      "Cinematic highlights video",
      "Premium album + USB delivery"
    ]
  },
  platinum: {
    title: "Platinum Legacy",
    subtitle: "Complete Family Archive",
    description: "The ultimate documentation experience. Every moment, every detail, every emotion preserved for generations.",
    cta: "Book Platinum Package",
    investment: "Starting at PKR 400,000+",
    needsGuidance: true,
    features: [
      "All events with unlimited coverage",
      "Full creative team + videography",
      "2000+ edited images",
      "Feature-length documentary",
      "Custom album suite + archival delivery"
    ]
  }
};

export const ATELIER_RECOMMENDATIONS: ServiceRecommendations = {
  bronze: {
    title: "Individual Portrait Session",
    subtitle: "Studio Excellence",
    description: "Professional studio portraits with timeless elegance. Perfect for professional headshots or personal branding.",
    cta: "Book Atelier Session",
    investment: "PKR 25,000",
    needsGuidance: false,
    features: [
      "1-hour studio session",
      "Individual or couple",
      "Multiple outfit changes",
      "20+ edited images",
      "Professional retouching"
    ]
  },
  gold: {
    title: "Family Portrait Experience",
    subtitle: "Multi-Generational Studio Session",
    description: "Capture your family's bond in a curated studio experience. Extended families and multiple groupings.",
    cta: "Book Family Session",
    investment: "PKR 75,000",
    needsGuidance: false,
    features: [
      "2-3 hour studio session",
      "Extended family groupings",
      "Multiple backdrop options",
      "100+ edited images",
      "Premium album + prints"
    ]
  },
  platinum: {
    title: "Legacy Family Archive",
    subtitle: "Complete Multi-Generational Documentation",
    description: "A comprehensive family portrait experience documenting every branch, every generation, every bond.",
    cta: "Book Legacy Session",
    investment: "PKR 150,000+",
    needsGuidance: true,
    features: [
      "Full-day studio session",
      "Multi-generational groupings",
      "Individual + family portraits",
      "300+ edited images",
      "Custom album suite + wall art"
    ]
  }
};

export const ADVENTURE_RECOMMENDATIONS: ServiceRecommendations = {
  custom: {
    title: "Adventure Photography",
    subtitle: "Custom Travel Documentation",
    description: "Bespoke adventure photography tailored to your unique destination and vision. Every journey is different.",
    cta: "Discuss Custom Package",
    investment: "Custom Pricing",
    needsGuidance: true,
    features: [
      "Destination-specific planning",
      "Travel + accommodation included",
      "Multi-day coverage options",
      "Adventure + portrait hybrid",
      "Custom deliverables"
    ]
  }
};

export const FAMILY_RECOMMENDATIONS: ServiceRecommendations = {
  bronze: {
    title: "Family Portrait Session",
    subtitle: "Essential Family Coverage",
    description: "Classic family portraits at your preferred location. Simple, elegant, timeless.",
    cta: "Book Family Session",
    investment: "PKR 35,000",
    needsGuidance: false,
    features: [
      "1-2 hour session",
      "Location of choice",
      "Immediate family",
      "50+ edited images",
      "Online gallery delivery"
    ]
  },
  silver: {
    title: "Extended Family Session",
    subtitle: "Multi-Generational Coverage",
    description: "Comprehensive family documentation including extended relatives and multiple groupings.",
    cta: "Book Extended Session",
    investment: "PKR 75,000",
    needsGuidance: false,
    features: [
      "2-3 hour session",
      "Extended family groupings",
      "Multiple locations optional",
      "150+ edited images",
      "Prints + online gallery"
    ]
  },
  gold: {
    title: "Family Legacy Session",
    subtitle: "Complete Family Archive",
    description: "Full-day family documentation with lifestyle and formal portraits. A treasured family heirloom.",
    cta: "Book Legacy Session",
    investment: "PKR 150,000",
    needsGuidance: false,
    features: [
      "Full-day coverage",
      "Lifestyle + formal portraits",
      "All family branches",
      "300+ edited images",
      "Premium album + wall art"
    ]
  },
  platinum: {
    title: "Multi-Event Family Archive",
    subtitle: "Comprehensive Family Documentation",
    description: "Document multiple family gatherings throughout the year. A complete family story.",
    cta: "Book Annual Package",
    investment: "PKR 250,000+",
    needsGuidance: true,
    features: [
      "Multiple sessions per year",
      "All family events",
      "Unlimited locations",
      "1000+ edited images",
      "Custom album suite + archival"
    ]
  }
};

export const CULTURAL_RECOMMENDATIONS: ServiceRecommendations = WEDDING_RECOMMENDATIONS;

export const RECOMMENDATION_MAP: Record<string, ServiceRecommendations> = {
  wedding: WEDDING_RECOMMENDATIONS,
  atelier: ATELIER_RECOMMENDATIONS,
  adventure: ADVENTURE_RECOMMENDATIONS,
  family: FAMILY_RECOMMENDATIONS,
  cultural: CULTURAL_RECOMMENDATIONS
};

/**
 * Validates and retrieves a tier recommendation for a service.
 * Throws error if invalid tier/service combination (NO SILENT FALLBACKS).
 */
export function getValidatedRecommendation(
  serviceType: string,
  tier: string
): TierRecommendation {
  const serviceRecs = RECOMMENDATION_MAP[serviceType];
  
  if (!serviceRecs) {
    throw new Error(
      `Invalid service type: "${serviceType}". Valid types: ${Object.keys(RECOMMENDATION_MAP).join(', ')}`
    );
  }
  
  const recommendation = serviceRecs[tier];
  
  if (!recommendation) {
    const validTiers = Object.keys(serviceRecs).join(', ');
    throw new Error(
      `Invalid tier "${tier}" for service "${serviceType}". Valid tiers for ${serviceType}: ${validTiers}`
    );
  }
  
  return recommendation;
}

/**
 * Gets all valid tiers for a service type.
 */
export function getValidTiersForService(serviceType: string): string[] {
  const serviceRecs = RECOMMENDATION_MAP[serviceType];
  if (!serviceRecs) {
    console.error(`Unknown service type: ${serviceType}`);
    return ['bronze', 'gold', 'platinum'];
  }
  return Object.keys(serviceRecs);
}

/**
 * Checks if a tier is valid for a service type.
 */
export function isValidTierForService(serviceType: string, tier: string): boolean {
  const validTiers = getValidTiersForService(serviceType);
  return validTiers.includes(tier);
}
