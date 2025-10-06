/**
 * Visual Assets for Consultation Flow
 * Maps consultation options to portfolio imagery
 */

import { weddingImages, filmReelImages } from './WeddingImageAssets';
import { ReelImageItem } from '@/components/FilmReel';

// Entry question visual showcases
export const sacredMomentVisuals = {
  wedding: {
    images: [
      weddingImages.ceremony.nikah,
      weddingImages.bride.mehndi_hands,
      weddingImages.ceremony.baraat,
      weddingImages.couple.sparklers,
      weddingImages.ceremony.celebration_dance,
      weddingImages.family.venue_group
    ],
    filmReelData: [
      { id: '1', src: weddingImages.ceremony.nikah, alt: 'Nikah ceremony', title: 'Sacred Nikah' },
      { id: '2', src: weddingImages.bride.mehndi_hands, alt: 'Mehndi details', title: 'Mehndi Artistry' },
      { id: '3', src: weddingImages.ceremony.baraat, alt: 'Baraat entrance', title: 'Joyful Baraat' },
      { id: '4', src: weddingImages.couple.sparklers, alt: 'Couple celebration', title: 'Grand Entry' },
      { id: '5', src: weddingImages.ceremony.celebration_dance, alt: 'Wedding celebration', title: 'Family Joy' },
      { id: '6', src: weddingImages.family.venue_group, alt: 'Family gathering', title: 'Together' }
    ] as ReelImageItem[]
  },
  atelier: {
    images: [
      weddingImages.bride.elegant_pose,
      weddingImages.bride.traditional_jewelry,
      weddingImages.bride.white_outfit,
      weddingImages.couple.formal,
      weddingImages.groom.sherwani
    ],
    filmReelData: [
      { id: '1', src: weddingImages.bride.elegant_pose, alt: 'Bridal elegance', title: 'Baroque Studio' },
      { id: '2', src: weddingImages.bride.traditional_jewelry, alt: 'Traditional jewelry', title: 'Heritage Details' },
      { id: '3', src: weddingImages.bride.white_outfit, alt: 'Studio portrait', title: 'Natural Light' },
      { id: '4', src: weddingImages.couple.formal, alt: 'Couple formal', title: 'Intimate Session' },
      { id: '5', src: weddingImages.groom.sherwani, alt: 'Groom portrait', title: 'Classic Portraits' }
    ] as ReelImageItem[]
  },
  family: {
    images: [
      weddingImages.family.three_generations,
      weddingImages.family.group,
      weddingImages.family.intimate,
      weddingImages.family.venue_group
    ],
    filmReelData: [
      { id: '1', src: weddingImages.family.three_generations, alt: 'Three generations', title: 'Legacy' },
      { id: '2', src: weddingImages.family.group, alt: 'Family group', title: 'United' },
      { id: '3', src: weddingImages.family.intimate, alt: 'Family moment', title: 'Intimate' },
      { id: '4', src: weddingImages.family.venue_group, alt: 'Family gathering', title: 'Together' }
    ] as ReelImageItem[]
  },
  cultural: {
    images: [
      weddingImages.ceremony.celebration_dance,
      weddingImages.ceremony.festive_moment,
      weddingImages.ceremony.celebration_joy,
      weddingImages.family.venue_group
    ],
    filmReelData: [
      { id: '1', src: weddingImages.ceremony.celebration_dance, alt: 'Cultural celebration', title: 'Joy' },
      { id: '2', src: weddingImages.ceremony.festive_moment, alt: 'Festive moment', title: 'Traditions' },
      { id: '3', src: weddingImages.ceremony.celebration_joy, alt: 'Celebration', title: 'Unity' },
      { id: '4', src: weddingImages.family.venue_group, alt: 'Family gathering', title: 'Gathering' }
    ] as ReelImageItem[]
  }
};

