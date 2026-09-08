import React from 'react';
import { ExternalLink, MapPin, MessageCircle, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import AccreditationBadge from './AccreditationBadge';
import {
  CATEGORY_LABELS,
  CITY_LABELS,
  buildPortfolioWhatsAppHref,
  buildTalentWhatsAppHref,
  type TalentProfile,
} from '@/data/talentRoster';

interface TalentCardProps {
  profile: TalentProfile;
}

/**
 * Directory card. Honest-data fallbacks:
 *   - missing gearManifest  → "Gear audit on request"
 *   - missing day rate      → "Pricing by consultation"
 *   - enquiryUrl set        → CTA routes to the Atelier instead of WhatsApp
 */
const TalentCard: React.FC<TalentCardProps> = ({ profile }) => {
  const gearPreview = profile.gearManifest?.length
    ? profile.gearManifest.slice(0, 2).join(' · ')
    : 'Gear audit on request';

  const rateCopy = profile.startingDayRatePkr
    ? `From PKR ${profile.startingDayRatePkr.toLocaleString('en-PK')} / day`
    : 'Pricing by consultation';

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-yellow-400/20 bg-white/[0.02] transition hover:border-yellow-400/50">
      <Link
        to={`/talent/${profile.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-gray-900"
        aria-label={`View ${profile.name}'s accredited profile`}
      >
        <img
          src={profile.portfolioImages[0]}
          alt={`${profile.name} — portfolio frame`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap gap-1.5">
          <AccreditationBadge tier={profile.tier} />
          {profile.allFemale ? <AccreditationBadge variant="womens-wing" /> : null}
          {profile.capacityCapped ? <AccreditationBadge variant="capacity-capped" /> : null}
        </div>

        <div>
          <h3 className="font-playfair text-xl text-white">
            <Link to={`/talent/${profile.slug}`} className="hover:text-yellow-300">
              {profile.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm italic text-gray-400">{profile.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3 text-yellow-400/80" />
            {profile.cities.map((c) => CITY_LABELS[c]).join(' · ')}
          </span>
          <span>{profile.categories.map((c) => CATEGORY_LABELS[c]).join(' · ')}</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Wrench className="h-3 w-3 text-yellow-400/80" />
          <span className="truncate" title={gearPreview}>
            {gearPreview}
          </span>
        </div>

        <p className="mt-auto text-sm font-medium text-yellow-200/90">{rateCopy}</p>

        <div className="flex flex-col gap-2 pt-1">
          {profile.enquiryUrl ? (
            <Button
              asChild
              size="sm"
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 font-semibold text-black hover:from-yellow-400 hover:to-yellow-500"
            >
              <a href={profile.enquiryUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Enquire via the Atelier
              </a>
            </Button>
          ) : (
            <Button
              asChild
              size="sm"
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 font-semibold text-black hover:from-yellow-400 hover:to-yellow-500"
            >
              <a
                href={buildTalentWhatsAppHref(profile)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Request this crew
              </a>
            </Button>
          )}
          <Button
            asChild
            size="sm"
            variant="outline"
            className="border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10"
          >
            <a
              href={buildPortfolioWhatsAppHref(profile)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Request full portfolio
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
};

export default TalentCard;
