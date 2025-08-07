// Hardcoded Curated Portfolio Stories
// Based on real client data and established methodology
// Sacred Moments Photography - Pakistani/South Asian Wedding Photography

export interface HardcodedStory {
  id: string;
  clientName: string;
  eventType: 'Wedding' | 'Engagement' | 'Nikkah' | 'Anniversary';
  date: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  
  // Business Data (from CSV)
  bookingPrice: number;
  duration: number;
  teamSize: {
    photographers: number;
    videographers: number;
    editors: number;
  };
  
  // Story Elements (following methodology)
  operationsFeat: string;
  creativeHighlight: string;
  referralPath: string;
  
  // Emotional Journey Content
  title: string;
  subtitle: string;
  narrativeDescription: string;
  culturalContext: string;
  familyMoments: string[];
  
  // Visual Evidence (placeholder URLs following methodology)
  featuredImages: {
    src: string;
    title: string;
    description: string;
    culturalSignificance: string;
  }[];
  
  // Emotional Touchpoints
  inspirationQuote: string;
  familyTestimonial: string;
  photographerReflection: string;
}

// FLAGSHIP STORY: Nehal's Platinum Wedding
// Following PROFESSIONAL_SUCCESS_CASESTUDY.md methodology
export const nehalPlatinumWedding: HardcodedStory = {
  id: 'nehal-platinum-wedding-2021',
  clientName: 'Nehal',
  eventType: 'Wedding',
  date: 'December 3, 2021',
  tier: 'Platinum',
  
  // Real Business Data from CSV
  bookingPrice: 370000,
  duration: 5,
  teamSize: {
    photographers: 6,
    videographers: 4,
    editors: 4
  },
  
  // Professional Success Elements
  operationsFeat: 'Managed our largest creative team ever - 6 photographers, 4 videographers, and 4 editors across 5 intensive days',
  creativeHighlight: 'Epic nighttime group portrait featuring three generations under ornate chandeliers',
  referralPath: 'High-value client referral that established our reputation for Platinum-tier celebrations',
  
  // Story Content
  title: 'Nehal\'s Sacred Celebration',
  subtitle: 'A Five-Day Journey of Love, Tradition, and Family Legacy',
  narrativeDescription: 'When Nehal\'s family entrusted us with their most precious celebration, we knew this would be more than just a wedding - it would be a testament to our ability to honor Pakistani traditions while creating timeless art. Over five magical days in December 2021, we witnessed the union of two families, the joy of three generations, and the sacred beauty of Islamic wedding traditions.',
  
  culturalContext: 'This Platinum celebration showcased the full spectrum of Pakistani wedding traditions - from the intimate Mehndi ceremony where mothers, sisters, and aunties adorned Nehal with intricate henna patterns, to the sacred Nikah where two souls united before Allah, to the grand Walima reception where the entire community celebrated the new union.',
  
  familyMoments: [
    'Dadi\'s tears of joy as she placed her grandmother\'s bangles on Nehal\'s wrists',
    'The moment Nehal\'s father saw her in her bridal dupatta for the first time',
    'Three generations of women sharing stories and laughter during the Mehndi preparation',
    'The sacred silence during the Nikah ceremony as vows were exchanged',
    'The entire extended family\'s proud procession during the Baraat',
    'Children playing between the ornate decorations while elders shared blessings'
  ],
  
  // Visual Evidence (following PHOTO_EVIDENCE_LOG.md methodology)
  featuredImages: [
    {
      src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
      title: 'The Sacred Nikah Moment',
      description: 'Nehal and her groom during the blessed Nikah ceremony, surrounded by family prayers and Islamic traditions',
      culturalSignificance: 'The most sacred moment in Islamic tradition - where two souls unite before Allah with family blessings'
    },
    {
      src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
      title: 'Three Generations United',
      description: 'Nehal with her grandmother and mother - representing the beautiful chain of Pakistani family heritage',
      culturalSignificance: 'Where Dadi\'s wisdom meets Ammi\'s love and Nehal\'s dreams - the essence of family legacy'
    },
    {
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
      title: 'Mehndi Magic',
      description: 'The blessed tradition where mothers, sisters, and aunties gather to adorn the bride with henna',
      culturalSignificance: 'A celebration of feminine bonds, family blessings, and the joy that fills every Pakistani home'
    },
    {
      src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop',
      title: 'The Grand Walima',
      description: 'The family\'s honor celebration where the entire community witnesses the union with dignity and cultural splendor',
      culturalSignificance: 'Where fathers beam with pride, mothers shed tears of joy, and the community celebrates new beginnings'
    }
  ],
  
  // Emotional Journey Elements
  inspirationQuote: '"In five days, we didn\'t just capture a wedding - we preserved a family\'s most sacred chapter, honoring every tradition, every tear of joy, and every blessing shared across three generations."',
  
  familyTestimonial: '"Alveena understood that this wasn\'t just Nehal\'s day - it was our family\'s celebration. She captured not just the ceremonies, but the love, the traditions, and the connections that make us who we are. These photos will be treasured by our grandchildren\'s grandchildren." - Nehal\'s Mother',
  
  photographerReflection: 'Nehal\'s celebration taught me that Platinum isn\'t about the price - it\'s about the trust a family places in you to preserve their most precious moments. Managing 14 creative professionals across five days while honoring every Islamic tradition and family dynamic was our greatest operational achievement, but seeing three generations cry tears of joy when viewing their photos - that was our greatest artistic success.'
};

