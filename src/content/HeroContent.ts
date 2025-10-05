export interface BubbleData {
  id: string;
  position: { x: string; y: string };
  image: string;
  title: string;
  description: string;
  category: 'weddings' | 'portraits' | 'events' | 'lifestyle';
}

export interface HeroContent {
  mainTitle: string;
  subtitle: string;
  ctaText: string;
  bubbles: BubbleData[];
}

export const heroContent: HeroContent = {
  mainTitle: "Alveena Asif",
  subtitle: "From Sacred Moments to Heritage Systems – Founding member of Dignitas Professional Network, pioneering Pakistan's creative industry certification",
  ctaText: "Share Your Family's Vision",
  bubbles: [
    {
      id: 'wedding1',
      position: { x: '15%', y: '20%' },
      image: '/lovable-uploads/wedding-venue-chandeliers.jpg',
      title: 'Sacred Nikah Ceremonies',
      description: 'The most blessed moment in Islamic tradition - where two souls unite before Allah. We understand the spiritual significance, prayer time considerations, and family honor that makes this ceremony sacred to your hearts and community',
      category: 'weddings'
    },
    {
      id: 'wedding2',
      position: { x: '85%', y: '15%' },
      image: '/lovable-uploads/bride-mehndi-closeup.jpg',
      title: 'Mehndi Celebrations',
      description: 'The blessed tradition where mothers, sisters, and aunties gather to adorn the bride with henna - a celebration of feminine bonds, family blessings, and the joy that fills every Pakistani home before a wedding',
      category: 'weddings'
    },
    {
      id: 'portrait1',
      position: { x: '75%', y: '30%' },
      image: '/lovable-uploads/wedding-couple-portrait.jpg',
      title: 'Couple Portraits',
      description: 'Your love story beautifully captured with cultural authenticity and artistic excellence',
      category: 'portraits'
    },
    {
      id: 'portrait2',
      position: { x: '25%', y: '35%' },
      image: '/lovable-uploads/bride-mehndi-closeup.jpg',
      title: 'Bridal Beauty',
      description: 'Authentic moments that tell the story of your special day',
      category: 'portraits'
    },
    {
      id: 'events1',
      position: { x: '20%', y: '70%' },
      image: '/lovable-uploads/baraat-family-entrance.jpg',
      title: 'Baraat & Walima',
      description: 'The groom\'s proud procession and the family\'s honor celebration - where fathers beam with pride, mothers shed tears of joy, and the entire community witnesses the union of two families with dignity and cultural splendor',
      category: 'events'
    },
    {
      id: 'events2',
      position: { x: '80%', y: '65%' },
      image: '/lovable-uploads/couple-sparklers-entry.jpg',
      title: 'Grand Entrances',
      description: 'Spectacular moments of celebration captured with cinematic artistry',
      category: 'events'
    },
    {
      id: 'lifestyle1',
      position: { x: '70%', y: '75%' },
      image: '/lovable-uploads/family-group-portrait.jpg',
      title: 'Family Portraits',
      description: 'Multi-generational family bonds preserved for future generations',
      category: 'lifestyle'
    },
    {
      id: 'lifestyle2',
      position: { x: '45%', y: '80%' },
      image: '/lovable-uploads/family-intimate-moment.jpg',
      title: 'Three Generations United',
      description: 'Where Dadi\'s wisdom meets Ammi\'s love and your dreams - capturing the beautiful chain of Pakistani family heritage that flows from grandparents to parents to children, honoring the elders who guide our paths',
      category: 'lifestyle'
    }
  ]
};

// Static placeholder content for fast initial loading
export const heroPlaceholderContent: HeroContent = {
  mainTitle: "Alveena Asif",
  subtitle: "Loading your photography experience...",
  ctaText: "Begin Your Story",
  bubbles: [
    {
      id: 'placeholder1',
      position: { x: '15%', y: '20%' },
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjMzc0MTUxIi8+CjxwYXRoIGQ9Ik0yMCAyNUMyMi43NjE0IDI1IDI1IDIyLjc2MTQgMjUgMjBDMjUgMTcuMjM4NiAyMi43NjE0IDE1IDIwIDE1QzE3LjIzODYgMTUgMTUgMTcuMjM4NiAxNSAyMEMxNSAyMi43NjE0IDE3LjIzODYgMjUgMjAgMjVaIiBmaWxsPSIjNkI3Mjg0Ii8+CjwvcG',
      title: 'Loading...',
      description: 'Content loading...',
      category: 'weddings'
    },
    // Add more placeholder bubbles as needed
  ]
};
