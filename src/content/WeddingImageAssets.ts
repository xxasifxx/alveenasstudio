/**
 * Authentic Wedding Photography Assets
 * Real photos from Alveena Asif's portfolio
 * Replaces all placeholder Unsplash images
 */

export const weddingImages = {
  venue: {
    chandeliers: '/generated/meraas-film-house-walima-hall.jpg',
    stage: '/generated/meraas-film-house-walima-hall.jpg',
    hall: '/generated/meraas-film-house-walima-hall.jpg',
    chandelier_backdrop: '/generated/meraas-film-house-couple-stage.jpg'
  },
  couple: {
    portrait: '/generated/bandar-light-couple-outdoor.jpg',
    sparklers: '/generated/saraab-pictures-baraat-entry.jpg',
    romantic: '/generated/bandar-light-couple-outdoor.jpg',
    red_door: '/generated/darbar-films-bride-portrait.jpg',
    chandeliers: '/generated/meraas-film-house-couple-stage.jpg',
    formal: '/generated/chinar-light-bride-portrait.jpg',
    casual: '/generated/kohsar-frames-couple-outdoor.jpg',
    outdoor_portrait: '/generated/chinar-light-couple-outdoor.jpg',
    romantic_moment: '/generated/bandar-light-couple-night.jpg'
  },
  bride: {
    closeup: '/generated/alveena-mehndi-hands.jpg',
    mehndi: '/generated/alveena-mehndi-hands.jpg',
    details: '/generated/alveena-mehndi-hands.jpg',
    white_outfit: '/generated/darbar-films-haveli-courtyard.jpg',
    red_bridal: '/generated/mahtaab-studio-bride-portrait.jpg',
    mehndi_hands: '/generated/alveena-mehndi-hands.jpg',
    mehndi_detail: '/generated/silwat-studio-mehndi-hands.jpg',
    traditional_jewelry: '/generated/mahtaab-studio-jewellery-detail.jpg',
    elegant_pose: '/generated/alveena-bride-portrait.jpg'
  },
  groom: {
    sherwani: '/generated/meraas-film-house-groom-portrait.jpg',
    turban: '/generated/meraas-film-house-groom-portrait.jpg',
    traditional: '/generated/meraas-film-house-groom-portrait.jpg'
  },
  ceremony: {
    baraat: '/generated/anjuman-cinema-baraat-entry.jpg',
    entrance: '/generated/anjuman-cinema-baraat-entry.jpg',
    procession: '/generated/anjuman-cinema-baraat-entry.jpg',
    nikah: '/generated/alveena-nikah-prayer.jpg',
    prayer: '/generated/alveena-nikah-prayer.jpg',
    celebration_dance: '/generated/nishan-weddings-kids-run.jpg',
    celebration_joy: '/generated/roshni-frames-mehndi-floor.jpg',
    festive_moment: '/generated/nishan-weddings-mehndi-floor.jpg'
  },
  family: {
    group: '/generated/qamar-studio-family-group.jpg',
    intimate: '/generated/alveena-family-group.jpg',
    multigenerational: '/generated/qamar-studio-family-group.jpg',
    celebration: '/generated/alveena-family-group.jpg',
    venue_group: '/generated/sarhad-studio-family-group.jpg',
    three_generations: '/generated/alveena-three-generations.jpg'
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
