import React from 'react';
import { UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import TalentCard from './TalentCard';
import { ROSTER_EMPTY_STATE, type TalentProfile } from '@/data/talentRoster';

interface TalentGridProps {
  profiles: TalentProfile[];
  /** Optional location label folded into the empty state (e.g. "Lahore"). */
  emptyStateContext?: string;
}

/**
 * Responsive roster grid. When no creator matches (thin founding roster or
 * city without local listings), renders the honest recruiting empty state
 * plus a guild-intake nudge — never a broken layout.
 */
const TalentGrid: React.FC<TalentGridProps> = ({ profiles, emptyStateContext }) => {
  if (profiles.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-yellow-400/30 bg-white/[0.02] p-10 text-center">
        <UserPlus className="mx-auto mb-4 h-8 w-8 text-yellow-400/70" />
        <p className="mx-auto max-w-md font-playfair text-lg text-white">
          {ROSTER_EMPTY_STATE(emptyStateContext)}
        </p>
        <p className="mt-2 text-sm text-gray-400">
          Accredited listings appear here as guild applications clear certification.
        </p>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="mt-5 border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10"
        >
          <Link to="/join-guild">Apply to the guild</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {profiles.map((profile) => (
        <TalentCard key={profile.slug} profile={profile} />
      ))}
    </div>
  );
};

export default TalentGrid;