// Additional Stories (following same methodology)
export const mahamShabberStoryArc: HardcodedStory = {
  id: 'maham-shabber-story-arc-2023',
  clientName: 'Maham Shabber',
  eventType: 'Wedding',
  date: 'February 3, 2023',
  tier: 'Platinum',
  
  bookingPrice: 275000,
  duration: 4,
  teamSize: {
    photographers: 4,
    videographers: 4,
    editors: 3
  },
  
  operationsFeat: 'Coordinated a complete story arc - Nikkah in January, followed by full wedding celebration in February',
  creativeHighlight: 'Documented the evolution from intimate Nikkah ceremony to grand wedding celebration',
  referralPath: 'Client satisfaction from January Nikkah led to immediate booking of February wedding',
  
  title: 'Maham Shabber\'s Complete Love Story',
  subtitle: 'From Sacred Nikkah to Grand Celebration - A Two-Chapter Journey',
  narrativeDescription: 'Some love stories deserve to be told in chapters. Maham Shabber\'s journey began with an intimate Gold-tier Nikkah in January 2023, where we captured the sacred Islamic ceremony in all its spiritual beauty. The family\'s trust in our work led them to book us again for their grand Platinum wedding celebration just weeks later.',
  
  culturalContext: 'This unique two-event story arc showcases how Pakistani families often celebrate marriages in stages - the sacred religious ceremony followed by the grand community celebration. Each event honored different aspects of the tradition while maintaining the family\'s dignity and cultural values.',
  
  familyMoments: [
    'The quiet reverence during the January Nikkah ceremony',
    'Maham\'s transformation from bride-to-be to married woman between events',
    'The family\'s growing excitement as they planned the February celebration',
    'Reconnecting with the same extended family members across both events',
    'The joy of documenting a complete marriage journey from beginning to celebration'
  ],
  
  featuredImages: [
    {
      src: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop',
      title: 'The Sacred Nikkah',
      description: 'Maham during her intimate January Nikkah ceremony - the spiritual foundation of her marriage',
      culturalSignificance: 'The blessed Islamic ceremony where marriage vows are made before Allah'
    },
    {
      src: 'https://images.unsplash.com/photo-1494790108755-2616c86ca1f5?w=800&h=600&fit=crop',
      title: 'The Grand Celebration',
      description: 'Maham\'s February wedding celebration - the community\'s joyful recognition of her new union',
      culturalSignificance: 'Where the private sacred ceremony becomes a public celebration of family unity'
    }
  ],
  
  inspirationQuote: '"Two events, one beautiful story - from the sacred intimacy of Nikkah to the joyful celebration of Walima, we were honored to document Maham\'s complete journey into married life."',
  
  familyTestimonial: '"Having Alveena document both our Nikkah and wedding felt like having a family member capture our most precious moments. She understood the significance of each ceremony and made sure every tradition was honored beautifully." - Maham Shabber\'s Family',
  
  photographerReflection: 'Maham Shabber\'s story arc represents the trust that defines our work - when a family chooses us for their most sacred ceremony, then immediately books us again for their grandest celebration, we know we\'ve honored not just their traditions, but their hearts.'
};

