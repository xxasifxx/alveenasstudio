# Understand Spec 3 in Repository Context

> **Workspace:** c:\Users\Asif\alveenasstudio

---

**User**

Make sense of spec 3 in context of repo

**Assistant**

Error: Your requests have exceeded the quota.

---

**User**

Make sense of spec 3 in context of repo

**Assistant**

Found it — there's a [Spec v3 - Photo Studio Network.md](file:///c:/Users/Asif/alveenasstudio/p2/Spec%20v3%20-%20Photo%20Studio%20Network.md) at the repo root. Let me read it along with related context.

Got the spec. Now let me verify how it maps onto the actual codebase — routes, matcher implementation, supabase remnants, and supplier data — plus check project memory for prior context.

No memory hits on Spec v3 — this will be a fresh analysis. Key early findings: the supabase dependency is still in package.json (spec says remove it), though no `src` imports remain. Now let me check how the matcher, supplier data, and WhatsApp desk handoff actually line up with the spec.

The picture is forming. Now let me examine the matcher itself and the WhatsApp payload — the heart of Spec v3's Stage 1/Stage 2 intake.

The matcher exists but is already showing contradictions with Spec v3 (a required `budget` field, a `secondShooter` field — both explicitly forbidden). Let me confirm the WhatsApp payload and supplier data model.

Almost complete. Let me verify the deprecation manifest status — whether the orphaned components are actually orphaned, and whether any trust/policy guarantee content exists yet.

I've read the full spec and traced it against the codebase. Here's the complete picture.

# What "Spec v3" Is

