export interface TimelineStep {
  step: string;
  duration: string;
  description: string;
  image: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  category?: 'cultural-celebrations' | 'commercial' | 'family-portraits' | 'product';
  tier: 'budget' | 'luxury' | 'premium';
  price: string;
  priceRange?: string;
  description: string;
  features: string[];
  poeticPhrase: string;
  timelineSteps: TimelineStep[];
  culturalSpecialty?: string[];
}

export interface ServicesContent {
  sectionTitle: string;
  sectionSubtitle: string;
  packages: ServicePackage[];
  ctaText: string;
  timelineTitle: string;
  featuresTitle: string;
  packageSelectionText: string;
}

export const servicesContent: ServicesContent = {
  sectionTitle: "Sacred Celebration Packages - Honoring Your Family's Most Precious Moments",
  sectionSubtitle: "Trusted by Pakistani families across Gujranwala for over 8 years. We understand the deep significance of Islamic traditions, respect family hierarchies, and capture your celebrations with the cultural sensitivity your family deserves",
  packages: [
    {
      id: 'essential',
      name: 'Essential Celebrations',
      category: 'cultural-celebrations',
      tier: 'budget',
      price: 'PKR 75,000',
      description: 'Perfect for families seeking respectful, culturally-aware photography that understands Islamic traditions and Pakistani family values. Ideal for intimate Nikah ceremonies where religious significance and family honor are paramount',
      features: ['4-hour coverage with prayer time awareness', 'Islamic ceremony understanding & modesty respect', '150 edited photos celebrating family bonds', 'Secure online gallery for family sharing', 'USB delivery with family consultation'],
      culturalSpecialty: ['Nikah ceremony Islamic protocols', 'Family hierarchy respect & elder acknowledgment', 'Modest photography approach', 'Community-trusted service'],
      poeticPhrase: 'Where Islamic tradition meets family honor - every sacred moment preserved with genuine understanding and deep respect',
      timelineSteps: [
        { 
          step: 'Consultation', 
          duration: '1 week before', 
          description: 'Meeting to discuss your vision and preferences',
          image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop'
        },
        { 
          step: 'Event Day', 
          duration: '4 hours', 
          description: 'Professional coverage of your key moments',
          image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop'
        },
        { 
          step: 'Editing', 
          duration: '2-3 weeks', 
          description: 'Careful selection and enhancement of your photos',
          image: 'https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?w=800&h=600&fit=crop'
        },
        { 
          step: 'Delivery', 
          duration: '3 weeks', 
          description: 'USB and online gallery delivery',
          image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=600&fit=crop'
        }
      ]
    },
    {
      id: 'signature',
      name: 'Nikah & Celebration Collection',
      category: 'cultural-celebrations',
      tier: 'luxury',
      price: 'PKR 150,000',
      priceRange: 'PKR 120,000 - 180,000',
      description: 'Comprehensive coverage for families who want every Islamic tradition honored and every family member\'s joy captured. From the blessed Nikah ceremony to the joyous Walima celebration - we understand what each moment means to Pakistani families',
      features: ['8-hour coverage respecting prayer times', 'Multi-ceremony Islamic tradition expertise', '300 edited photos honoring family bonds', 'Premium heritage album for generations', 'Pre-wedding family consultation session', 'Backup photographer for peace of mind'],
      culturalSpecialty: ['Mehndi feminine celebration traditions', 'Nikah Islamic ceremony protocols', 'Baraat groom\'s honor procession', 'Walima family community celebration', 'Multi-generational family portraits'],
      poeticPhrase: 'From the sacred Nikah before Allah to the joyous Walima with community - every tradition honored, every family bond celebrated',
      timelineSteps: [
        { 
          step: 'Engagement Session', 
          duration: '2-4 weeks before', 
          description: 'Pre-wedding photo session to get comfortable',
          image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop'
        },
        { 
          step: 'Planning Meeting', 
          duration: '1 week before', 
          description: 'Detailed timeline and shot list discussion',
          image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop'
        },
        { 
          step: 'Wedding Day', 
          duration: '8 hours', 
          description: 'Full day coverage with backup photographer',
          image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop'
        },
        { 
          step: 'Album Design', 
          duration: '4-6 weeks', 
          description: 'Custom album layout and premium printing',
          image: 'https://images.unsplash.com/photo-1481026469463-66327c86e544?w=800&h=600&fit=crop'
        }
      ]
    },
    {
      id: 'platinum',
      name: 'Heritage Celebration Experience',
      category: 'cultural-celebrations',
      tier: 'premium',
      price: 'PKR 250,000',
      priceRange: 'PKR 200,000 - 300,000',
      description: 'The most comprehensive celebration of Pakistani family traditions - where every Islamic protocol is honored, every elder is respected, and every moment becomes a treasured family heirloom. Perfect for families who want their complete wedding journey documented with the highest cultural sensitivity',
      features: ['Multi-day coverage with Islamic consideration', 'Complete cultural ceremony mastery', '500+ edited photos celebrating heritage', 'Luxury heritage album for family legacy', 'Video highlights honoring traditions', 'Extensive family consultation with elders', 'Same-day preview for family approval'],
      culturalSpecialty: ['Complete Pakistani wedding journey documentation', 'Multi-generational family honor portraits', 'Traditional attire and cultural significance mastery', 'Islamic storytelling with community respect', 'Elder blessing and family hierarchy acknowledgment'],
      poeticPhrase: 'Where Dadi\'s blessings meet Ammi\'s dreams and your love story - three generations united in celebration, every tradition honored for eternity',
      timelineSteps: [
        { 
          step: 'Family Consultation', 
          duration: '6-8 weeks before', 
          description: 'Understanding your family traditions and cultural ceremony requirements',
          image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop'
        },
        { 
          step: 'Engagement Session', 
          duration: '4-6 weeks before', 
          description: 'Luxury engagement photo experience',
          image: 'https://images.unsplash.com/photo-1521575107034-e0fa0b594529?w=800&h=600&fit=crop'
        },
        { 
          step: 'Final Planning', 
          duration: '1 week before', 
          description: 'Detailed coordination with all vendors',
          image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop'
        },
        { 
          step: 'Wedding Day', 
          duration: 'Full day', 
          description: 'Complete coverage with cinematic approach',
          image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop'
        },
        { 
          step: 'Premium Delivery', 
          duration: '6-8 weeks', 
          description: 'Luxury album set and video highlights',
          image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=600&fit=crop'
        }
      ]
    },
    // Family Heritage Portraits
    {
      id: 'family-heritage',
      name: 'Family Heritage Portraits',
      category: 'family-portraits',
      tier: 'luxury',
      price: 'PKR 55,000',
      description: 'Celebrating the beautiful chain of Pakistani family heritage - where Dadi\'s wisdom, Ammi\'s love, and your dreams unite in timeless portraits. Perfect for families who want to honor their elders and preserve their cultural legacy for future generations',
      features: ['3-hour multi-generational family session', 'Elder respect protocols & comfortable pacing', '40 edited photos celebrating family bonds', 'Traditional Pakistani attire celebration', 'Custom family heritage album design', 'Cultural storytelling with family history'],
      poeticPhrase: 'Where Dadi\'s prayers meet Ammi\'s hopes and your children\'s future - three generations of Pakistani heritage united in love and tradition',
      timelineSteps: [
        { 
          step: 'Family Planning', 
          duration: '2 weeks before', 
          description: 'Coordinating schedules and cultural elements',
          image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop'
        },
        { 
          step: 'Heritage Session', 
          duration: '3 hours', 
          description: 'Multi-generational portraits celebrating family bonds',
          image: 'https://images.unsplash.com/photo-1521575107034-e0fa0b594529?w=800&h=600&fit=crop'
        },
        { 
          step: 'Story Curation', 
          duration: '3 weeks', 
          description: 'Careful selection celebrating family heritage',
          image: 'https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?w=800&h=600&fit=crop'
        },
        { 
          step: 'Album Creation', 
          duration: '4 weeks', 
          description: 'Custom family album with heritage storytelling',
          image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=600&fit=crop'
        }
      ]
    },
    // Professional Portraits
    {
      id: 'professional-portraits',
      name: 'Professional Business Portraits',
      category: 'commercial',
      tier: 'budget',
      price: 'PKR 35,000',
      description: 'Executive portraits that command respect while honoring your cultural identity',
      features: ['2-hour studio session', 'Multiple outfit options', '20 edited photos', 'LinkedIn optimization', 'Cultural sensitivity', 'Professional consultation'],
      poeticPhrase: 'Professional confidence meets cultural pride, where success honors your heritage',
      timelineSteps: [
        { 
          step: 'Professional Consultation', 
          duration: '1 week before', 
          description: 'Understanding your professional image goals',
          image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop'
        },
        { 
          step: 'Portrait Session', 
          duration: '2 hours', 
          description: 'Professional studio session with cultural awareness',
          image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop'
        },
        { 
          step: 'Professional Editing', 
          duration: '1-2 weeks', 
          description: 'Corporate-standard enhancement with cultural respect',
          image: 'https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?w=800&h=600&fit=crop'
        },
        { 
          step: 'Delivery', 
          duration: '2 weeks', 
          description: 'High-resolution files optimized for professional use',
          image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=600&fit=crop'
        }
      ]
    }
  ],
  ctaText: "Begin Your Family's Sacred Journey",
  timelineTitle: "How We Honor Your Family's Sacred Celebrations - Step by Step",
  featuresTitle: "What We Promise Your Family - Genuine Understanding, Deep Respect, Beautiful Memories",
  packageSelectionText: "Choose How We'll Honor Your Family's Most Precious Moments"
};