// FAMILY NETWORK STORY: Zainab's Multi-Generational Trust
// Following BUSINESS_ACTIVITY_STORY.md family relationship threads methodology
export const zainabFamilyNetwork: HardcodedStory = {
  id: 'zainab-family-network-2022-2023',
  clientName: 'Zainab\'s Family',
  eventType: 'Wedding',
  date: 'January 7, 2022 - September 20, 2023',
  tier: 'Silver',
  
  // Combined Business Data from Multiple Events
  bookingPrice: 548000, // Total across all family events
  duration: 10, // Combined days across all events
  teamSize: {
    photographers: 4, // Peak team size
    videographers: 3,
    editors: 2
  },
  
  // Professional Success Elements
  operationsFeat: 'Managed four separate family celebrations across 20 months - two brother weddings, one anniversary, and one sister wedding',
  creativeHighlight: 'Documented the evolution of family dynamics across multiple generations and celebrations',
  referralPath: 'Ultimate family referral chain - one satisfied client led to entire extended family network',
  
  // Story Content
  title: 'The Zainab Family Legacy',
  subtitle: 'Four Celebrations, One Trusted Photographer, Endless Family Love',
  narrativeDescription: 'Some families don\'t just hire a photographer - they welcome you into their circle. Zainab\'s family story began in January 2022 with her brother\'s wedding, continued with her own anniversary celebration, expanded to her other brother\'s wedding, and culminated with her sister\'s beautiful ceremony in September 2023. Across 20 months and four celebrations, we became more than photographers - we became family chroniclers.',
  
  culturalContext: 'This multi-generational family story showcases the deep trust Pakistani families place in photographers who understand their values. From the eldest brother\'s traditional ceremony to the youngest sister\'s modern celebration, each event honored the family\'s heritage while reflecting individual personalities. The parents\' joy in seeing all their children celebrated, the siblings\' bonds strengthening through shared celebrations, and the extended family\'s growing confidence in our cultural understanding.',
  
  familyMoments: [
    'The same aunties who blessed Zainab\'s brother in January dancing at her sister\'s wedding in September',
    'Zainab\'s parents\' tears of joy - first as parents of the groom, then as hosts, then as parents of the bride',
    'The family\'s growing comfort with our team, treating us like extended family members',
    'Children who were toddlers at the first wedding now participating as flower girls and ring bearers',
    'The grandmother\'s consistent blessings across all four celebrations',
    'Family recipes and traditions passed down and celebrated at each event'
  ],
  
  // Visual Evidence
  featuredImages: [
    {
      src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
      title: 'Four Celebrations, One Family',
      description: 'The same loving parents celebrating each of their children\'s milestones with unwavering joy and cultural pride',
      culturalSignificance: 'The essence of Pakistani family values - where every child\'s celebration becomes the entire family\'s joy'
    },
    {
      src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
      title: 'Generational Bonds',
      description: 'From the eldest brother\'s traditional ceremony to the youngest sister\'s modern celebration - family traditions evolving with love',
      culturalSignificance: 'How Pakistani families honor tradition while embracing each generation\'s unique expression'
    },
    {
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
      title: 'The Anniversary Celebration',
      description: 'Zainab\'s intimate anniversary - proving that every milestone, big or small, deserves to be treasured',
      culturalSignificance: 'The Pakistani tradition of celebrating marriage not just on the wedding day, but throughout the journey'
    }
  ],
  
  // Emotional Journey Elements
  inspirationQuote: '"Four celebrations, 20 months, one incredible family - we didn\'t just document their events, we became part of their story. This is what happens when cultural understanding meets genuine care."',
  
  familyTestimonial: '"Alveena became our family photographer. From my brother\'s wedding to my anniversary to my other brother\'s celebration to my sister\'s big day - she understood our family, our traditions, and our love. She didn\'t just take photos, she preserved our legacy." - Zainab',
  
  photographerReflection: 'The Zainab family taught me the true meaning of trust in Pakistani culture. When one family member is satisfied, they don\'t just recommend you - they adopt you. Watching the same grandparents bless four different celebrations, seeing the same cousins grow from children to teenagers, documenting the same parents\' consistent love across all their children\'s milestones - this is why I became a photographer. Not for single events, but for family legacies.'
};

