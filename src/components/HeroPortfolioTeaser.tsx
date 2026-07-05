import React from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from '@/lib/icons';

const TEASER_IMAGES: { src: string; alt: string }[] = [
  { src: '/lovable-uploads/bride-red-bridal-closeup.jpg', alt: 'Pakistani bride in red bridal attire — wedding photography Lahore' },
  { src: '/lovable-uploads/mehndi-hand-detail.jpg', alt: 'Bridal mehndi henna detail — Mehndi ceremony photography' },
  { src: '/lovable-uploads/baraat-family-entrance.jpg', alt: 'Baraat family entrance — Pakistani wedding photographer' },
  { src: '/lovable-uploads/couple-outdoor-portrait.jpg', alt: 'Couple outdoor portrait — wedding photography Islamabad' },
  { src: '/lovable-uploads/nikah-ceremony-prayer.jpg', alt: 'Nikah ceremony prayer moment — Islamic wedding photography' },
  { src: '/lovable-uploads/three-generations-women.jpg', alt: 'Three generations of women — family portrait photography' },
];

const handleContactClick = () => {
  window.open(
    'https://wa.me/923275324081?text=Assalam%20o%20Alaikum!%20I%20would%20love%20to%20reserve%20a%20photography%20session.',
    '_blank',
    'noopener,noreferrer'
  );
};

const HeroPortfolioTeaser: React.FC = () => {
  return (
    <section
      id="portfolio-teaser"
      aria-label="Recent portfolio highlights"
      className="bg-gradient-to-b from-black via-gray-950 to-black py-16 px-4 md:px-8 border-y border-yellow-400/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-yellow-400/80 text-xs uppercase tracking-widest font-playfair mb-3">
            Recent Work
          </p>
          <h2 className="font-playfair text-2xl md:text-3xl gold-text-gradient mb-2">
            A glimpse of recent stories
          </h2>
          <div className="flex justify-center mt-4">
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-12">
          {TEASER_IMAGES.map((img) => (
            <div
              key={img.src}
              className="relative aspect-square overflow-hidden rounded-lg border border-yellow-400/20 hover:border-yellow-400/60 transition-all duration-300 hover:scale-[1.03] shadow-md hover:shadow-yellow-500/20 group"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3">
          <Button
            onClick={handleContactClick}
            size="lg"
            className="bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 hover:from-yellow-600 hover:via-yellow-700 hover:to-yellow-800 text-black px-12 py-5 text-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-yellow-500/25 ornate-border"
          >
            <Heart className="mr-2 h-5 w-5" />
            Reserve Your Date →
          </Button>
          <a
            href="https://instagram.com/alveenasphotography"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-yellow-400/80 hover:text-yellow-400 underline underline-offset-4 transition-colors font-playfair italic"
          >
            See full portfolio on Instagram →
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroPortfolioTeaser;