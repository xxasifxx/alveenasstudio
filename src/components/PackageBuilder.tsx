import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera, Video, Edit, Check, Star, Heart, Users, Calendar, Sparkles,
  ArrowLeft, RotateCcw, Pencil, Building2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import {
  EVENTS,
  TIERS,
  ADDON_PRICING,
  ADDON_DESCRIPTIONS,
  EVENT_CATEGORY_LABEL,
  getEventById,
  sanitizeSelection,
  type AddonId,
  type EventCategory,
  type EventDefinition,
  type TierId,
} from '@/lib/packageOptions';
import { resolveBuilderSeed, type BuilderContext } from '@/lib/landingContext';
import { type ClientTypeId } from '@/lib/keywordGraph';

interface PackageBuilderProps {
  audience?: string;
  onPackageSelect?: (packageData: PackageSelection) => void;
  variant?: 'full' | 'compact' | 'embedded';
  /**
   * Structured route/persona intent. Drives which events the matrix exposes
   * and which steps are pre-resolved. Replaces ad-hoc `audience` strings.
   */
  context?: BuilderContext;
}

export interface PackageSelection {
  eventId: string;
  eventType: string;
  tier: TierId;
  days: number;
  services: string[];
  estimatedPrice: number;
  originalPrice: number;
  discount: { type: string; percentage: number; savings: number };
  priceRange: { min: number; max: number };
}

type StepId = 'event' | 'tier' | 'duration' | 'addons' | 'review';

const STEPS_ORDER: StepId[] = ['event', 'tier', 'duration', 'addons', 'review'];

const CATEGORY_ICON: Record<EventCategory, React.ReactNode> = {
  wedding: <Heart className="h-4 w-4 text-red-400" />,
  ceremony: <Star className="h-4 w-4 text-yellow-400" />,
  family: <Users className="h-4 w-4 text-green-400" />,
  commercial: <Building2 className="h-4 w-4 text-blue-400" />,
};

const roundEstimate = (price: number) => {
  if (price >= 100000) return Math.round(price / 25000) * 25000;
  if (price >= 50000) return Math.round(price / 10000) * 10000;
  return Math.round(price / 5000) * 5000;
};

/**
 * Single source of truth for "after the event is chosen, where do we land?".
 * Kept here so resolveBuilderSeed (initial mount) and handleSelectEvent
 * (interactive) cannot drift.
 */
const nextStepAfterEvent = (e: EventDefinition): StepId => {
  if (e.allowedTiers.length > 1) return 'tier';
  if (e.durationOptions.length > 1) return 'duration';
  return 'addons';
};