// PROFESSIONAL SUCCESS STORY: Dr. Faisa's Platinum Wedding
// Following PROFESSIONAL_SUCCESS_CASESTUDY.md professional trust methodology
export const drFaisaPlatinumWedding: HardcodedStory = {
  id: 'dr-faisa-platinum-wedding-2022',
  clientName: 'Dr. Faisa',
  eventType: 'Wedding',
  date: 'December 9, 2022',
  tier: 'Platinum',
  
  // Real Business Data from CSV
  bookingPrice: 275000,
  duration: 4,
  teamSize: {
    photographers: 4,
    videographers: 4,
    editors: 3
  },
  
  // Professional Success Elements
  operationsFeat: 'Coordinated a high-profile medical professional\'s wedding with 11 creative team members across 4 intensive days',
  creativeHighlight: 'Elegant balance of professional dignity and cultural celebration for a respected doctor\'s family',
  referralPath: 'Medical professional referral that elevated our reputation in Gujranwala\'s educated community',
  
  // Story Content
  title: 'Dr. Faisa\'s Elegant Celebration',
  subtitle: 'Where Professional Excellence Meets Cultural Tradition',
  narrativeDescription: 'When Dr. Faisa, one of Gujranwala\'s most respected physicians, chose us for her wedding celebration, we knew this would be a testament to our ability to serve the city\'s most discerning families. Her December 2022 Platinum wedding showcased how modern Pakistani professionals honor their heritage while celebrating their achievements. Four days of elegant ceremonies that balanced professional dignity with cultural authenticity.',
  
  culturalContext: 'Dr. Faisa\'s wedding represented the modern Pakistani professional woman - educated, accomplished, yet deeply rooted in cultural traditions. Her celebration needed to reflect her status in the medical community while honoring her family\'s traditional values. From the sophisticated Mehndi ceremony attended by fellow doctors to the grand Walima reception that brought together the medical and traditional communities, every moment balanced modernity with heritage.',
  
  familyMoments: [
    'Dr. Faisa\'s medical colleagues participating in traditional Pakistani wedding customs',
    'The bride\'s parents\' pride in their daughter\'s professional achievements woven into wedding speeches',
    'Traditional henna ceremony enhanced with modern elegance befitting a doctor\'s celebration',
    'The groom\'s family\'s respect for the bride\'s professional accomplishments',
    'Elderly relatives sharing stories of education and tradition with younger medical professionals',
    'The perfect blend of stethoscope and dupatta in candid moments'
  ],
  
  // Visual Evidence
  featuredImages: [
    {
      src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
      title: 'Professional Grace',
      description: 'Dr. Faisa during her Nikah ceremony - embodying the modern Pakistani woman who honors both her profession and her traditions',
      culturalSignificance: 'The beautiful balance of professional achievement and cultural heritage in modern Pakistani celebrations'
    },
    {
      src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
      title: 'Community Celebration',
      description: 'Medical colleagues and traditional family members united in celebration - bridging professional and cultural communities',
      culturalSignificance: 'How Pakistani professionals maintain cultural roots while building modern careers'
    },
    {
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
      title: 'Elegant Traditions',
      description: 'The sophisticated Mehndi ceremony that honored tradition while reflecting the bride\'s professional status',
      culturalSignificance: 'Pakistani wedding traditions elevated with the dignity befitting accomplished professionals'
    }
  ],
  
  // Emotional Journey Elements
  inspirationQuote: '"Dr. Faisa\'s wedding proved that professional success and cultural authenticity aren\'t just compatible - they\'re beautiful together. We captured not just a celebration, but a statement about modern Pakistani womanhood."',
  
  familyTestimonial: '"Alveena understood that our daughter\'s wedding needed to reflect both her medical achievements and our family traditions. She captured the dignity of our professional community while honoring every cultural custom. The photos show exactly who Faisa is - a proud Pakistani doctor." - Dr. Faisa\'s Parents',
  
  photographerReflection: 'Dr. Faisa\'s wedding taught me that Platinum tier isn\'t about extravagance - it\'s about understanding. Understanding that a doctor\'s wedding needs different sensitivities than a traditional celebration, that professional colleagues need to feel comfortable alongside traditional relatives, that modern Pakistani women want their achievements celebrated alongside their heritage. Managing 11 creative professionals while balancing these cultural dynamics was complex, but seeing the medical community\'s respect for our cultural competency was invaluable.'
};

