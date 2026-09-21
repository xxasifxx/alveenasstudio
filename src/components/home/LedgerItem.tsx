import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus } from 'lucide-react';

interface LedgerItemProps {
  index: number;
  title: string;
  claim: string;
  detail: string;
  to: string;
  linkLabel: string;
}

/** One numbered ledger line: claim on the surface, detail in a drawer. */
const LedgerItem: React.FC<LedgerItemProps> = ({
  index,
  title,
  claim,
  detail,
  to,
  linkLabel,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-sand py-7">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full text-left grid grid-cols-[2.5rem_1fr_1.5rem] gap-4 items-start"
      >
        <span className="font-newsreader text-2xl text-muted-foreground">
          {String(index).padStart(2, '0')}
        </span>
        <span>
          <span className="block font-newsreader text-2xl text-ink">{title}</span>
          <span className="block mt-1 text-ink/75">{claim}</span>
        </span>
        <span className="pt-2 text-primary">
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>

      {open && (
        <div className="pl-0 sm:pl-[3.5rem] mt-4 max-w-2xl motion-safe:animate-fade-in">
          <p className="text-sm text-muted-foreground leading-relaxed">{detail}</p>
          <Link
            to={to}
            className="mt-3 inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            {linkLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default LedgerItem;
