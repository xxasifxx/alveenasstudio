import { useState } from 'react';
import { X } from 'lucide-react';
import { copy } from '@/i18n';
import { useLaunchBannerGone } from '@/components/LaunchCountdownBanner';

// Site-wide preview notice. No real client coverage is published yet
// (AGENTS.md, imagery), so every surface says so until this notice is
// lifted in code. Dismissal persists per browser; the strip returns for
// anyone else.
const T = copy({
  en: {
    note: 'Preview build. Photography shown is sample style, not client work.',
    dismiss: 'Dismiss preview notice',
  },
  ur: {
    note: 'یہ سائٹ ابھی نمائشی ہے۔ یہاں دکھائی گئی تصویریں نمونے کی ہیں، کسی گاہک کا کام نہیں۔',
    dismiss: 'یہ پیغام بند کریں',
  },
});

const KEY = 'dignitas:preview-notice';

export default function PreviewNotice() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.localStorage.getItem(KEY) === '1';
    } catch {
      return false;
    }
  });
  // The launch banner carries this notice's message plus more, so only one
  // strip shows at a time. This one returns when the banner is dismissed.
  const launchBannerUp = !useLaunchBannerGone();

  if (dismissed || launchBannerUp) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(KEY, '1');
    } catch {
      // Private mode: the strip simply returns on the next visit.
    }
  };

  return (
    <div className="bg-ink text-background">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-6 pe-0">
        <p className="flex-1 py-2 text-start text-sm leading-relaxed">{T.note}</p>
        <button
          type="button"
          onClick={dismiss}
          aria-label={T.dismiss}
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-sm text-background/75 outline-none focus-visible:ring-2 focus-visible:ring-bronze-on-ink active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:text-background"
        >
          <X aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