[Spec v3 - Photo Studio Network.md](file:///c:/Users/Asif/alveenasstudio/Spec%20v3%20-%20Photo%20Studio%20Network.md) is the **single source of execution truth** for this repo. It explicitly supersedes [Spec v2](file:///c:/Users/Asif/alveenasstudio/Spec%20v2%20-%20Photo%20Studio%20Network.md) and declares that where *any* older doc, comment, or component contradicts it, **the spec wins and the code is marked broken**. It was compiled from the operator's (Alveena's) rulings across six interrogation spines — nothing was assumed by convention.

## The Business Model in One Paragraph

One photo-studio network, many suppliers, **one commission desk = Alveena herself** (quoting, milestone protection, verification, payouts, arbitration — all one person, plus a "deputy" who can only send pre-approved quotes and log shifts). Clients pay through a 25/70/20/10 milestone protection ladder; suppliers get paid 35/35/20/10 by the desk; the platform margin lives in the spread between the two. **WhatsApp (`923275324081`) is the operational spine** — no admin console for 90 days, desk runs on WhatsApp + spreadsheet.

## The Core Laws (Sections 1–5)

| Law | Essence |
|---|---|
| **Milestone Protection ladder (§1.1)** | Client: 25% reservation → 70% at T-14 → +20% after last shoot day → +10% on acceptance. T-14 is when commitments become non-refundable. |
| **Supplier payout (§1.2)** | 70% (35% shift-end + 35% when guild holds data), 20% gated on **complete backups with the guild**, 10% on final handover. |
| **Takeover guarantee (§1.3)** | The 4th guarantee: if delivery SLA breaches, a backup supplier executes using **guild-held data**, funded by the **forfeited 10%**. Continuity, *never* compensation. |
| **Cancellation law (§1.4)** | ≤48h: full refund. 48h→T-14: 50% of deposit retained. Inside T-14: only excess above 70% refunded. Forfeits → transferable credit at 50% face, net of sunk costs. |
| **Pricing (§1.5)** | Public from-rates = **association-set minimums** (city floors), never desk-computed, never supplier raw rates. No budget questions, no checkout. |
| **Women-only (§1.6)** | **Not a boolean, not event-wide** — portion-level (mehndi vs. baraat), desk-coordinated. |
| **Loyalty engine (§1.7)** | The *family* is the unit of account — chain ledger, milestone outreach, testimonials harvested at the 10% milestone, referral credit hinted in intake. |
| **Dignitas (§1.8)** | A premium tier of the same catalog, **fully invisible** in the matcher — WhatsApp-only intake, zero branding cross-leakage. |

Section 2 is a **deprecation manifest** (harvest then archive the dead consultation flow), Section 3 defines the **data contracts** (the Event Day-Table is the atomic unit), Sections 4–6 are UX rules, 10 forbidden states, and 10 verification gates (G1–G10), and Section 7 is the 90-day build order.

---

# Spec v3 vs. the Actual Repo

## ✅ Where the code already follows the spec

- **WhatsApp desk spine** — [whatsapp.ts](file:///c:/Users/Asif/alveenasstudio/src/lib/whatsapp.ts#L1-L12) hardcodes `923275324081` (matches §1) and its header comment literally encodes spec values: *"no bracket tags, no internal codes, no tier vocabulary."*
- **Matcher exists as a two-step flow** with a single WhatsApp exit at the end — [Match.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/Match.tsx#L143-L146) builds a plain-English brief → [buildWhatsAppHref](file:///c:/Users/Asif/alveenasstudio/src/lib/whatsapp.ts#L17-L19) → `wa.me` deep-link. Shape matches §4.1's "single WhatsApp exit; structured payload travels with it."
- **Supplier model honors "never render tier codes"** — [suppliers.ts](file:///c:/Users/Asif/alveenasstudio/src/data/suppliers.ts#L12-L20) types `TalentTier` as *"Internal-only grading. Never render"* and `VerificationBadge` implements the **extensible registry** idea (`network-verified` | `association-verified`). `fromRatePKR` optional → *"Rate advised on enquiry"* aligns with G5's floor-truth direction.
- **Deprecation of Dignitas/package machinery** — [App.tsx](file:///c:/Users/Asif/alveenasstudio/src/App.tsx#L69-L98) 301-redirects `/join-dignitas`, `/atelier`, `/package-builder-demo`, `/budget-conscious`, etc. — exactly the superseded-domain-law cleanup §2.3 demands.
- **The 9 orphaned components are confirmed orphans** — zero imports found for `PersonaDashboard`, `BookingSystem`, `StandardTires`, etc. They exist but nothing references them (ready for harvest → archive per §2.1/G10).

## ❌ Where the code violates the spec (marked broken by §0's own rule)

| # | Violation | Evidence |
|---|---|---|
| 1 | **Budget field exists and is required** | [Match.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/Match.tsx#L72-L83) `BUDGET_OPTIONS` + required in `STEP1_FIELDS` + `Budget:` line in the payload. Spec §4.1: *"Never asked: budget (field deleted)"*; Boundary #8. **G3-relevant.** |
| 2 | **`secondShooter` field exists** | [Match.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/Match.tsx#L121) + payload. Spec: *"Never asked: … crew composition ('second shooter' concepts)."* Boundary #8. |
| 3 | **Women-only is a form-level boolean, not portion-level** | [Match.tsx:119](file:///c:/Users/Asif/alveenasstudio/src/pages/Match.tsx#L119). Spec §1.6/§3.1/G4: *"no event-wide toggle anywhere in data or UI."* The whole **day-table model (`days[]` → `portions[]`) doesn't exist yet**. |
| 4 | **Supabase not removed** | `@supabase/supabase-js` still in [package.json](file:///c:/Users/Asif/alveenasstudio/package.json#L45) and [supabase/](file:///c:/Users/Asif/alveenasstudio/supabase/config.toml) folder still present. Spec §2.2 says remove both. (Good news: zero imports in `src`.) |
| 5 | **Three lockfiles** | `bun.lock`, `bun.lockb`, `package-lock.json` all at root — spec mandates one canonical lockfile. |
| 6 | **Dead consultation machinery still in the tree** | [ConsultationTypes.ts](file:///c:/Users/Asif/alveenasstudio/src/types/ConsultationTypes.ts), [toneAdapter.ts](file:///c:/Users/Asif/alveenasstudio/src/utils/toneAdapter.ts), [narrativeBuilder.ts](file:///c:/Users/Asif/alveenasstudio/src/utils/narrativeBuilder.ts), the content-free shells, and the 9 orphans — spec G10 wants them harvested into `/archive`. No `/archive` exists yet. |
| 7 | **Unbacked SLA copy still live** | [narrativeBuilder.ts:53](file:///c:/Users/Asif/alveenasstudio/src/utils/narrativeBuilder.ts#L53) promises *"Responses within 2 hours"* — the spec makes this promise real *only via* the published SLA + deputy path (G9), which doesn't exist yet. |
| 8 | **Legacy tier vocabulary renders** | [HardcodedStories.ts](file:///c:/Users/Asif/alveenasstudio/src/content/HardcodedStories.ts#L10) carries Bronze/Silver/Gold/Platinum tiers, rendered by `ClientSuccessStories` — brushes against Boundary #2 (though these are *story* tiers, not supplier tiers — needs a ruling). |

## ⏳ Not built yet (spec's own build order, §7)

1. **Trust/policy route** (build item 3) — no `/trust` route. Worse, the old [TrustIndicators.tsx:24](file:///c:/Users/Asif/alveenasstudio/src/components/TrustIndicators.tsx#L24) still claims *"Complete satisfaction or full refund policy"* — **directly contradicts the cancellation law** (full refund only ≤48h; inside T-14 the 70% pool is retained).
2. **Event Day-Table data model** — the atomic unit of §3.1 (`days[]` with per-day venue/city, `portions[]` with `womenOnlyDesired`).
3. **The 4 EI triggers** harvested from the dead flow (trauma callback, women-only reassurance, tone detection, imminent-date urgency) — Stage 2 has none of this yet.
4. **Fast path** ("event this week → desk picks up now").

---

# The One-Sentence Reading

**Spec v3 converts this repo from a "photography studio website" into the public face of a one-person milestone protection desk**: the matcher's only job is to compress a family's event into a structured day-table and hand it to Alveena's WhatsApp; every pricing, refund, and guarantee claim on the site must be mechanically backed by the milestone protection ladder; and everything from the old consultation-flow era is declared harvest-then-archive.

⚠️ One doc defect worth noting: the paragraph at spec §1.2 beginning *"Dssk Discretioneon Shifn Allooan Shsift TonsTofhwersfdoes…"* is garbled/corrupted text. The readable tail makes the intent clear — *the system records ledger entries; the desk (Alveena) dictates how the first 35% is distributed across multi-day crews for labor/transport* — but you may want to clean that up in the spec itself.

**Natural next steps** (per the spec's own priorities): strip `budget`/`secondShooter` from the matcher, build the day-table/portion model, add the trust/policy route, and execute the harvest→`/archive` pass. Want me to start with the matcher violations (items 1–3), since they're the fastest path to spec compliance?

---

**User**

yes

**Assistant**

Starting on the matcher fixes (budget removal, secondShooter removal, portion-level women-only via the day-table model). First, let me read the rest of [Match.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/Match.tsx) and check all usages of `buildMatchBrief` so nothing breaks.

---

**User**

Continue

**Assistant**

Error: Custom model internal error occurred. Please check the proxy response for details.

---

**User**

Continue

**Assistant**

Now I'll apply the spec-compliant matcher rewrite. Plan:

1. **[whatsapp.ts](file:///c:/Users/Asif/alveenasstudio/src/lib/whatsapp.ts)** — replace flat payload (`budget`, `secondShooter`, event-wide `womenOnly`) with the **day-table contract** from spec §3.1 (`days[]` with per-day venue, women-only desired at portion granularity, `upcomingCelebrations` ledger seed per §1.7).
2. **[Match.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/Match.tsx)** — delete budget field, delete second-shooter field, replace the event-wide women-only toggle with **per-day rows** (add/remove/rename per §4.1), occasion-driven day skeletons ("Wedding → mehndi/baraat/walima"), and the optional adjacent-family-events question.

Script section previewed. Now the JSX section — replacing the budget/women-only/date UI blocks with the day-table UI and the ledger-seed question.

All three modification previews are ready. Let me verify whether they've been applied to the files.

The three diffs are staged as previews but **not yet applied** — they need your acceptance in the IDE. Here's a summary of what's pending:

## Pending Diffs — Review & Accept

### 1. [whatsapp.ts](file:///c:/Users/Asif/alveenasstudio/src/lib/whatsapp.ts) — payload contract rewrite
| Removed (forbidden by spec) | Added (spec §3.1/§1.7) |
|---|---|
| `budget: string` → `Budget:` line | `days: MatchDayInput[]` — per-day `label`, `date`, `venue` |
| `secondShooter` → "Second photographer:" line | `womenOnlyDesired` + `womenOnlyPortions` **per day** (portion-level, never event-wide) |
| Event-wide `womenOnly: boolean` toggle | `upcomingCelebrations` — the "Other family celebrations coming up?" ledger seed |

The WhatsApp message now renders a proper day-table the desk can read:
```
Day: Mehndi — 2026-06-12, Home lawn
Women-only desired for: the mehndi afternoon (the desk confirms which portions)
```

### 2. [Match.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/Match.tsx) — logic (9 edits)
- **Schema**: `budget` (required!) and `secondShooter` deleted; new `daySchema` array replaces the standalone required `date`; `guests`/`venue` relaxed to optional (thin brief = valid, spec §3.1).
- **Day skeletons** (§4.1): choosing *"Wedding — full coverage"* auto-suggests `Mehndi → Baraat → Walima` rows (only while untouched).
- `useFieldArray` wired with `append`/`remove`; `onSubmit` maps days into the new payload.

### 3. [Match.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/Match.tsx) — JSX (6 edits)
- Budget chip block → **day-table rows** (label / date / venue inputs, per-day women-only checkbox with a "which portions?" follow-up, add/remove).
- Event-wide women-only toggle → **deleted** (G4: no event-wide toggle anywhere in UI).
- Standalone date input & coverage-days select → removed (superseded by day rows).
- Second-shooter block → optional **"Other family celebrations coming up?"** question.

**One heads-up:** `chipClass` and `guests`/`venue` selects stay — they're spec-legal. The 4 EI triggers and fast-path banner from §4.1 remain future work (they need the harvested copy from the dead consultation flow).

👉 **Please review and accept the three diff previews** in the IDE. Once applied, I'll run a verification pass (grep for forbidden fields + TypeScript diagnostics) to confirm the matcher is spec-clean, and we can move on to the trust/policy route or the supabase/lockfile cleanup.

---

**User**

Seems like you've only planned a few of the things discussed in the recently uploaded md

**Assistant**

You're right — I started with the matcher only. Spec v3's build order has 8 workstreams; let me now carry the full implementation through. First, let me verify the state of the earlier edits and harvest the copy the spec demands from the dead consultation flow (6 tones, 8 trauma→resolution mappings, EI triggers).

Key finding: the matcher diffs from earlier are **still pending** (file unchanged). And I've now harvested the dead flow's copy: 6 tone profiles (`toneAdapter.ts`) and 8 trauma→resolution mappings (`narrativeBuilder.ts`) — two of which the spec explicitly rewrites ("Late = automatic compensation" → takeover continuity; "2 hours" → published SLA + deputy). Let me grab the remaining data points needed for the full build: existing from-rates (for G5-compliant city floors), footer structure (trust route link), and the JoinGuild intake fields.

`TrustIndicators.tsx` turns out to be **orphaned** (zero imports) — so its false "full refund" claim gets resolved by the G10 archive pass, not an edit. And no supplier has `fromRatePKR` set, so city floors will be **structure-locked with numbers desk-filled** (G5: never invent a number).

Here's the full execution map now underway — every §7 build item:

| §7 item | Implementation | Wave |
|---|---|---|
| 2. Matcher v1 | Day-table, no budget/2nd-shooter, ledger seed, **fast path, 4 EI triggers (harvested copy), city-floor line** | **Now** |
| 3. Trust route | New `/trust` page: 4 guarantees, ladder visual, cancellation law, SLA, payment-is-acceptance | **Now** |
| 8. Cleanup G10 | Supabase dep removal + archive commands | **Now** |
| 1. Desk-readiness | Bookings ledger CSV, supplier agreement, 2 addenda, deputy script | Next |
| 4. Supplier intake | JoinGuild extension: rates, self-declared tier, verification source, attestations, product fields | Next |
| 5. Talent surfaces | Per-event gallery consent flag | Next |
| 6+7. G6 audit / loyalty | Grep-based seam audit + ledger columns | Verification pass |

Starting Wave 1 — the payload contract and matcher logic:

Payload contract previewed. Now the matcher logic (schema, day-array, skeleton pre-suggestion, signal computation) — plus the two new support modules it imports:

Two fixes and the remaining surfaces. First the Step-2 JSX (EI trigger cards, hours-only, ledger seed) plus a scope fix in the floor line I just previewed (`v` → `city`), then the trust route, footer link, and supabase removal:

One block failed as expected — the floor-line fix targets text that only exists in the still-pending preview, not on disk. I'll re-issue that city-grid block cleanly corrected. Here it is, plus the three new files:

Now the three new files — since they don't exist yet, here's the complete code for you to create:

```typescript /c:/Users/Asif/alveenasstudio/src/lib/deskSignals.ts
export type ToneKey =
  | 'mother'
  | 'grandmother'
  | 'father'
  | 'couple'
  | 'council'
  | 'balanced';

export interface DeskSignals {
  imminent: boolean;
  womenOnly: boolean;
  trauma: boolean;
  toneLine: string;
}

interface DaySignalInput {
  date?: string;
  womenOnly?: boolean;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const IMMINENT_DAYS = 7;

const TRAUMA_PATTERN = new RegExp(
  [
    'late',
    'missed',
    'refund',
    'disappear',
    'ghosted',
    'unprofessional',
    'drama',
    'overcharg',
    'previous photographer',
    'previous vendor',
    'previous studio',
    'last photographer',
    'last studio',
    'last time',
    'broken promise',
  ].join('|'),
  'i',
);

const TONE_PATTERNS: Array<[ToneKey, RegExp]> = [
  ['mother', /\b(ammi|ammee|mummy|mother)\b/i],
  ['grandmother', /\b(dadi|nani|grandmother)\b|heritage|legacy|traditions?\b/i],
  ['father', /\b(abbu|abba|father|dad)\b|professional|company|investment/i],
  ['couple', /couple|our story|our vision|fianc/i],
  ['council', /whole family|everyone|extended family|\belders?\b|family council/i],
];

// Harvested from the retired consultation flow (toneAdapter.ts) and rewritten
// against the desk's milestone protection mechanics — Spec v3 §2.1, §4.1.
const TONE_LINES: Record<ToneKey, string> = {
  mother: 'Family honor comes first: respectful, dignified coverage your elders will be proud of.',
  grandmother: 'Heritage deserves care — tradition documented with elder-wisdom respect, nothing rushed.',
  father: 'Professional standards, transparent milestones, technical excellence — no surprises.',
  couple: 'Your story, your vision — contemporary coverage balanced with respect for tradition.',
  council: 'Multi-generational coordination handled calmly — everyone included, nothing missed.',
  balanced: 'Respectful, professional coverage — confirmed with your family at every milestone.',
};

export function computeDeskSignals(days: DaySignalInput[], notes: string): DeskSignals {
  const now = Date.now();
  const imminent = days.some((d) => {
    if (!d.date) return false;
    const t = new Date(`${d.date}T00:00:00`).getTime();
    return Number.isFinite(t) && t - now >= 0 && t - now <= IMMINENT_DAYS * DAY_MS;
  });
  const womenOnly = days.some((d) => d.womenOnly);
  const text = notes.trim();
  const trauma = text.length > 12 && TRAUMA_PATTERN.test(text);
  const tone = TONE_PATTERNS.find(([, re]) => re.test(text))?.[0] ?? 'balanced';
  return { imminent, womenOnly, trauma, toneLine: TONE_LINES[tone] };
}
```

```typescript /c:/Users/Asif/alveenasstudio/src/data/cityFloors.ts
// Spec v3 §1.5 / G5: public from-rates are association-set city minimums.
// Structure is locked; the desk fills numbers as partner associations publish
// them. A city with no number renders nothing — no invented floors.
export type FloorSource = 'association-minimum' | 'first-supplier';

interface CityFloor {
  pkrPerDay: number | null;
  source: FloorSource;
}

export const CITY_FLOORS: Record<string, CityFloor> = {
  Sialkot: { pkrPerDay: null, source: 'association-minimum' },
  Lahore: { pkrPerDay: null, source: 'association-minimum' },
  Islamabad: { pkrPerDay: null, source: 'association-minimum' },
  Rawalpindi: { pkrPerDay: null, source: 'association-minimum' },
  Gujranwala: { pkrPerDay: null, source: 'association-minimum' },
};

export function cityFloorLine(city: string): string | null {
  const floor = CITY_FLOORS[city];
  if (!floor || floor.pkrPerDay == null) return null;
  const amount = floor.pkrPerDay.toLocaleString('en-PK');
  return `From PKR ${amount}/day — the ${city} floor set by the partner association. Any actual quote will be higher.`;
}
```

```tsx /c:/Users/Asif/alveenasstudio/src/pages/Trust.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CalendarCheck, HeartHandshake, RefreshCcw, Clock } from 'lucide-react';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import { WHATSAPP_DISPLAY, buildWhatsAppHref } from '@/lib/whatsapp';

const POLICY_VERSION = '2026-09-11';

const GUARANTEES = [
  {
    icon: RefreshCcw,
    title: 'No-show replacement',
    body: 'If an assigned supplier fails to appear, the desk replaces them from the verified bench. Your day is covered.',
  },
  {
    icon: CalendarCheck,
    title: 'Milestone refund governance',
    body: 'Refunds follow the published ladder and cancellation law below — the same rules for every family, in writing.',
  },
  {
    icon: HeartHandshake,
    title: 'Desk-mediated acceptance',
    body: 'The final payment only moves when you accept the delivered work. Objective defects are handled by the desk; revision rounds are capped.',
  },
  {
    icon: ShieldCheck,
    title: 'Delivery-SLA takeover',
    body: 'If delivery slips past the SLA, a backup supplier completes the work using the guild-held data backup, funded by the withheld final 10%. Continuity — never excuses.',
  },
];

const CLIENT_LADDER = [
  { pct: '25%', label: 'Reservation', note: 'Estimated quote, desk-computed' },
  { pct: '→ 70%', label: 'T-14 before the first event', note: 'Actual quote — every artist confirmed at exact rates' },
  { pct: '+20%', label: 'After the last production day', note: 'Gates the edit, color and print pipeline' },
  { pct: '+10%', label: 'On your acceptance', note: 'Digital media + heirloom prints signed off → 100%' },
];

const SUPPLIER_LADDER = [
  { pct: '35%', label: 'Shift end', note: 'Paid when the shift log reaches the desk' },
  { pct: '35%', label: 'Data with the guild', note: 'Paid on verified data receipt' },
  { pct: '20%', label: 'Complete backup', note: 'Only when all data is redundantly with the guild' },
  { pct: '10%', label: 'Final handover', note: 'When you confirm delivery of edited content + raws' },
];

const CANCELLATION = [
  {
    window: 'Within 48 hours of booking payment',
    rule: '100% full refund. No questions.',
  },
  {
    window: '48 hours → T-14',
    rule: 'Refund of 50% of the initial deposit plus 100% of everything collected above it. The network retains half the deposit for your calendar lock and setup.',
  },
  {
    window: 'Inside T-14',
    rule: 'Refund of only the excess above 70%. That pool clears committed shift labor, equipment leases and documented preparations.',
  },
];

const Trust: React.FC = () => (
  <div className="min-h-screen bg-[#faf9f7] text-stone-900">
    <SEO
      title="Guarantees & Policies — Photo Studio Network"
      description="The four guarantees, the milestone protection ladder, the cancellation law and the response SLA — published in full before you pay anything."
      canonical="/trust"
      breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Guarantees & policies', path: '/trust' }]}
    />

    <section className="pt-32 pb-10 md:pt-40 md:pb-12 max-w-3xl mx-auto px-6 text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-yellow-700 mb-4">Published policy</p>
      <h1 className="font-playfair text-4xl md:text-5xl leading-tight mb-4">
        The guarantees, in full.
      </h1>
      <p className="text-stone-600 text-lg">
        Everything on this page is the operating law of the network desk. Paying the 25%
        reservation constitutes acceptance of these published terms (version {POLICY_VERSION}).
      </p>
    </section>

    <section className="max-w-5xl mx-auto px-6 pb-14 grid grid-cols-1 md:grid-cols-2 gap-4">
      {GUARANTEES.map((g) => (
        <div key={g.title} className="bg-white border border-stone-200 rounded-lg p-6">
          <g.icon className="h-6 w-6 text-yellow-700 mb-3" />
          <h2 className="font-playfair text-xl mb-2">{g.title}</h2>
          <p className="text-sm text-stone-600">{g.body}</p>
        </div>
      ))}
    </section>

    <section className="max-w-5xl mx-auto px-6 pb-14">
      <h2 className="font-playfair text-3xl mb-2">The milestone protection ladder</h2>
      <p className="text-stone-600 mb-8">
        Your money is held by the network — never by the supplier — and released at gates
        you can verify.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-stone-200 rounded-lg p-6">
          <h3 className="font-playfair text-xl mb-4">What you pay</h3>
          <ol className="space-y-3">
            {CLIENT_LADDER.map((s) => (
              <li key={s.pct} className="flex gap-3 text-sm">
                <span className="font-semibold text-yellow-800 w-14 shrink-0">{s.pct}</span>
                <span>
                  <span className="font-medium text-stone-900">{s.label}</span>
                  <span className="block text-stone-600">{s.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="bg-white border border-stone-200 rounded-lg p-6">
          <h3 className="font-playfair text-xl mb-4">What the supplier receives</h3>
          <ol className="space-y-3">
            {SUPPLIER_LADDER.map((s) => (
              <li key={s.pct} className="flex gap-3 text-sm">
                <span className="font-semibold text-yellow-800 w-14 shrink-0">{s.pct}</span>
                <span>
                  <span className="font-medium text-stone-900">{s.label}</span>
                  <span className="block text-stone-600">{s.note}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="text-xs text-stone-500 mt-4">
            No payout gate may be skipped — data backup before the supplier's 20%, your
            handover confirmation before the final 10%.
          </p>
        </div>
      </div>
    </section>

    <section className="max-w-5xl mx-auto px-6 pb-14">
      <h2 className="font-playfair text-3xl mb-2">Cancellation law</h2>
      <p className="text-stone-600 mb-8">
        Three windows, published in advance. Forfeited amounts convert to transferable
        platform credit at 50% of face value, net of receipted sunk costs — and the credit
        is fully transferable to family or friends.
      </p>
      <div className="space-y-3">
        {CANCELLATION.map((c) => (
          <div key={c.window} className="bg-white border border-stone-200 rounded-lg p-5 text-sm">
            <p className="font-medium text-stone-900 mb-1">{c.window}</p>
            <p className="text-stone-600">{c.rule}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="max-w-5xl mx-auto px-6 pb-20">
      <div className="bg-white border border-stone-200 rounded-lg p-6 flex items-start gap-3">
        <Clock className="h-5 w-5 text-yellow-700 shrink-0 mt-0.5" />
        <div className="text-sm text-stone-700">
          <p className="font-medium text-stone-900">Response SLA</p>
          <p className="mt-1">
            Matcher submissions receive a reply within 2 hours during business hours. A
            designated deputy keeps the line alive whenever the desk principal is
            unreachable — quotes and shift logging only; payouts and acceptance decisions
            stay with the desk principal.
          </p>
          <p className="mt-3 text-stone-600">
            Photographs are published only with per-event permission. Backups held by the
            guild for continuity never confer publication rights.
          </p>
        </div>
      </div>
      <div className="mt-8 text-center">
        <a href={buildWhatsAppHref("Hello — I'd like to book through the Photo Studio Network.")} target="_blank" rel="noopener noreferrer">
          <Button className="bg-yellow-700 hover:bg-yellow-800 text-white h-12 px-8 text-base">
            Start a booking on WhatsApp — {WHATSAPP_DISPLAY}
          </Button>
        </a>
        <p className="text-sm text-stone-500 mt-4">
          Or use the <Link to="/match" className="underline underline-offset-2">booking brief</Link> — it lands on the same desk.
        </p>
      </div>
    </section>

    <SiteFooter />
  </div>
);

export default Trust;
```

---

## State of Play — All Pending Previews (accept newest set)

| File | Change |
|---|---|
| [whatsapp.ts](file:///c:/Users/Asif/alveenasstudio/src/lib/whatsapp.ts) | Day-table payload, no budget/secondShooter, ledger seed |
| [Match.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/Match.tsx) | Logic (day-array, skeletons, signals) + Step-1 JSX (day-table UI, floor line, fast path) + Step-2 JSX (4 EI triggers, hours-only, ledger seed) |
| [App.tsx](file:///c:/Users/Asif/alveenasstudio/src/App.tsx) | `/trust` route |
| [SiteFooter.tsx](file:///c:/Users/Asif/alveenasstudio/src/components/SiteFooter.tsx) | "Guarantees & policies" link |
| [package.json](file:///c:/Users/Asif/alveenasstudio/package.json) | Supabase dependency removed |

⚠️ When reviewing [Match.tsx](file:///c:/Users/Asif/alveenasstudio/src/pages/Match.tsx), several overlapping previews accumulated — **accept only the most recent set per section** (the newest city-grid block fixes the floor-line scope bug).

**Still queued (Wave 2, next turn):** desk-readiness artifacts (bookings ledger CSV, supplier agreement, women-only + Dignitas addenda, deputy script), the JoinGuild intake extension (rates, tier self-declaration, verification source, attestations), and the G10 cleanup commands (`/archive` moves, lockfile consolidation, orphan removal). Say **continue** once the previews are accepted and I'll proceed.

---

**User**

The floor could be determined by looking through the repo for PKR prices of products/services and recognizing that these values are Alveena's floor and therefore the current lowest available rates.


**Assistant**

Good call — that's spec-legal via §1.5's *first-supplier seeding*: Alveena's own published rates are the first entry in the product field, so they seed the public floor (and by definition nothing in the network prices below the desk's own studio). Let me harvest every PKR figure in the repo.

Rich harvest. The repo contains Alveena's complete published rate matrix — and it's internally consistent:

| Source | Lowest rate found | Derivation |
|---|---|---|
| [packageOptions.ts](file:///c:/Users/Asif/alveenasstudio/src/lib/packageOptions.ts#L447-L492) tiers × event multipliers | **PKR 25,000/day** | Bronze 50,000 × 0.5 (family/portrait sessions) |
| Same file, wedding-category floor | **PKR 42,500/day** | Bronze 50,000 × 0.85 (mehndi); dholki/bridal-shower 0.6 → 30,000 |
| [RecommendationConfig.ts](file:///c:/Users/Asif/alveenasstudio/src/config/RecommendationConfig.ts#L84) portrait service | **PKR 25,000** | Cross-confirms the 25k floor |
| [PropertyMarketingContent.ts](file:///c:/Users/Asif/alveenasstudio/src/content/PropertyMarketingContent.ts#L39) | **PKR 2,500/shoot** | Real-estate product field (separate pricing model) |

Since these are the desk's own studio rates, they qualify as **first-supplier seeding** (spec §1.5/§3.3: the first supplier to fill a product field seeds its public floor) — G5-clean provenance. Let me check which files actually landed on disk before updating:

None of the previews have been applied yet, so I'll fold this refinement into the pending set — no wasted accept cycles. One quick read to place Alveena's rate field precisely:

All context in hand. Here's the refinement — floors become **occasion-aware**, seeded from the harvested desk-studio rates, with an override slot for future association minimums:

And the updated [cityFloors.ts](file:///c:/Users/Asif/alveenasstudio/src/data/cityFloors.ts) — complete file, replacing the earlier null-seeded version:

```typescript /c:/Users/Asif/alveenasstudio/src/data/cityFloors.ts
// Spec v3 §1.5 / G5 — public floor truth.
//
// Every number below is FIRST-SUPPLIER seeded: it is the desk studio's own
// published rate, harvested from this repo. Until a partner association
// publishes organization-wide minimums, these are the lowest rates available
// in the network and therefore the public floor — no member undercuts them.
//
// Provenance (all prices PKR):
//   weddingDay     42,500  packageOptions.ts — Bronze 50,000 × mehndi 0.85
//   nikahDay       40,000  packageOptions.ts — Bronze 50,000 × nikkah 0.8
//   engagementDay  35,000  packageOptions.ts — Bronze 50,000 × engagement 0.7
//   ceremonyDay    30,000  packageOptions.ts — Bronze 50,000 × dholki 0.6
//   portraitSession 25,000 packageOptions.ts — Bronze 50,000 × portrait 0.5;
//                          cross-confirmed by RecommendationConfig.ts portrait entry
//   commercialDay  25,000  packageOptions.ts — Bronze 50,000 × lowest commercial 0.5
//   realEstateShoot 2,500  PropertyMarketingContent.ts — listing-shoot entry package
//
// When an association publishes a city minimum, add it to
// CITY_ASSOCIATION_MINIMUMS below — association numbers always override
// seeded values, and the rendered line says who set it.

import { NETWORK_CITIES } from './suppliers';

export type FloorSource = 'association-minimum' | 'first-supplier';

export type FloorKey =
  | 'weddingDay'
  | 'nikahDay'
  | 'engagementDay'
  | 'ceremonyDay'
  | 'portraitSession'
  | 'commercialDay'
  | 'realEstateShoot';

export interface CityFloor {
  weddingDay: number;
  nikahDay: number;
  engagementDay: number;
  ceremonyDay: number;
  portraitSession: number;
  commercialDay: number;
  realEstateShoot: number;
  source: FloorSource;
}

const SEEDED: Omit<CityFloor, 'source'> = {
  weddingDay: 42500,
  nikahDay: 40000,
  engagementDay: 35000,
  ceremonyDay: 30000,
  portraitSession: 25000,
  commercialDay: 25000,
  realEstateShoot: 2500,
};

const CITY_ASSOCIATION_MINIMUMS: Record<string, Partial<Omit<CityFloor, 'source'>>> = {};

export const CITY_FLOORS: Record<string, CityFloor> = Object.fromEntries(
  NETWORK_CITIES.map((city) => [
    city,
    {
      ...SEEDED,
      ...CITY_ASSOCIATION_MINIMUMS[city],
      source: CITY_ASSOCIATION_MINIMUMS[city] ? ('association-minimum' as FloorSource) : ('first-supplier' as FloorSource),
    },
  ]),
);

const FLOOR_UNITS: Record<FloorKey, string> = {
  weddingDay: 'day',
  nikahDay: 'day',
  engagementDay: 'day',
  ceremonyDay: 'day',
  portraitSession: 'session',
  commercialDay: 'day',
  realEstateShoot: 'shoot',
};

const FLOOR_RULES: Array<[RegExp, FloorKey, string?]> = [
  [/Wedding|Mehndi|Walima|Baraat/i, 'weddingDay'],
  [/Nikah/i, 'nikahDay'],
  [/Engagement/i, 'engagementDay'],
  [/Birthday|Aqiqa/i, 'ceremonyDay'],
  [/Real estate/i, 'realEstateShoot'],
  [/Destination|Adventure/i, 'portraitSession', 'Travel is quoted separately by the desk.'],
  [/Corporate|Brand|Conference|Commercial/i, 'commercialDay'],
];

export function cityFloorLine(occasion: string, city: string): string | null {
  const floor = CITY_FLOORS[city];
  if (!floor) return null;
  const rule = FLOOR_RULES.find(([re]) => re.test(occasion));
  const key: FloorKey = rule ? rule[1] : 'portraitSession';
  const setter =
    floor.source === 'association-minimum'
      ? 'the city minimum set by the partner association'
      : "the founding studio's published rates — today's lowest available";
  const base = `From PKR ${floor[key].toLocaleString('en-PK')} per ${FLOOR_UNITS[key]} in ${city} — ${setter}. Any actual quote will be higher.`;
  return rule?.[2] ? `${base} ${rule[2]}` : base;
}
```

---

## What Changed Under Your Ruling

**Floor provenance chain (G5-clean):** every number traces to a specific line in [packageOptions.ts](file:///c:/Users/Asif/alveenasstudio/src/lib/packageOptions.ts#L447-L505) (Bronze base × event multiplier), cross-confirmed by [RecommendationConfig.ts](file:///c:/Users/Asif/alveenasstudio/src/config/RecommendationConfig.ts#L84) and [PropertyMarketingContent.ts](file:///c:/Users/Asif/alveenasstudio/src/content/PropertyMarketingContent.ts#L39). Nothing invented; nothing desk-computed — the spec forbids the *matcher* from computing quotes (§4.2), but these are static published rates rendered as **absolute lower bounds with the "any actual quote will be higher" framing**.

**Three-tier override design:** seeded desk rates → `CITY_ASSOCIATION_MINIMUMS` overrides (empty until associations publish) → renderer announces *who set the floor* ("founding studio's published rates" vs "partner association minimum"). This satisfies §1.5's "floors vary city to city" structurally before the numbers arrive.

**Supplier seeding:** Alveena's [suppliers.ts](file:///c:/Users/Asif/alveenasstudio/src/data/suppliers.ts#L115) entry gets `fromRatePKR: 25000` — her profile upgrades from "Rate advised on enquiry" to a real floor line; Rana Azaz and Sobia Mughal stay unset (no invented rates for others).

⚠️ **Preview hygiene for Match.tsx:** the city-grid block now has three competing previews. **Accept only the newest one** (occasion-aware `cityFloorLine(occasion, city)`); discard the two earlier city-grid previews. The other pending previews (day-table, EI triggers, whatsapp.ts, App.tsx, SiteFooter.tsx, package.json) remain current — accept those as-is.

---