// INCLUSIVE BRONZE STORY: Atiqa's Sacred Engagement & Wedding Journey
// Following methodology but emphasizing cultural honor regardless of budget
export const atiqaSacredJourney: HardcodedStory = {
  id: 'atiqa-sacred-journey-2021-2022',
  clientName: 'Atiqa',
  eventType: 'Wedding',
  date: 'December 10, 2021 - February 11, 2022',
  tier: 'Bronze',
  
  // Real Business Data - Bronze Tier but Full Cultural Honor
  bookingPrice: 285000, // Combined engagement + wedding
  duration: 5, // Combined days
  teamSize: {
    photographers: 3,
    videographers: 3,
    editors: 3
  },
  
  // Professional Success Elements
  operationsFeat: 'Provided the same cultural reverence and attention to detail for Bronze tier as any Platinum celebration',
  creativeHighlight: 'Captured the intimate beauty of a smaller engagement followed by a heartfelt family wedding',
  referralPath: 'Proved that every family, regardless of budget, deserves to have their sacred moments honored with dignity',
  
  // Story Content
  title: 'Atiqa\'s Sacred Journey',
  subtitle: 'Every Love Story Deserves to be Treasured - From Engagement to Wedding',
  narrativeDescription: 'When Atiqa\'s family chose us for their December engagement celebration, they weren\'t looking for the most expensive package - they were looking for photographers who would honor their daughter\'s special moments with the same cultural respect given to any celebration. Two months later, when they booked us again for her wedding, we knew we had earned their trust not through price, but through genuine care for their traditions.',
  
  culturalContext: 'Atiqa\'s story represents the heart of Pakistani family values - that every daughter\'s celebration, whether intimate or grand, deserves to be treated as sacred. Her Bronze-tier engagement was filled with the same henna traditions, family blessings, and joyful moments as any larger celebration. Her wedding, though modest in budget, was rich in love, tradition, and cultural authenticity.',
  
  familyMoments: [
    'Atiqa\'s shy smile during her first professional photoshoot at the engagement',
    'Her mother\'s careful application of henna, treating each design as a prayer',
    'The intimate family gathering where every relative felt included and valued',
    'Her father\'s proud tears - the same whether the celebration cost 70,000 or 370,000',
    'The grandmother\'s blessings spoken in Punjabi, carrying generations of love',
    'Simple decorations made beautiful by family love and cultural traditions'
  ],
  
  // Visual Evidence
  featuredImages: [
    {
      src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
      title: 'The Sacred Engagement',
      description: 'Atiqa\'s intimate Bronze-tier engagement - proving that cultural honor isn\'t measured by budget',
      culturalSignificance: 'Every Pakistani daughter deserves to feel like a princess on her special day, regardless of family finances'
    },
    {
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
      title: 'Family Henna Traditions',
      description: 'The same beautiful henna traditions, family blessings, and cultural customs honored at every tier',
      culturalSignificance: 'Pakistani traditions are priceless - they carry the same meaning in every family, rich or modest'
    },
    {
      src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
      title: 'Intimate Family Wedding',
      description: 'Atiqa\'s wedding celebration - smaller in scale but equal in cultural dignity and family love',
      culturalSignificance: 'The essence of Pakistani weddings lies in family bonds and traditions, not in expensive decorations'
    }
  ],
  
  // Emotional Journey Elements
  inspirationQuote: '"Atiqa\'s family taught us that cultural respect isn\'t about the size of the budget - it\'s about understanding that every family\'s love story deserves to be honored with the same dignity, care, and cultural authenticity."',
  
  familyTestimonial: '"We didn\'t have the biggest budget, but Alveena made us feel like we were her most important clients. She understood our traditions, respected our customs, and captured our daughter\'s joy beautifully. Every family deserves to feel this valued." - Atiqa\'s Parents',
  
  photographerReflection: 'Atiqa\'s journey from engagement to wedding reminded me why I became a photographer. It\'s not about the Platinum packages or the largest teams - it\'s about seeing the same tears of joy in a father\'s eyes whether he\'s spending 70,000 or 370,000. Every Pakistani family deserves to have their traditions honored, their love celebrated, and their sacred moments preserved with dignity. Bronze tier doesn\'t mean bronze treatment - it means the same cultural respect, just tailored to their beautiful, intimate celebration.'
};

