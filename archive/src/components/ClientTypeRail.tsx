import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Building2, Sparkles, Megaphone, ArrowRight } from 'lucide-react';
import { CLIENT_TYPES, type ClientTypeId } from '@/lib/keywordGraph';

const ICONS: Record<ClientTypeId, React.ReactNode> = {
  wedding: <Heart className="h-5 w-5 text-red-400" />,
  family: <Users className="h-5 w-5 text-green-400" />,
  property: <Building2 className="h-5 w-5 text-blue-400" />,
  brand: <Sparkles className="h-5 w-5 text-purple-400" />,
  event: <Megaphone className="h-5 w-5 text-yellow-400" />,
};

interface ClientTypeRailProps {
  /** Which pillar to omit (the one the user is currently on). */
  excludeId?: ClientTypeId;
  heading?: string;
  subheading?: string;
}

const ClientTypeRail: React.FC<ClientTypeRailProps> = ({
  excludeId,
  heading = 'Are you here for something else?',
  subheading = 'We work with five distinct client types across the Golden Triangle.',
}) => {
  const items = CLIENT_TYPES.filter((c) => c.id !== excludeId);
  return (
    <section
      aria-label="Other photography services"
      className="bg-black/60 border-y border-yellow-400/10 py-12 px-4 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-yellow-400/80 text-xs uppercase tracking-widest font-playfair mb-2">Explore</p>
          <h2 className="font-playfair text-2xl md:text-3xl text-white mb-2">{heading}</h2>
          <p className="text-gray-400 text-sm md:text-base">{subheading}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((c) => (
            <Link
              key={c.id}
              to={c.path}
              className="group block rounded-lg border border-yellow-400/20 bg-gray-900/60 p-5 hover:border-yellow-400/60 transition"
            >
              <div className="flex items-center gap-2 mb-2">
                {ICONS[c.id]}
                <span className="text-yellow-400/80 text-xs uppercase tracking-wider">{c.shortLabel}</span>
              </div>
              <h3 className="text-white font-playfair text-lg mb-1 group-hover:text-yellow-300 transition">
                {c.label}
              </h3>
              <p className="text-gray-400 text-sm mb-3">{c.tagline}</p>
              <span className="inline-flex items-center gap-1 text-yellow-400 text-xs font-medium">
                Learn more <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientTypeRail;
