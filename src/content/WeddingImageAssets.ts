/**
 * Authentic Wedding Photography Assets
 * Real photos from Alveena Asif's portfolio
 * Replaces all placeholder Unsplash images
 */

export const weddingImages = {
  venue: {
    chandeliers: '/lovable-uploads/wedding-venue-chandeliers.jpg',
    stage: '/lovable-uploads/wedding-venue-chandeliers.jpg',
    hall: '/lovable-uploads/wedding-venue-chandeliers.jpg',
    chandelier_backdrop: '/lovable-uploads/couple-chandeliers-backdrop.jpg'
  },
  couple: {
    portrait: '/lovable-uploads/wedding-couple-portrait.jpg',
    sparklers: '/lovable-uploads/couple-sparklers-entry.jpg',
    romantic: '/lovable-uploads/wedding-couple-portrait.jpg',
    red_door: '/lovable-uploads/couple-portrait-red-door.jpg',
    chandeliers: '/lovable-uploads/couple-chandeliers-backdrop.jpg',
    formal: '/lovable-uploads/couple-formal-portrait.jpg',
    casual: '/lovable-uploads/couple-casual-attire.jpg',
    outdoor_portrait: '/lovable-uploads/couple-outdoor-portrait.jpg',
    romantic_moment: '/lovable-uploads/couple-romantic-moment.jpg'
  },
  bride: {
    closeup: '/lovable-uploads/bride-mehndi-closeup.jpg',
    mehndi: '/lovable-uploads/bride-mehndi-closeup.jpg',
    details: '/lovable-uploads/bride-mehndi-closeup.jpg',
    white_outfit: '/lovable-uploads/bride-white-outfit-red-door.jpg',
    red_bridal: '/lovable-uploads/bride-red-bridal-closeup.jpg',
    mehndi_hands: '/lovable-uploads/mehndi-bride-hands.jpg',
    mehndi_detail: '/lovable-uploads/mehndi-hand-detail.jpg',
    traditional_jewelry: '/lovable-uploads/bride-traditional-jewelry.jpg',
    elegant_pose: '/lovable-uploads/bride-elegant-pose.jpg'
  },
  groom: {
    sherwani: '/lovable-uploads/groom-sherwani-turban.jpg',
    turban: '/lovable-uploads/groom-sherwani-turban.jpg',
    traditional: '/lovable-uploads/groom-sherwani-turban.jpg'
  },
  ceremony: {
    baraat: '/lovable-uploads/baraat-family-entrance.jpg',
    entrance: '/lovable-uploads/baraat-family-entrance.jpg',
    procession: '/lovable-uploads/baraat-family-entrance.jpg',
    nikah: '/lovable-uploads/nikah-ceremony-prayer.jpg',
    prayer: '/lovable-uploads/nikah-ceremony-prayer.jpg',
    celebration_dance: '/lovable-uploads/wedding-celebration-dance.jpg',
    celebration_joy: '/lovable-uploads/wedding-celebration-joy.jpg',
    festive_moment: '/lovable-uploads/wedding-festive-moment.jpg'
  },
  family: {
    group: '/lovable-uploads/family-group-portrait.jpg',
    intimate: '/lovable-uploads/family-intimate-moment.jpg',
    multigenerational: '/lovable-uploads/family-group-portrait.jpg',
    celebration: '/lovable-uploads/family-intimate-moment.jpg',
    venue_group: '/lovable-uploads/family-group-venue.jpg',
    three_generations: '/lovable-uploads/three-generations-women.jpg'
  }
};

// Hero bubble images mapping - contextually matched to WhatsApp messages
export const heroBubbleImages = {
  nikah: weddingImages.ceremony.nikah, // Nikah ceremony context
  mehndi: weddingImages.bride.mehndi_hands, // Mehndi details context
  couple: weddingImages.couple.outdoor_portrait, // Couple portraits context
  baraat: weddingImages.ceremony.baraat, // Baraat entrance context
  sparklers: weddingImages.ceremony.celebration_dance, // Wedding celebrations context
  family: weddingImages.family.intimate, // Family moments context
  multigenerational: weddingImages.family.three_generations, // Multigenerational stories context
  venue: weddingImages.venue.chandeliers, // Venue elegance context
  bride: weddingImages.bride.red_bridal,
  groom: weddingImages.groom.sherwani
};

// Film reel portfolio images - Expanded collection
export const filmReelImages = {
  weddings: [
    weddingImages.venue.chandeliers,
    weddingImages.couple.portrait,
    weddingImages.bride.mehndi,
    weddingImages.ceremony.baraat,
    weddingImages.couple.sparklers,
    weddingImages.family.group,
    weddingImages.family.intimate,
    weddingImages.couple.chandeliers,
    weddingImages.ceremony.nikah,
    weddingImages.couple.formal,
    weddingImages.bride.red_bridal,
    weddingImages.groom.sherwani,
    weddingImages.couple.red_door,
    weddingImages.family.venue_group
  ],
  portraits: [
    weddingImages.couple.portrait,
    weddingImages.bride.closeup,
    weddingImages.family.group,
    weddingImages.family.intimate,
    weddingImages.couple.casual,
    weddingImages.couple.formal,
    weddingImages.bride.white_outfit,
    weddingImages.bride.red_bridal,
    weddingImages.groom.sherwani,
    weddingImages.couple.red_door
  ],
  events: [
    weddingImages.ceremony.baraat,
    weddingImages.couple.sparklers,
    weddingImages.family.celebration,
    weddingImages.venue.hall,
    weddingImages.ceremony.nikah,
    weddingImages.venue.chandelier_backdrop,
    weddingImages.family.venue_group
  ],
  lifestyle: [
    weddingImages.family.intimate,
    weddingImages.family.multigenerational,
    weddingImages.couple.romantic,
    weddingImages.family.group,
    weddingImages.family.three_generations,
    weddingImages.couple.casual,
    weddingImages.family.venue_group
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