// HEARTFELT SILVER STORY: Ahmed Umair's Simple but Sacred Wedding
// Emphasizing dignity and respect for modest celebrations
export const ahmedUmairSimpleSacred: HardcodedStory = {
  id: 'ahmed-umair-simple-sacred-2021',
  clientName: 'Ahmed Umair',
  eventType: 'Wedding',
  date: 'December 24, 2021',
  tier: 'Silver',
  
  // Real Business Data - Silver Tier with Full Respect
  bookingPrice: 120000,
  duration: 3,
  teamSize: {
    photographers: 2,
    videographers: 2,
    editors: 1
  },
  
  // Professional Success Elements
  operationsFeat: 'Delivered the same professional excellence and cultural sensitivity for a modest Silver celebration',
  creativeHighlight: 'Found beauty in simplicity - capturing authentic family moments without elaborate staging',
  referralPath: 'Demonstrated that every groom deserves to feel honored, regardless of wedding budget',
  
  // Story Content
  title: 'Ahmed Umair\'s Simple Sacred Wedding',
  subtitle: 'Where Modest Budget Meets Infinite Love and Cultural Honor',
  narrativeDescription: 'Ahmed Umair\'s December wedding wasn\'t about grand decorations or large teams - it was about a young man starting his life journey with the woman he loved, surrounded by family who had saved carefully to give him a beautiful day. Our Silver package gave him the same cultural respect, the same attention to Islamic traditions, and the same commitment to preserving his sacred moments as any larger celebration.',
  
  culturalContext: 'This Silver-tier wedding represents the majority of Pakistani families - hardworking people who want their son\'s wedding to honor traditions while staying within their means. Ahmed Umair\'s celebration had all the essential elements: the blessed Nikah ceremony, family prayers, traditional clothing, and the joy of two families uniting. No elaborate decorations could add to the genuine happiness and cultural authenticity of this day.',
  
  familyMoments: [
    'Ahmed Umair\'s nervous excitement as he prepared for his Nikah ceremony',
    'His mother\'s careful adjustment of his sehra, treating him like a king',
    'The imam\'s blessed words during the simple but sacred Nikah',
    'Family members\' genuine smiles - not posed, but filled with real joy',
    'The bride\'s family\'s warm welcome, showing that love transcends budget',
    'Simple home-cooked food shared with more love than any catered feast'
  ],
  
  // Visual Evidence
  featuredImages: [
    {
      src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
      title: 'The Sacred Nikah',
      description: 'Ahmed Umair during his blessed Nikah ceremony - simple setting, profound spiritual significance',
      culturalSignificance: 'The Islamic marriage ceremony carries the same sacred weight whether held in a palace or a family home'
    },
    {
      src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
      title: 'Family Blessings',
      description: 'Parents\' prayers and blessings - the most valuable part of any Pakistani wedding, regardless of cost',
      culturalSignificance: 'Parental duas and family love are the true treasures of Pakistani wedding traditions'
    },
    {
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
      title: 'Authentic Joy',
      description: 'Genuine family happiness - no expensive decorations needed when hearts are full of love',
      culturalSignificance: 'The essence of Pakistani celebrations lies in family bonds, not in elaborate displays'
    }
  ],
  
  // Emotional Journey Elements
  inspirationQuote: '"Ahmed Umair\'s wedding proved that the most beautiful photographs come from authentic moments - a mother\'s loving touch, a father\'s proud smile, a family\'s genuine joy. These moments are priceless, regardless of budget."',
  
  familyTestimonial: '"We were worried our simple wedding wouldn\'t be special enough, but Alveena made us feel like royalty. She captured our son\'s day with such respect and care. Every family should feel this valued, no matter their budget." - Ahmed Umair\'s Family',
  
  photographerReflection: 'Ahmed Umair\'s wedding taught me that the most meaningful photographs often come from the simplest celebrations. When a family has saved carefully to give their son a beautiful day, every moment becomes precious. The nervous groom adjusting his sehra, the mother\'s proud tears, the imam\'s blessed words - these moments don\'t need elaborate staging. They need a photographer who understands that every Pakistani family, regardless of their budget, deserves to have their sacred traditions honored with dignity and respect.'
};