// Static placeholder content
export const servicesPlaceholderContent: ServicesContent = {
  sectionTitle: "Photography Services",
  sectionSubtitle: "Loading our service packages...",
  packages: [
    {
      id: 'loading',
      name: 'Loading...',
      tier: 'budget',
      price: 'Loading...',
      description: 'Service details loading...',
      features: ['Loading features...'],
      poeticPhrase: 'Loading...',
      timelineSteps: [
        { 
          step: 'Loading...', 
          duration: 'Loading...', 
          description: 'Loading timeline...',
          image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA4MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjMzc0MTUxIi8+CjxwYXRoIGQ9Ik00MCAzNUM0Mi43NjE0IDM1IDQ1IDMyLjc2MTQgNDUgMzBDNDUgMjcuMjM4NiA0Mi43NjE0IDI1IDQwIDI1QzM3LjIzODYgMjUgMzUgMjcuMjM4NiAzNSAzMEMzNSAzMi43NjE0IDM3LjIzODYgMzUgNDAgMzVaIiBmaWxsPSIjNkI3Mjg0Ii8+Cjwvc3ZnPgo='
        }
      ]
    }
  ],
  ctaText: "Loading...",
  timelineTitle: "Loading...",
  featuresTitle: "Loading...",
  packageSelectionText: "Loading..."
};
