import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';

interface CoverageStyleStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const CoverageStyleStep: React.FC<CoverageStyleStepProps> = ({ consultationState, onSelection, onNext }) => {
  const getCoverageStyles = () => {
    const serviceType = consultationState.serviceType || 'wedding';
    
    if (serviceType === 'atelier') {
      return [
        {
          id: 'classic',
          title: 'Classic Studio Portraits',
          subtitle: '1-hour session',
          description: 'Timeless baroque styling with professional lighting. Single outfit, multiple poses, elegant backdrops.',
          features: ['1 Hour', '1 Outfit', '20+ Images', 'Digital Delivery'],
          bestFor: 'Individuals, couples, professional headshots'
        },
        {
          id: 'extended',
          title: 'Extended Family Session',
          subtitle: '2-3 hour session',
          description: 'Multi-generational portraits with wardrobe changes. Complex groupings, individual family portraits, artistic direction.',
          features: ['2-3 Hours', 'Multiple Outfits', '50+ Images', 'Album Option'],
          bestFor: 'Extended families, multi-generational portraits'
        },
        {
          id: 'luxury',
          title: 'Luxury Heritage Session',
          subtitle: 'Full-day experience',
          description: 'Complete family archive with unlimited time. Professional styling, custom backdrops, legacy album creation.',
          features: ['Full Day', 'Unlimited Outfits', '100+ Images', 'Luxury Album'],
          bestFor: 'Large families, legacy projects, heirloom albums'
        }
      ];
    }
    
    return [
      {
        id: 'essential-moments',
        title: 'Essential Moments',
        subtitle: 'Core ceremony coverage',
        description: 'Key traditions documented with professional excellence. Nikah, first look, family portraits, reception highlights.',
        features: ['4-6 Hours', 'Single Photographer', '300+ Images', 'Online Gallery'],
        bestFor: 'Intimate celebrations, budget-conscious families, single-day events'
      },
      {
        id: 'storytelling',
        title: 'Complete Storytelling',
        subtitle: 'Full-day documentation',
        description: 'Comprehensive coverage from preparation to celebration. Multi-angle shots, candid moments, artistic compositions.',
        features: ['8-10 Hours', 'Two Photographers', '600+ Images', 'Video Highlights'],
        bestFor: 'Traditional weddings, multi-ceremony events, comprehensive documentation'
      },
      {
        id: 'cinematic',
        title: 'Cinematic Excellence',
        subtitle: 'Multi-event coverage',
        description: 'Artistic documentation across multiple events. Mehndi, Nikah, Baraat, Walima—every moment preserved beautifully.',
        features: ['Multiple Events', 'Full Team', '1000+ Images', 'Cinematic Film'],
        bestFor: 'Grand celebrations, luxury weddings, family legacy documentation'
      },
      {
        id: 'comprehensive',
        title: 'Comprehensive Archive',
        subtitle: 'Ultimate documentation',
        description: 'Everything documented with museum-quality excellence. Pre-wedding shoots, all ceremonies, unlimited coverage.',
        features: ['All Events', 'Unlimited Coverage', '2000+ Images', 'Heritage Albums'],
        bestFor: 'Prestigious families, complete documentation, multi-generational legacy'
      }
    ];
  };
    
  const styles = getCoverageStyles();

  const handleStyleSelect = (styleId: string) => {
    onSelection({ coverageStyle: styleId });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        What kind of coverage do you envision?
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        Different styles for different storytelling needs
      </p>

      <div className="space-y-6">
        {styles.map((style) => (
          <motion.div
            key={style.id}
            className="group relative overflow-hidden rounded-xl border border-primary/30 hover:border-primary/60 bg-black/40 backdrop-blur-sm p-6 cursor-pointer transition-all"
            whileHover={{ scale: 1.01 }}
            onClick={() => handleStyleSelect(style.id)}
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-2xl font-playfair text-primary mb-2 font-semibold">
                  {style.title}
                </h3>
                <p className="text-sm text-primary/70 font-playfair italic mb-3">
                  {style.subtitle}
                </p>
                <p className="text-sm text-foreground/80 font-playfair mb-4">
                  {style.description}
                </p>
                <p className="text-xs text-muted-foreground font-playfair italic">
                  Best for: {style.bestFor}
                </p>
              </div>
              <div className="md:w-1/3">
                <div className="bg-black/60 rounded-lg p-4 border border-primary/20">
                  <p className="text-xs text-primary/70 font-playfair mb-2 font-semibold">Includes:</p>
                  <ul className="space-y-1">
                    {style.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-foreground/80">
                        <Check className="w-3 h-3 text-primary" />
                        <span className="font-playfair">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CoverageStyleStep;