const PackageBuilder: React.FC<PackageBuilderProps> = ({
  audience = 'general',
  onPackageSelect,
  context,
}) => {
  const { toast } = useToast();

  // Resolve route/persona context once. Used to seed initial state and to
  // filter the event picker so e.g. /family-photographer-lahore never shows
  // commercial/property/wedding cards.
  const seed = useMemo(() => resolveBuilderSeed(context ?? {}), [context]);

  const [step, setStep] = useState<StepId>(seed.initialStep);
  const [eventId, setEventId] = useState<string>(seed.initialEvent?.id ?? '');
  const [tier, setTier] = useState<TierId | ''>(seed.initialTier ?? '');
  const [days, setDays] = useState<number>(seed.initialDays ?? 0);
  const [addons, setAddons] = useState<AddonId[]>(seed.initialAddons ?? []);
  const [showEstimate, setShowEstimate] = useState(false);
  const [showConsultation, setShowConsultation] = useState(false);

  const event = useMemo(() => (eventId ? getEventById(eventId) : undefined), [eventId]);

  // Group events by category for the picker.
  const groupedEvents = useMemo(() => {
    const groups: Record<EventCategory, EventDefinition[]> = {
      wedding: [], ceremony: [], family: [], commercial: [],
    };
    for (const e of seed.allowedEvents) groups[e.category].push(e);
    return groups;
  }, [seed.allowedEvents]);

  const isContextual = !!context?.clientType;
  const lockedToContext = !!seed.initialEvent && isContextual;

  const handleSelectEvent = (next: EventDefinition) => {
    // Reconcile previous downstream state against the new event.
    const sanitized = sanitizeSelection(next, { tier: tier || undefined, days, addons });
    setEventId(next.id);
    setTier(sanitized.tier);
    setDays(sanitized.days);
    setAddons(sanitized.addons);
    setStep(nextStepAfterEvent(next));
  };

  const handleSelectTier = (next: TierId) => {
    setTier(next);
    if (event && event.durationOptions.length > 1) {
      setStep('duration');
    } else {
      setStep('addons');
    }
  };

  const handleSelectDuration = (d: number) => {
    setDays(d);
    setStep('addons');
  };

  const toggleAddon = (a: AddonId) => {
    setAddons((cur) => (cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a]));
  };

  const handleReset = () => {
    if (lockedToContext && seed.initialEvent) {
      // Reset to the URL-declared baseline rather than the global picker.
      setEventId(seed.initialEvent.id);
      setTier(seed.initialTier ?? '');
      setDays(seed.initialDays ?? 0);
      setAddons(seed.initialAddons ?? []);
      setStep(seed.initialStep);
      return;
    }
    setEventId(''); setTier(''); setDays(0); setAddons([]); setStep('event');
  };

  const goBack = () => {
    const idx = STEPS_ORDER.indexOf(step);
    if (idx <= 0) return;
    // When the URL pre-resolved an event, never let the user navigate back
    // to the event picker — the route already declared intent.
    if (lockedToContext && STEPS_ORDER[idx - 1] === 'event') return;
    // Skip duration when not applicable
    let prevIdx = idx - 1;
    if (STEPS_ORDER[prevIdx] === 'duration' && event && event.durationOptions.length <= 1) {
      prevIdx -= 1;
    }
    setStep(STEPS_ORDER[Math.max(0, prevIdx)]);
  };

  const canReview = !!event && !!tier && days > 0;

  const computeEstimate = (): PackageSelection | null => {
    if (!event || !tier || !days) return null;
    const tierData = TIERS[tier];
    let base = tierData.basePrice * days * event.priceMultiplier;
    let addOnCost = 0;
    addons.forEach((a) => {
      if (!tierData.includedServices.includes(a)) addOnCost += ADDON_PRICING[a];
    });
    const total = base + addOnCost;
    const discounted = total * 0.9;
    const finalPrice = roundEstimate(discounted);
    const original = roundEstimate(total);
    return {
      eventId: event.id,
      eventType: event.label,
      tier,
      days,
      services: [...tierData.includedServices, ...addons],
      estimatedPrice: finalPrice,
      originalPrice: original,
      discount: { type: 'Referral Bonus', percentage: 10, savings: original - finalPrice },
      priceRange: {
        min: roundEstimate(discounted * 0.95),
        max: roundEstimate(discounted * 1.05),
      },
    };
  };

  const handleGetEstimate = () => {
    const est = computeEstimate();
    if (!est) return;
    onPackageSelect?.(est);
    setShowEstimate(true);
  };

  const audienceMessage = (() => {
    // Contextual messages take priority — they reflect the URL intent.
    if (context?.clientType) {
      const persona: Record<ClientTypeId, string> = {
        wedding: 'Wedding & ceremony coverage — pick the function and tier that fits.',
        family: 'Family & life-moment sessions — choose the moment we are capturing.',
        property: 'Property & hospitality shoots — built for real estate, Airbnb and venues.',
        brand: 'Brand & commercial production — product, fashion, headshots & content.',
        event: 'Event & institutional coverage — conferences, launches and stages.',
      };
      return persona[context.clientType];
    }
    switch (audience) {
      case 'bronze-dignity': return 'Every celebration deserves dignified documentation, regardless of budget.';
      case 'doctor-families': return 'Professional families trust us with their most important moments.';
      case 'family-return': return "Welcome back! Let's capture your extended family's next chapter.";
      case 'alveena-referral': return 'Based on what I learned from my own wedding, here is what I recommend for you.';
      case 'islamic-values': return 'Respectful coverage that honors Islamic traditions and family values.';
      default: return 'Build your perfect photography package with transparent pricing.';
    }
  })();

  const estimate = computeEstimate();

  // ---------- summary chip row ----------
  const SummaryChips: React.FC = () => {
    if (!event && step === 'event') return null;
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6 text-xs">
        {event && lockedToContext && (
          <div
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-300 border border-yellow-500/30"
            aria-label={`Selected event: ${event.label}`}
          >
            {CATEGORY_ICON[event.category]}
            <span className="font-medium">{event.label}</span>
          </div>
        )}
        {event && !lockedToContext && (
          <button
            type="button"
            onClick={() => setStep('event')}
            className="group inline-flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-500/15 text-yellow-300 border border-yellow-500/40 hover:bg-yellow-500/25"
          >
            {CATEGORY_ICON[event.category]}
            <span className="font-medium">{event.label}</span>
            <Pencil className="h-3 w-3 opacity-60 group-hover:opacity-100" />
          </button>
        )}
        {tier && (
          <button
            type="button"
            onClick={() => setStep('tier')}
            className="group inline-flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-500/15 text-yellow-300 border border-yellow-500/40 hover:bg-yellow-500/25"
          >
            <span className="font-medium">{tier}</span>
            <Pencil className="h-3 w-3 opacity-60 group-hover:opacity-100" />
          </button>
        )}
        {days > 0 && event && event.durationOptions.length > 1 && (
          <button
            type="button"
            onClick={() => setStep('duration')}
            className="group inline-flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-500/15 text-yellow-300 border border-yellow-500/40 hover:bg-yellow-500/25"
          >
            <span className="font-medium">{days} {days === 1 ? 'day' : 'days'}</span>
            <Pencil className="h-3 w-3 opacity-60 group-hover:opacity-100" />
          </button>
        )}
        {addons.length > 0 && (
          <button
            type="button"
            onClick={() => setStep('addons')}
            className="group inline-flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-500/15 text-yellow-300 border border-yellow-500/40 hover:bg-yellow-500/25"
          >
            <span className="font-medium">{addons.length} add-on{addons.length === 1 ? '' : 's'}</span>
            <Pencil className="h-3 w-3 opacity-60 group-hover:opacity-100" />
          </button>
        )}
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-gray-400 hover:text-yellow-400"
        >
          <RotateCcw className="h-3 w-3" /> Start over
        </button>
      </div>
    );
  };

  // ---------- nav row (Back) ----------
  const NavRow: React.FC = () => {
    if (step === 'event') return null;
    return (
      <div className="flex items-center justify-start mb-4">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={goBack}
          className="text-gray-400 hover:text-yellow-400"
        >
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
      </div>
    );
  };

  // ---------- panels ----------
  const eventPanelTitle = (() => {
    if (context?.clientType === 'family') return 'What kind of family session?';
    if (context?.clientType === 'property') return 'What kind of property shoot?';
    if (context?.clientType === 'brand') return 'What kind of brand shoot?';
    if (context?.clientType === 'event') return 'What kind of event?';
    if (context?.clientType === 'wedding') return 'Which function are we covering?';
    return 'What are we capturing?';
  })();

  const visibleCategories = (Object.keys(groupedEvents) as EventCategory[])
    .filter((cat) => groupedEvents[cat].length > 0);

  const EventPanel = (
    <div>
      <h3 className="text-2xl font-playfair text-center text-white mb-6">
        {eventPanelTitle}
      </h3>
      <div className="space-y-6">
        {visibleCategories.map((cat) => (
          <div key={cat}>
            {/* Hide category banner when only one category is on screen — it
                becomes redundant and adds visual noise. */}
            {visibleCategories.length > 1 && (
              <div className="flex items-center gap-2 mb-3">
                {CATEGORY_ICON[cat]}
                <h4 className="text-sm uppercase tracking-wider text-gray-400">
                  {EVENT_CATEGORY_LABEL[cat]}
                </h4>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {groupedEvents[cat].map((e) => {
                const selected = e.id === eventId;
                return (
                  <Card
                    key={e.id}
                    onClick={() => handleSelectEvent(e)}
                    className={`cursor-pointer transition-all duration-200 ${
                      selected
                        ? 'bg-yellow-500/10 border-yellow-500 ring-2 ring-yellow-500'
                        : 'bg-gray-800 border-gray-700 hover:border-yellow-500/60'
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-white font-medium leading-tight">{e.label}</p>
                          <p className="text-gray-400 text-xs mt-1">{e.description}</p>
                        </div>
                        {selected && <Check className="h-4 w-4 text-yellow-400 shrink-0" />}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const TierPanel = event && (
    <div>
      <h3 className="text-2xl font-playfair text-center text-white mb-2">
        Choose your {event.label} package tier
      </h3>
      <p className="text-center text-gray-400 text-sm mb-6">
        Only tiers that make sense for this event are shown.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {event.allowedTiers.map((t) => {
          const data = TIERS[t];
          const isSelected = tier === t;
          const isDefault = event.defaultTier === t;
          return (
            <Card
              key={t}
              onClick={() => handleSelectTier(t)}
              className={`cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'bg-yellow-500/10 border-yellow-500 ring-2 ring-yellow-500'
                  : isDefault
                    ? 'bg-gray-800 border-gray-700 hover:border-yellow-500 ring-1 ring-yellow-500/40'
                    : 'bg-gray-800 border-gray-700 hover:border-yellow-500/60'
              }`}
            >
              <CardContent className="p-4 text-center">
                <p className="text-white font-semibold mb-1">{t}</p>
                {isDefault && (
                  <Badge className="bg-yellow-500/20 text-yellow-400 mb-2">Most popular</Badge>
                )}
                <p className="text-sm text-gray-300 mb-2">{data.teamSize}</p>
                <p className="text-gray-400 text-xs mb-3">{data.description}</p>
                <ul className="text-left space-y-1">
                  {data.features.slice(0, 3).map((f) => (
                    <li key={f} className="text-gray-400 text-xs flex items-start">
                      <Check className="h-3 w-3 mr-1 mt-0.5 text-yellow-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const DurationPanel = event && (
    <div>
      <h3 className="text-2xl font-playfair text-center text-white mb-6">
        Choose your coverage length
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {event.durationOptions.map((opt) => {
          const isSelected = days === opt.days;
          return (
            <Card
              key={opt.days}
              onClick={() => handleSelectDuration(opt.days)}
              className={`cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'bg-yellow-500/10 border-yellow-500 ring-2 ring-yellow-500'
                  : 'bg-gray-800 border-gray-700 hover:border-yellow-500/60'
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-white font-semibold">{opt.title}</p>
                    <p className="text-gray-400 text-xs mt-1">{opt.description}</p>
                    <p className="text-yellow-400 text-xs font-medium mt-2">
                      {opt.days} {opt.days === 1 ? 'Day' : 'Days'}
                    </p>
                  </div>
                  {opt.recommended && (
                    <Badge className="bg-yellow-500 text-black">Recommended</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const AddonsPanel = event && tier && (
    <div>
      <h3 className="text-2xl font-playfair text-center text-white mb-2">
        Enhance your story
      </h3>
      <p className="text-center text-gray-400 text-sm mb-6">
        Optional. Only add-ons that make sense for this event are shown.
      </p>
      {event.allowedAddons.length === 0 ? (
        <p className="text-center text-gray-500 italic">No add-ons available for this event.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {event.allowedAddons.map((a) => {
            const tierData = TIERS[tier];
            const included = tierData.includedServices.includes(a);
            const selected = addons.includes(a);
            return (
              <Card
                key={a}
                onClick={() => toggleAddon(a)}
                className={`cursor-pointer transition-all duration-200 ${
                  selected
                    ? 'bg-yellow-500/10 border-yellow-500 ring-2 ring-yellow-500'
                    : 'bg-gray-800 border-gray-700 hover:border-yellow-500/60'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-yellow-500" />
                      <p className="text-white font-medium text-sm">{a}</p>
                    </div>
                    {included && (
                      <Badge className="bg-green-500/20 text-green-400 text-xs">Included</Badge>
                    )}
                    {!included && selected && (
                      <Check className="h-4 w-4 text-yellow-400" />
                    )}
                  </div>
                  <p className="text-gray-400 text-xs">{ADDON_DESCRIPTIONS[a]}</p>
                  {!included && (
                    <p className="text-gray-500 text-xs mt-2">
                      +₨{ADDON_PRICING[a].toLocaleString()}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <div className="text-center mt-8">
        <Button
          onClick={() => setStep('review')}
          size="lg"
          disabled={!canReview}
          className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold"
        >
          Review my package
        </Button>
      </div>
    </div>
  );

  const ReviewPanel = event && tier && estimate && (
    <div>
      <h3 className="text-2xl font-playfair text-center text-white mb-6">
        Your package
      </h3>
      <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30 rounded-lg p-6 max-w-2xl mx-auto">
        <p className="text-center text-white text-xl font-playfair mb-4">
          {tier} · {event.label}
        </p>
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="text-gray-400 line-through">₨{estimate.originalPrice.toLocaleString()}</span>
          <span className="text-3xl font-bold text-yellow-400">₨{estimate.estimatedPrice.toLocaleString()}</span>
        </div>
        <p className="text-center text-green-400 text-sm mb-6">
          Includes 10% referral bonus — you save ₨{estimate.discount.savings.toLocaleString()}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-white font-semibold mb-1">Coverage</p>
            <p className="text-gray-300">{estimate.days} {estimate.days === 1 ? 'day' : 'days'} of {event.label}</p>
          </div>
          <div>
            <p className="text-white font-semibold mb-1">Included services</p>
            <ul className="text-gray-300 space-y-1">
              {estimate.services.slice(0, 6).map((s) => <li key={s}>• {s}</li>)}
              {estimate.services.length > 6 && <li>• +{estimate.services.length - 6} more</li>}
            </ul>
          </div>
        </div>
        <p className="text-center text-gray-400 italic text-xs mt-6">
          Final investment determined during consultation.
        </p>
      </div>
      <div className="text-center mt-8">
        <Button
          onClick={handleGetEstimate}
          size="lg"
          className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold"
        >
          <Camera className="mr-2 h-5 w-5" /> Confirm & schedule consultation
        </Button>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-gradient-to-br from-black via-gray-900 to-black rounded-lg">
      <div className="text-center mb-8">
        <motion.h2
          className="text-3xl md:text-4xl font-ballet gold-text-gradient mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Compile Your Production Brief
        </motion.h2>
        <p className="text-gray-300 text-lg font-playfair italic">{audienceMessage}</p>
      </div>

      <SummaryChips />
      <NavRow />

      <div className="min-h-[420px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {step === 'event' && EventPanel}
            {step === 'tier' && TierPanel}
            {step === 'duration' && DurationPanel}
            {step === 'addons' && AddonsPanel}
            {step === 'review' && ReviewPanel}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Estimate confirmation modal */}
      <Dialog open={showEstimate} onOpenChange={setShowEstimate}>
        <DialogContent className="max-w-xl bg-gray-900 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-2xl font-playfair text-white">
              Production Brief saved
            </DialogTitle>
          </DialogHeader>
          {estimate && (
            <div className="space-y-4">
              <p className="text-gray-300">
                We have saved your <strong>{estimate.tier} {estimate.eventType}</strong> production brief
                for the next step. Would you like to schedule a consultation?
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  variant="outline"
                  className="border-yellow-500 text-yellow-400 hover:bg-yellow-500/10"
                  onClick={() => setShowEstimate(false)}
                >
                  Keep editing
                </Button>
                <Button
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black"
                  onClick={() => {
                    setShowEstimate(false);
                    setShowConsultation(true);
                  }}
                >
                  <Calendar className="mr-2 h-5 w-5" /> Schedule consultation
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showConsultation} onOpenChange={setShowConsultation}>
        <DialogContent className="max-w-md bg-gray-900 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-2xl font-playfair text-white">
              Consultation request
            </DialogTitle>
          </DialogHeader>
          <p className="text-gray-300">
            Please scroll down to the contact form below — your production brief details are pre-filled.
          </p>
          <div className="text-center mt-4">
            <Button
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black"
              onClick={() => {
                setShowConsultation(false);
                toast({ title: 'Production Brief saved', description: 'Continue with the contact form below.' });
                requestAnimationFrame(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                });
              }}
            >
              Got it
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PackageBuilder;
