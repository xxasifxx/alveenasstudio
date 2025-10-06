export interface VenueData {
  id: string;
  name: string;
  location: string;
  type: 'banquet' | 'hotel' | 'outdoor' | 'mosque' | 'home';
  weddingsShot: number;
  lightingChallenges: string[];
  bestPhotoLocations: string[];
  coordinationNotes: string;
  portfolioImages?: string[];
}

export const venueDatabase: VenueData[] = [
  // Gujranwala venues
  {
    id: 'grand-palace-gujranwala',
    name: 'Grand Palace Banquet Hall',
    location: 'Gujranwala',
    type: 'banquet',
    weddingsShot: 15,
    lightingChallenges: [
      'Low ceiling fluorescent lights create yellow cast',
      'Main hall has no natural light',
      'Stage area has harsh spotlights'
    ],
    bestPhotoLocations: [
      'Entrance foyer with chandelier backdrop',
      'Outdoor courtyard for sunset portraits',
      'VIP seating area for family groupings'
    ],
    coordinationNotes: 'Staff allows early access for setup. Request stage lighting adjustment 30min before Nikah.',
    portfolioImages: []
  },
  {
    id: 'pearl-continental-gujranwala',
    name: 'Pearl Continental Hotel',
    location: 'Gujranwala',
    type: 'hotel',
    weddingsShot: 8,
    lightingChallenges: [
      'Ballroom has mixed fluorescent and tungsten',
      'Outdoor lawn area has uneven lighting at night',
      'Elevator lobby has harsh overhead lights'
    ],
    bestPhotoLocations: [
      'Grand staircase for bridal entrance',
      'Lawn garden for natural light portraits',
      'Marble lobby for formal family photos'
    ],
    coordinationNotes: 'Venue coordinator is flexible. Book lawn for golden hour (6:30-7:30 PM).',
    portfolioImages: []
  },
  {
    id: 'jamia-masjid-gujranwala',
    name: 'Jamia Masjid Central',
    location: 'Gujranwala',
    type: 'mosque',
    weddingsShot: 22,
    lightingChallenges: [
      'Dim interior lighting during evening',
      'Gender-separated areas complicate coverage',
      'No artificial lighting allowed during prayers'
    ],
    bestPhotoLocations: [
      'Courtyard fountain for pre-Nikah portraits',
      'Entrance archway for arrival shots',
      'Ladies section balcony for overhead perspectives'
    ],
    coordinationNotes: 'Must coordinate with Imam for prayer times. No flash during Nikah ceremony. Ladies-only photographer access to female section.',
    portfolioImages: []
  },
  
  // Lahore venues
  {
    id: 'nishat-hotel-lahore',
    name: 'Nishat Hotel Emporium',
    location: 'Lahore',
    type: 'hotel',
    weddingsShot: 12,
    lightingChallenges: [
      'Rooftop venue has strong wind affecting lighting',
      'Indoor hall has green-tinted fluorescent',
      'Outdoor terrace too bright during day'
    ],
    bestPhotoLocations: [
      'Rooftop with city skyline at dusk',
      'Indoor chandelier hall for reception',
      'Garden area for Mehndi ceremonies'
    ],
    coordinationNotes: 'Rooftop closes at midnight. Book garden for afternoon Mehndi (3-6 PM optimal).',
    portfolioImages: []
  },
  {
    id: 'gardens-lahore',
    name: 'Shalimar Gardens',
    location: 'Lahore',
    type: 'outdoor',
    weddingsShot: 6,
    lightingChallenges: [
      'No artificial lighting after 8 PM',
      'Uneven natural light under trees',
      'Fountains create harsh reflections'
    ],
    bestPhotoLocations: [
      'Marble pavilion for bridal portraits',
      'Fountain terrace for couple shots',
      'Garden pathways for candid moments'
    ],
    coordinationNotes: 'Permit required. Best timing: 5-7 PM golden hour. Bring portable lighting for backup.',
    portfolioImages: []
  },
  
  // Islamabad venues
  {
    id: 'marriott-islamabad',
    name: 'Marriott Hotel Islamabad',
    location: 'Islamabad',
    type: 'hotel',
    weddingsShot: 10,
    lightingChallenges: [
      'Grand ballroom has very high ceilings (lighting far)',
      'Crystal chandeliers create complex light patterns',
      'Outdoor terrace faces west (harsh afternoon sun)'
    ],
    bestPhotoLocations: [
      'Grand staircase with red carpet',
      'Ballroom entrance with chandelier',
      'Terrace with Margalla Hills backdrop'
    ],
    coordinationNotes: 'Venue very professional. Allow 1-hour setup time. Terrace best after 6 PM.',
    portfolioImages: []
  },
  {
    id: 'faisal-mosque-islamabad',
    name: 'Faisal Mosque',
    location: 'Islamabad',
    type: 'mosque',
    weddingsShot: 18,
    lightingChallenges: [
      'Massive open interior (light diffusion challenge)',
      'Strict no-flash policy',
      'Gender separation during ceremonies'
    ],
    bestPhotoLocations: [
      'Main courtyard with architectural backdrop',
      'Entrance gates for arrival shots',
      'Prayer hall (with permission, no ceremony shots)'
    ],
    coordinationNotes: 'Pre-approval required from mosque administration. Female photographer mandatory for ladies section. Prayer times strictly observed.',
    portfolioImages: []
  },
  
  // Generic venue types for unlisted venues
  {
    id: 'generic-home',
    name: 'Home Celebration',
    location: 'Any location',
    type: 'home',
    weddingsShot: 45,
    lightingChallenges: [
      'Limited space for large gatherings',
      'Household lighting (not photography-optimized)',
      'Multiple small rooms vs. open space'
    ],
    bestPhotoLocations: [
      'Main living room for family portraits',
      'Courtyard/terrace if available',
      'Bridal preparation room for candid moments'
    ],
    coordinationNotes: 'Most intimate and authentic. Portable lighting essential. Coordinate with family for room access.',
    portfolioImages: []
  },
  {
    id: 'generic-banquet',
    name: 'Banquet Hall',
    location: 'Any location',
    type: 'banquet',
    weddingsShot: 78,
    lightingChallenges: [
      'Typically low ceilings with fluorescent',
      'Stage lighting often too harsh',
      'Crowded dance floor areas'
    ],
    bestPhotoLocations: [
      'Stage backdrop for formal portraits',
      'Entrance for guest arrival shots',
      'VIP tables for family groupings'
    ],
    coordinationNotes: 'Request stage lighting control 30min before key moments. Coordinate with DJ for announcement timing.',
    portfolioImages: []
  }
];

export const findVenue = (venueName: string): VenueData | undefined => {
  const searchTerm = venueName.toLowerCase();
  return venueDatabase.find(venue => 
    venue.name.toLowerCase().includes(searchTerm) ||
    searchTerm.includes(venue.name.toLowerCase())
  );
};

export const getVenuesByType = (type: VenueData['type']): VenueData[] => {
  return venueDatabase.filter(venue => venue.type === type);
};

export const getVenuesByLocation = (location: string): VenueData[] => {
  return venueDatabase.filter(venue => 
    venue.location.toLowerCase().includes(location.toLowerCase())
  );
};