// Budget tier portfolio showcases
export const budgetTierVisuals = {
  bronze: {
    portfolioImages: [
      weddingImages.ceremony.nikah,
      weddingImages.bride.mehndi_hands,
      weddingImages.family.intimate,
      weddingImages.couple.red_door
    ],
    stripImages: [
      weddingImages.ceremony.nikah,
      weddingImages.bride.mehndi_hands,
      weddingImages.family.intimate,
      weddingImages.couple.red_door
    ],
    narratives: [
      "Essential ceremonies with professional dignity",
      "Your family's celebration honored beautifully",
      "Budget-conscious, never compromising respect",
      "Quality documentation that values your investment"
    ]
  },
  gold: {
    portfolioImages: [
      weddingImages.venue.chandeliers,
      weddingImages.ceremony.baraat,
      weddingImages.couple.chandeliers,
      weddingImages.bride.red_bridal,
      weddingImages.ceremony.celebration_dance,
      weddingImages.family.venue_group
    ],
    stripImages: [
      weddingImages.venue.chandeliers,
      weddingImages.ceremony.baraat,
      weddingImages.couple.chandeliers,
      weddingImages.bride.red_bridal
    ],
    narratives: [
      "Comprehensive multi-ceremony excellence",
      "Every tradition documented with artistry",
      "Professional albums preserving your story",
      "Complete coverage of your family's celebration"
    ]
  },
  premium: {
    portfolioImages: [
      weddingImages.couple.sparklers,
      weddingImages.bride.elegant_pose,
      weddingImages.venue.chandelier_backdrop,
      weddingImages.groom.sherwani,
      weddingImages.ceremony.nikah,
      weddingImages.family.three_generations,
      weddingImages.couple.chandeliers,
      weddingImages.ceremony.celebration_dance
    ],
    stripImages: [
      weddingImages.couple.sparklers,
      weddingImages.bride.elegant_pose,
      weddingImages.venue.chandelier_backdrop,
      weddingImages.groom.sherwani
    ],
    narratives: [
      "Legendary documentation for discerning families",
      "Atelier preparation through grand celebration",
      "Luxury albums becoming family heirlooms",
      "Complete journey worthy of your heritage"
    ]
  }
};

// Concern-specific showcases
export const concernVisuals = {
  timePressure: [
    weddingImages.ceremony.nikah,
    weddingImages.couple.sparklers,
    weddingImages.family.venue_group
  ],
  ladiesOnly: [
    weddingImages.bride.mehndi_hands,
    weddingImages.family.three_generations,
    weddingImages.ceremony.celebration_dance
  ],
  budgetDignity: [
    weddingImages.family.intimate,
    weddingImages.ceremony.nikah,
    weddingImages.couple.red_door
  ]
};

// Dignitas three pillars visual reveal
export const dignitasPillarVisuals = {
  atelier: {
    images: [
      weddingImages.bride.elegant_pose,
      weddingImages.bride.traditional_jewelry,
      weddingImages.couple.formal,
      weddingImages.bride.white_outfit
    ],
    filmReelData: [
      { id: '1', src: weddingImages.bride.elegant_pose, alt: 'Atelier session', title: 'Baroque Studio' },
      { id: '2', src: weddingImages.bride.traditional_jewelry, alt: 'Portrait detail', title: 'Intimate Light' },
      { id: '3', src: weddingImages.couple.formal, alt: 'Couple session', title: 'Private Session' },
      { id: '4', src: weddingImages.bride.white_outfit, alt: 'Bridal portrait', title: 'Preparation' }
    ] as ReelImageItem[]
  },
  encounters: {
    images: [
      weddingImages.couple.outdoor_portrait,
      weddingImages.couple.romantic_moment,
      weddingImages.couple.casual,
      weddingImages.couple.red_door
    ],
    filmReelData: [
      { id: '1', src: weddingImages.couple.outdoor_portrait, alt: 'Romantic setting', title: 'Love Story' },
      { id: '2', src: weddingImages.couple.romantic_moment, alt: 'Intimate moment', title: 'Connection' },
      { id: '3', src: weddingImages.couple.casual, alt: 'Casual moment', title: 'Natural Joy' },
      { id: '4', src: weddingImages.couple.red_door, alt: 'Elegant portrait', title: 'Timeless' }
    ] as ReelImageItem[]
  },
  vault: [
    weddingImages.family.three_generations,
    weddingImages.ceremony.nikah,
    weddingImages.couple.chandeliers
  ]
};

// Story integration images
export const storyVisuals = {
  atiqa: [
    weddingImages.family.intimate,
    weddingImages.ceremony.nikah,
    weddingImages.bride.mehndi_hands,
    weddingImages.family.group
  ],
  drFaisa: [
    weddingImages.family.three_generations,
    weddingImages.couple.formal,
    weddingImages.family.venue_group
  ],
  zainab: [
    weddingImages.family.venue_group,
    weddingImages.ceremony.celebration_dance,
    weddingImages.family.group
  ]
};

// Multi-service bundling visuals
export const bundlingVisuals = {
  weddingAtelier: {
    left: [
      weddingImages.bride.elegant_pose,
      weddingImages.bride.traditional_jewelry,
      weddingImages.couple.formal
    ],
    right: [
      weddingImages.ceremony.nikah,
      weddingImages.ceremony.baraat,
      weddingImages.couple.sparklers
    ]
  }
};
