import { useEffect, useState, useSyncExternalStore } from 'react';
import { X } from 'lucide-react';
import { copy } from '@/i18n';

// Site-wide countdown to the network coming online on 1 December 2026.
// While this banner is up it also carries the preview disclaimer, so
// PreviewNotice steps aside instead of stacking a second strip. Dismissal
// persists per browser; the strip removes itself once the date passes.

const TARGET = new Date('2026-12-01T00:00:00+05:00').getTime(); // PKT
const STORE_KEY = 'dignitas:launch-banner-dismissed';

const T = copy({
  en: {
    lead: 'The network comes online on 1 December 2026.',
    note: 'This site is a working preview for now. Policies may stay as written; prices are subject to change.',
    dismiss: 'Dismiss the launch notice',
    units: { days: 'd', hours: 'h', minutes: 'm', seconds: 's' },
  },
  ur: {
    lead: 'نیٹ ورک یکم دسمبر 2026 کو کھل رہا ہے۔',
    note: 'اس سے پہلے تک یہ سائٹ نمائشی ہے۔ پالیسیاں ویسے ہی رہ سکتی ہیں، مگر قیمتیں بدل سکتی ہیں۔',
    dismiss: 'یہ اعلان بند کریں',
    units: { days: 'دن', hours: 'گھنٹے', minutes: 'منٹ', seconds: 'سیکنڈ' },
  },
});

// Tiny shared store: the banner and PreviewNotice both read it, so the
// two notices never stack and PreviewNotice returns when this one leaves.
const readStore = () => {
  try {
    return window.localStorage.getItem(STORE_KEY) === '1';
  } catch {
    return false;
  }
};

let state = { dismissed: readStore(), expired: Date.now() >= TARGET };
const subscribers = new Set<() => void>();
const notify = () => subscribers.forEach((fn) => fn());

function dismissBanner() {
  state = { ...state, dismissed: true };
  try {
    window.localStorage.setItem(STORE_KEY, '1');
  } catch {
    // Private mode: the strip returns on the next visit.
  }
  notify();
}

function markExpired() {
  if (!state.expired) {
    state = { ...state, expired: true };
    notify();
  }
}

/** True once the launch banner is dismissed or its date has passed. */
export function useLaunchBannerGone() {
  return useSyncExternalStore(
    (fn) => {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    },
    () => state.dismissed || state.expired,
  );
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function LaunchCountdownBanner() {
  const gone = useLaunchBannerGone();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (Date.now() >= TARGET) {
      markExpired();
      return;
    }
    const id = window.setInterval(() => {
      if (Date.now() >= TARGET) {
        window.clearInterval(id);
        markExpired();
      } else {
        setNow(Date.now());
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (gone) return null;

  const left = Math.max(0, TARGET - now);
  const cells = [
    { value: String(Math.floor(left / 86_400_000)), label: T.units.days },
    { value: pad(Math.floor(left / 3_600_000) % 24), label: T.units.hours },
    { value: pad(Math.floor(left / 60_000) % 60), label: T.units.minutes },
    { value: pad(Math.floor(left / 1000) % 60), label: T.units.seconds },
  ];

  return (
    <div className="bg-ink pt-[72px] text-ink-foreground">
      <div className="launch-banner-in relative mx-auto max-w-6xl px-6 py-4 pe-16">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="text-sm leading-relaxed">
            <p className="font-medium text-background">{T.lead}</p>
            <p className="mt-1 text-ink-foreground/80">{T.note}</p>
          </div>
          {/* The lead line carries the date for screen readers; the ticking
              digits stay out of the accessibility tree. */}
          <p aria-hidden="true" className="flex flex-wrap items-baseline gap-x-3 gap-y-1 tabular-nums">
            {cells.map((c) => (
              <span key={c.label} className="whitespace-nowrap">
                <span className="font-medium text-bronze-on-ink">{c.value}</span>
                <span className="ms-1 text-xs text-ink-foreground/70">{c.label}</span>
              </span>
            ))}
          </p>
        </div>
        <button
          type="button"
          onClick={dismissBanner}
          aria-label={T.dismiss}
          className="absolute end-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-sm text-ink-foreground/75 outline-none focus-visible:ring-2 focus-visible:ring-bronze-on-ink active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:text-background"
        >
          <X aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
