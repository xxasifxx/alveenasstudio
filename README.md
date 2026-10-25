# Dignitas Media Group

A managed directory of Pakistani event studios, by Dignitas Media Group (Pvt) Ltd. Families browse studios, each with its own character. Every booking runs through Dignitas: estimate, secured scope, reconciled final quote. Funds are secured before capacity is reserved.

The repo began in Aug 2025 as a single-studio site for Alveena's Studio and was rebuilt in Sep 2026 into the managed directory. The full story, era by era: [docs/HISTORY.md](docs/HISTORY.md).

## Stack

Vite, React 18 SPA, TypeScript, Tailwind 3.4, shadcn/ui, react-router 6, framer-motion 12. Icons: lucide-react only.

## Development

```sh
npm i
npm run dev
```

## Quality gates

Before "done" on any structural, route or published-copy change:

```sh
npx.cmd tsc --noEmit -p tsconfig.app.json
npm.cmd run verify:all
npm.cmd run build
npm.cmd run sitemap:generate   # when routes change
```

`verify:all` runs the wave verification packs in `scripts/verify/` plus the Urdu checks. The same chain runs in CI on push and pull request.

## Urdu

Urdu lives at `/ur/...`. Language is detected once per load in `src/i18n`, and the router mounts with basename `/ur`, so internal links need no changes. Copy is co-located as `copy({ en, ur })`. Pages not yet in `URDU_READY` render English under `/ur`, noindexed, with a notice.

## Repo map

- `src/` application code. `src/lib/packageBuilder/` is the package builder engine; `src/data/suppliers.ts` holds studio data.
- `docs/` specifications, traceability and doctrine. Start at [docs/README.md](docs/README.md) for the era-organized index.
- `scripts/verify/` machine-checked product law, run by `verify:all`.
- `public/` static assets, generated sitemap.
- `.lovable/plan/` dated working plans, one per working session.

## Law

Precedence, highest first: the user's latest instruction in chat, then [AGENTS.md](AGENTS.md), then the [design doctrine](docs/design-doctrine.md). Brand truth, money copy and the keynote demo path live in AGENTS.md; read them before touching published copy.

## Lovable

The project still syncs with [Lovable](https://lovable.dev/projects/b38f4cdc-3048-423b-b532-96c769385a52); working sessions there produce the dated plans under `.lovable/plan/`.
