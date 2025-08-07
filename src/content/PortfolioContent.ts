export interface PortfolioCategory {
  id: string;
  name: string;
  description: string;
  images: string[];
  thumbnails?: string[]; // Low-res versions for fast loading
}

export interface PortfolioContent {
  sectionTitle: string;
  sectionSubtitle: string;
  categories: PortfolioCategory[];
  viewAllText: string;
  previousText: string;
  nextText: string;
  imageLoadingText: string;
}

export const portfolioContent: PortfolioContent = {
  sectionTitle: "Our Heritage Portfolio",
  sectionSubtitle: "Preserving your cultural celebrations with artistry and reverence",
  categories: [
    {
      id: 'weddings',
      name: 'Nikah & Wedding Celebrations',
      description: 'From Mehndi to Walima - every sacred ceremony honored',
      images: [
        'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&h=600&fit=crop'
      ],
      thumbnails: [
        'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=200&h=150&fit=crop'
      ]
    },
    {
      id: 'portraits',
      name: 'Heritage Portraits',
      description: 'Capturing your essence with cultural grace and elegance',
      images: [
        'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&h=600&fit=crop'
      ],
      thumbnails: [
        'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=200&h=150&fit=crop'
      ]
    },
    {
      id: 'events',
      name: 'Cultural Celebrations',
      description: 'Sangeet, Haldi, and family gatherings captured with understanding',
      images: [
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop'
      ],
      thumbnails: [
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=200&h=150&fit=crop'
      ]
    },
    {
      id: 'family',
      name: 'Multi-Generational Heritage',
      description: 'Three generations of family stories preserved with reverence',
      images: [
        'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop'
      ],
      thumbnails: [
        'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=200&h=150&fit=crop',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=200&h=150&fit=crop'
      ]
    }
  ],
  viewAllText: "View All",
  previousText: "Previous",
  nextText: "Next",
  imageLoadingText: "Loading image..."
};

// Static placeholder content for fast loading
export const portfolioPlaceholderContent: PortfolioContent = {
  sectionTitle: "Our Portfolio",
  sectionSubtitle: "Loading our beautiful work...",
  categories: [
    {
      id: 'weddings',
      name: 'Weddings',
      description: 'Loading...',
      images: [
        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA4MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjMzc0MTUxIi8+CjxwYXRoIGQ9Ik00MCAzNUM0Mi43NjE0IDM1IDQ1IDMyLjc2MTQgNDUgMzBDNDUgMjcuMjM4NiA0Mi43NjE0IDI1IDQwIDI1QzM3LjIzODYgMjUgMzUgMjcuMjM4NiAzNSAzMEMzNSAzMi43NjE0IDM3LjIzODYgMzUgNDAgMzVaIiBmaWxsPSIjNkI3Mjg0Ii8+Cjwvc3ZnPgo='
      ]
    }
  ],
  viewAllText: "Loading...",
  previousText: "Previous",
  nextText: "Next",
  imageLoadingText: "Loading..."
};
