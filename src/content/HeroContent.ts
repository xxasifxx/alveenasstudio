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
  subtitle: "Honoring your sacred traditions with genuine understanding and deep respect for Pakistani family values - trusted by Gujranwala families for over 8 years",
  ctaText: "Share Your Family's Vision",
  bubbles: [
    {
      id: 'wedding1',
      position: { x: '15%', y: '20%' },
      image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&h=400&fit=crop',
      title: 'Sacred Nikah Ceremonies',
      description: 'The most blessed moment in Islamic tradition - where two souls unite before Allah. We understand the spiritual significance, prayer time considerations, and family honor that makes this ceremony sacred to your hearts and community',
      category: 'weddings'
    },
    {
      id: 'wedding2',
      position: { x: '85%', y: '15%' },
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=400&fit=crop',
      title: 'Mehndi Celebrations',
      description: 'The blessed tradition where mothers, sisters, and aunties gather to adorn the bride with henna - a celebration of feminine bonds, family blessings, and the joy that fills every Pakistani home before a wedding',
      category: 'weddings'
    },
    {
      id: 'portrait1',
      position: { x: '75%', y: '30%' },
      image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=400&h=400&fit=crop',
      title: 'Personal Stories',
      description: 'Your individual chapter in the family story, beautifully preserved',
      category: 'portraits'
    },
    {
      id: 'portrait2',
      position: { x: '25%', y: '35%' },
      image: 'https://images.unsplash.com/photo-1494790108755-2616c86ca1f5?w=400&h=400&fit=crop',
      title: 'Natural Beauty',
      description: 'Authentic moments that tell the story of who you truly are',
      category: 'portraits'
    },
    {
      id: 'events1',
      position: { x: '20%', y: '70%' },
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&h=400&fit=crop',
      title: 'Baraat & Walima',
      description: 'The groom\'s proud procession and the family\'s honor celebration - where fathers beam with pride, mothers shed tears of joy, and the entire community witnesses the union of two families with dignity and cultural splendor',
      category: 'events'
    },
    {
      id: 'events2',
      position: { x: '80%', y: '65%' },
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=400&fit=crop',
      title: 'Professional Moments',
      description: 'Business milestones that mark important chapters in your journey',
      category: 'events'
    },
    {
      id: 'lifestyle1',
      position: { x: '70%', y: '75%' },
      image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=400&fit=crop',
      title: 'Authentic Moments',
      description: 'The everyday chapters that make your family story complete',
      category: 'lifestyle'
    },
    {
      id: 'lifestyle2',
      position: { x: '45%', y: '80%' },
      image: 'https://images.unsplash.com/photo-1521575107034-e0fa0b594529?w=400&h=400&fit=crop',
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
