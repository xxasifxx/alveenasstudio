// Static content that loads instantly for fast perceived performance
export interface StaticPlaceholderData {
  id: string;
  type: 'text' | 'image' | 'button' | 'form' | 'list';
  content: string | string[];
  dimensions?: { width: string; height: string };
  className?: string;
}

// Low-resolution placeholder images as data URIs for instant loading
export const placeholderImages = {
  // Generic photo placeholder (40x40)
  photoSmall: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjMzc0MTUxIiByeD0iMjAiLz4KPHN2ZyB4PSIxMiIgeT0iMTIiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM2QjcyODQiIHN0cm9rZS13aWR0aD0iMiI+CjxwYXRoIGQ9Im05IDlhMyAzIDAgMSAwIDYgMGEzIDMgMCAwIDAtNiAwIi8+CjxwYXRoIGQ9Im0xNyAyMWEzNSAzNSAwIDAgMC0xMCAwIi8+Cjwvc3ZnPgo8L3N2Zz4K',
  
  // Portfolio image placeholder (200x150)
  portfolioThumb: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDIwMCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMTUwIiBmaWxsPSIjMzc0MTUxIi8+CjxzdmcgeD0iODQiIHk9IjU5IiB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkI3Mjg0IiBzdHJva2Utd2lkdGg9IjIiPgo8cGF0aCBkPSJtOSA5YTMgMyAwIDEgMCA2IDBhMyAzIDAgMCAwLTYgMCIvPgo8cGF0aCBkPSJtMTcgMjFhMzUgMzUgMCAwIDAtMTAgMCIvPgo8L3N2Zz4KPC9zdmc+Cg==',
  
  // Service timeline image placeholder (80x60)
  timelineImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA4MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjMzc0MTUxIiByeD0iNCIvPgo8c3ZnIHg9IjMyIiB5PSIyMiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZCNzI4NCIgc3Ryb2tlLXdpZHRoPSIyIj4KPHBhdGggZD0ibTkgOWEzIDMgMCAxIDAgNiAwYTMgMyAwIDAgMC02IDAiLz4KPHBhdGggZD0ibTE3IDIxYTM1IDM1IDAgMCAwLTEwIDAiLz4KPC9zdmc+Cjwvc3ZnPgo=',
  
  // Large hero background placeholder
  heroBackground: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI4MDAiIHZpZXdCb3g9IjAgMCAxMjAwIDgwMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZGllbnQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgo8c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAwMDAwO3N0b3Atb3BhY2l0eToxIiAvPgo8c3RvcCBvZmZzZXQ9IjUwJSIgc3R5bGU9InN0b3AtY29sb3I6IzExMTgyNztzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAwMDAwO3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjgwMCIgZmlsbD0idXJsKCNncmFkaWVudCkiLz4KPC9zdmc+Cg=='
};

// Static text content for immediate display
export const staticTextContent = {
  hero: {
    title: "Alveena Asif",
    subtitle: "Capturing the poetry of human connection through timeless photography",
    cta: "Begin Your Story"
  },
  contact: {
    title: "Let's Create Magic Together",
    subtitle: "Ready to preserve your precious moments? We're here to bring your vision to life."
  },
  portfolio: {
    title: "Our Portfolio",
    subtitle: "Moments captured with artistry and passion"
  },
  services: {
    title: "Photography Services",
    subtitle: "Tailored packages to capture your most precious moments"
  },
  loading: {
    general: "Loading...",
    images: "Loading images...",
    content: "Loading content...",
    form: "Preparing form..."
  }
};

// Static placeholder data for each section
export const staticPlaceholders: Record<string, StaticPlaceholderData[]> = {
  hero: [
    {
      id: 'hero-title',
      type: 'text',
      content: staticTextContent.hero.title,
      className: 'text-6xl md:text-8xl font-ballet gold-text-gradient mb-6'
    },
    {
      id: 'hero-subtitle',
      type: 'text',
      content: staticTextContent.hero.subtitle,
      className: 'text-xl md:text-2xl text-gray-300 font-playfair italic mb-12 max-w-2xl'
    },
    {
      id: 'hero-cta',
      type: 'button',
      content: staticTextContent.hero.cta,
      className: 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-4 text-xl font-semibold'
    },
    {
      id: 'hero-bubbles',
      type: 'list',
      content: Array(8).fill('bubble-placeholder'),
      className: 'absolute inset-0'
    }
  ],
  
  contact: [
    {
      id: 'contact-title',
      type: 'text',
      content: staticTextContent.contact.title,
      className: 'text-6xl font-ballet gold-text-gradient mb-6'
    },
    {
      id: 'contact-subtitle',
      type: 'text',
      content: staticTextContent.contact.subtitle,
      className: 'text-2xl text-gray-300 font-playfair italic max-w-3xl mx-auto'
    },
    {
      id: 'contact-methods',
      type: 'list',
      content: ['Phone', 'WhatsApp', 'Instagram', 'Email'],
      className: 'grid md:grid-cols-2 lg:grid-cols-4 gap-8'
    }
  ],
  
  portfolio: [
    {
      id: 'portfolio-title',
      type: 'text',
      content: staticTextContent.portfolio.title,
      className: 'text-5xl font-ballet gold-text-gradient mb-4'
    },
    {
      id: 'portfolio-categories',
      type: 'list',
      content: ['Weddings', 'Portraits', 'Events', 'Family'],
      className: 'flex flex-wrap justify-center gap-4 mb-8'
    },
    {
      id: 'portfolio-images',
      type: 'list',
      content: Array(4).fill(placeholderImages.portfolioThumb),
      className: 'grid grid-cols-2 md:grid-cols-4 gap-4'
    }
  ],
  
  services: [
    {
      id: 'services-title',
      type: 'text',
      content: staticTextContent.services.title,
      className: 'text-5xl font-ballet gold-text-gradient mb-4'
    },
    {
      id: 'services-packages',
      type: 'list',
      content: ['Essential Moments', 'Signature Collection', 'Platinum Experience'],
      className: 'grid md:grid-cols-3 gap-8'
    }
  ],
  
  leadCapture: [
    {
      id: 'form-title',
      type: 'text',
      content: 'Get Your Personalized Quote',
      className: 'text-3xl font-ballet gold-text-gradient mb-6'
    },
    {
      id: 'form-fields',
      type: 'form',
      content: ['Name', 'Phone', 'Event Type', 'Notes'],
      className: 'space-y-4'
    }
  ]
};

