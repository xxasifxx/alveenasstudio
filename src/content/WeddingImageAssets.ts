/**
 * Authentic Wedding Photography Assets
 * Real photos from Alveena Asif's portfolio
 * Replaces all placeholder Unsplash images
 */

export const weddingImages = {
  venue: {
    chandeliers: '/lovable-uploads/wedding-venue-chandeliers.jpg',
    stage: '/lovable-uploads/wedding-venue-chandeliers.jpg',
    hall: '/lovable-uploads/wedding-venue-chandeliers.jpg'
  },
  couple: {
    portrait: '/lovable-uploads/wedding-couple-portrait.jpg',
    sparklers: '/lovable-uploads/couple-sparklers-entry.jpg',
    romantic: '/lovable-uploads/wedding-couple-portrait.jpg'
  },
  bride: {
    closeup: '/lovable-uploads/bride-mehndi-closeup.jpg',
    mehndi: '/lovable-uploads/bride-mehndi-closeup.jpg',
    details: '/lovable-uploads/bride-mehndi-closeup.jpg'
  },
  ceremony: {
    baraat: '/lovable-uploads/baraat-family-entrance.jpg',
    entrance: '/lovable-uploads/baraat-family-entrance.jpg',
    procession: '/lovable-uploads/baraat-family-entrance.jpg'
  },
  family: {
    group: '/lovable-uploads/family-group-portrait.jpg',
    intimate: '/lovable-uploads/family-intimate-moment.jpg',
    multigenerational: '/lovable-uploads/family-group-portrait.jpg',
    celebration: '/lovable-uploads/family-intimate-moment.jpg'
  }
};

// Hero bubble images mapping
export const heroBubbleImages = {
  nikah: weddingImages.venue.chandeliers,
  mehndi: weddingImages.bride.mehndi,
  couple: weddingImages.couple.portrait,
  baraat: weddingImages.ceremony.baraat,
  sparklers: weddingImages.couple.sparklers,
  family: weddingImages.family.group,
  multigenerational: weddingImages.family.intimate,
  venue: weddingImages.venue.chandeliers
};

// Film reel portfolio images
export const filmReelImages = {
  weddings: [
    weddingImages.venue.chandeliers,
    weddingImages.couple.portrait,
    weddingImages.bride.mehndi,
    weddingImages.ceremony.baraat,
    weddingImages.couple.sparklers,
    weddingImages.family.group,
    weddingImages.family.intimate
  ],
  portraits: [
    weddingImages.couple.portrait,
    weddingImages.bride.closeup,
    weddingImages.family.group,
    weddingImages.family.intimate
  ],
  events: [
    weddingImages.ceremony.baraat,
    weddingImages.couple.sparklers,
    weddingImages.family.celebration,
    weddingImages.venue.hall
  ],
  lifestyle: [
    weddingImages.family.intimate,
    weddingImages.family.multigenerational,
    weddingImages.couple.romantic,
    weddingImages.family.group
  ]
};

// Package builder images
export const packageImages = {
  bronze: weddingImages.family.group,
  silver: weddingImages.couple.portrait,
  gold: weddingImages.couple.sparklers,
  platinum: weddingImages.venue.chandeliers
};

// Community testimonials images
export const testimonialImages = {
  elder: weddingImages.family.multigenerational,
  professional: weddingImages.couple.portrait,
  budgetConscious: weddingImages.family.intimate,
  premium: weddingImages.venue.chandeliers,
  loyalty: weddingImages.family.group,
  community: weddingImages.ceremony.baraat
};
