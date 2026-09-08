import React from 'react';
import { BadgeCheck, Heart, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { TIER_LABELS, type TalentTier } from '@/data/talentRoster';

export type AccreditationBadgeVariant = 'tier' | 'womens-wing' | 'capacity-capped';

interface AccreditationBadgeProps {
  tier?: TalentTier;
  variant?: AccreditationBadgeVariant;
  className?: string;
}

/**
 * Tier / affiliation badges. Tier badges carry the accreditation semantics;
 * womens-wing and capacity-capped variants signal policy status without
 * inventing credentials.
 */
const AccreditationBadge: React.FC<AccreditationBadgeProps> = ({
  tier,
  variant = 'tier',
  className = '',
}) => {
  if (variant === 'womens-wing') {
    return (
      <Badge
        variant="outline"
        className={`gap-1 border-rose-400/60 bg-rose-500/10 text-rose-200 ${className}`}
      >
        <Heart className="h-3 w-3" />
        Women&apos;s Wing
      </Badge>
    );
  }

  if (variant === 'capacity-capped') {
    return (
      <Badge
        variant="outline"
        className={`gap-1 border-amber-400/60 bg-amber-500/10 text-amber-200 ${className}`}
      >
        <Lock className="h-3 w-3" />
        Capacity-capped calendar
      </Badge>
    );
  }

  if (!tier) return null;

  return (
    <Badge
      variant="outline"
      className={`gap-1 border-yellow-400/50 bg-yellow-400/10 text-yellow-200 ${className}`}
    >
      <BadgeCheck className="h-3 w-3" />
      {TIER_LABELS[tier]}
    </Badge>
  );
};

export default AccreditationBadge;
