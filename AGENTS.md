# Architecture rules

- Urdu lives at `/ur/...`: language is detected once per load in `src/i18n`, and the router mounts with basename `/ur`, so internal links need no changes. Why: one route table serves both languages.
- Copy is co-located as `copy({ en, ur })` with `ur` typed to `en`'s shape. Why: a missing Urdu line is a type error.
- Pages join Urdu by being listed in `URDU_READY`; unlisted pages render English under `/ur`, noindexed, with a notice. Why: no half-translated pages in search.
- `npm run verify:urdu` (in `verify:all`) blocks Devanagari and banned Hindi/officialese words. Why: keeps the register conversational.