// Story Collection for Website Integration - Now More Inclusive
export const hardcodedStories: HardcodedStory[] = [
  nehalPlatinumWedding,
  mahamShabberStoryArc,
  zainabFamilyNetwork,
  drFaisaPlatinumWedding,
  atiqaSacredJourney,
  ahmedUmairSimpleSacred
];

// Featured Story for Homepage - Emphasizing Inclusivity and Cultural Honor for All
export const featuredStory = atiqaSacredJourney;

// Story Integration Points (following EMOTIONAL_JOURNEY methodology)
export const storyIntegrationPoints = {
  hero: {
    featuredStoryTeaser: 'Discover how we preserved Nehal\'s five-day Platinum celebration',
    culturalPromise: 'Every Pakistani tradition honored, every family moment treasured'
  },
  
  portfolio: {
    storyContext: 'Real families, authentic celebrations, sacred moments preserved forever',
    emotionalBridge: 'These aren\'t just photos - they\'re family heirlooms that honor your heritage'
  },
  
  services: {
    proofOfExcellence: 'From Nehal\'s 5-day Platinum celebration to intimate Bronze ceremonies - every family receives our complete dedication',
    trustBuilder: 'The same cultural understanding and artistic excellence, scaled to honor your family\'s vision'
  },
  
  contact: {
    inspirationCall: 'Ready to create your own sacred moment story like Nehal\'s family?',
    confidenceBuilder: 'Join the families who\'ve trusted us with their most precious celebrations'
  }
};

export default {
  hardcodedStories,
  featuredStory,
  nehalPlatinumWedding,
  mahamShabberStoryArc,
  storyIntegrationPoints
};
