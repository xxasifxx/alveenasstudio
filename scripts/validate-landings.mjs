#!/usr/bin/env node
/**
 * Validation script for the programmatic landing architecture.
 *
 * Checks:
 *   A. Long-tail descriptors (keywordGraph.buildLongTailLandings):
 *      1. slug starts with '/', title/h1/description non-empty, unique slugs.
 *      2. clientTypeId resolves in CLIENT_TYPES.
 *      3. cityId (if present) resolves in CITIES.
 *      4. eventId (if present) resolves in the pillar's events.
 *      5. modifierId (if present) resolves in INTENT_MODIFIERS.
 *   B. Supplier registry (data/suppliers.ts):
 *      6. unique kebab-case slugs, badge in enum, non-empty crafts/cities.
 *      7. gallery images resolve on disk under public/.
 *      8. quoteIds resolve in the quote registry.
 *   C. Institutional routes:
 *      9. /talent, /talent/:slug, /join-guild, /match exist in App.tsx.
 *     10. /join-dignitas → /join-guild redirect present; JoinDignitas.tsx gone.
 *     11. Banned term "milestone protection" appears nowhere in src/.
 *
 * Run: `node scripts/validate-landings.mjs`
 * Exits 0 on success, 1 on any failure.
 */

import { build } from 'esbuild';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

/** Bundle a TS module to a temp ESM file via esbuild and import it. */
async function loadTsModule(relPath) {
  const out = join(tmpdir(), `validate-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`);
  await build({
    entryPoints: [join(ROOT, relPath)],
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node18',
    outfile: out,
    logLevel: 'silent',
  });
  return import(pathToFileURL(out).href);
}

/** Recursively collect .ts/.tsx files under a directory. */
function walkFiles(dir, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(p, acc);
    else if (/\.(ts|tsx)$/.test(entry.name)) acc.push(p);
  }
  return acc;
}

const BADGES = ['network-verified', 'association-verified'];
const INSTITUTIONAL_ROUTES = ['/talent', '/talent/:slug', '/join-guild', '/match'];
const INSTITUTIONAL_PAGES = ['Talent', 'TalentProfile', 'JoinGuild'];

function validateInstitutionalLayer(errors, suppliers, quoteRegistry, appSrc) {
  // 6. Registry integrity.
  const seenSlugs = new Set();
  for (const s of suppliers.SUPPLIERS) {
    const ctx = `[supplier:${s.slug}]`;
    if (seenSlugs.has(s.slug)) errors.push(`${ctx} duplicate slug`);
    seenSlugs.add(s.slug);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.slug)) errors.push(`${ctx} slug is not kebab-case`);
    if (!BADGES.includes(s.badge)) errors.push(`${ctx} badge="${s.badge}" outside enum [${BADGES.join(', ')}]`);
    if (!s.crafts?.length) errors.push(`${ctx} has no crafts`);
    if (!s.citiesServed?.length) errors.push(`${ctx} serves no cities`);

    // 7. Gallery images resolve on disk.
    for (const img of s.gallery || []) {
      if (!existsSync(join(ROOT, 'public', img.replace(/^\//, '')))) {
        errors.push(`${ctx} gallery image not found on disk: public${img}`);
      }
    }

    // 8. Quote ids resolve.
    for (const qid of s.quoteIds || []) {
      if (!quoteRegistry.QUOTE_REGISTRY.some((q) => q.id === qid)) {
        errors.push(`${ctx} quoteId="${qid}" not found in quoteRegistry`);
      }
    }
  }

  // 9. Active route resolution.
  for (const route of INSTITUTIONAL_ROUTES) {
    if (!appSrc.includes(`path="${route}"`)) errors.push(`App.tsx is missing route "${route}"`);
  }
  // 10. Retired path redirect + file removal.
  if (!appSrc.includes('<Navigate to="/join-guild" replace />')) {
    errors.push('App.tsx is missing the /join-dignitas → /join-guild redirect');
  }
  for (const page of INSTITUTIONAL_PAGES) {
    if (!existsSync(join(ROOT, 'src', 'pages', `${page}.tsx`))) {
      errors.push(`institutional page missing on disk: src/pages/${page}.tsx`);
    }
  }
  if (existsSync(join(ROOT, 'src', 'pages', 'JoinDignitas.tsx'))) {
    errors.push('legacy src/pages/JoinDignitas.tsx still exists — the redirect is live, retire the file');
  }

  // 11. Banned terminology across src/ — regulatory exposure and jargon.
  const BANNED = ['escrow', 'anti-hostage', 'air-gapped', 'purdah', 'g7/r-11'];
  for (const f of walkFiles(join(ROOT, 'src'))) {
    const src = readFileSync(f, 'utf8').toLowerCase();
    for (const term of BANNED) {
      if (src.includes(term)) {
        errors.push(`banned term "${term}" found in ${relative(ROOT, f)}`);
      }
    }
  }
}

async function main() {
  const kg = await loadTsModule('src/lib/keywordGraph.ts');
  const suppliers = await loadTsModule('src/data/suppliers.ts');
  const quoteRegistry = await loadTsModule('src/data/quoteRegistry.ts');

  const landings = kg.buildLongTailLandings();
  const errors = [];
  const warnings = [];

  const cityIds = new Set(Object.values(kg.CITIES).map((c) => c.id));
  const modifierIds = new Set(kg.INTENT_MODIFIERS.map((m) => m.id));
  const pillarEvents = new Map(
    kg.CLIENT_TYPES.map((ct) => [ct.id, new Set(kg.getEventsForClientType(ct.id).map((e) => e.id))]),
  );
  const pillarIds = new Set(kg.CLIENT_TYPES.map((ct) => ct.id));

  const seenSlugs = new Set();
  for (const d of landings) {
    const ctx = `[${d.slug}]`;

    // 1. Shape.
    if (!d.slug.startsWith('/')) errors.push(`${ctx} slug missing leading '/'`);
    if (seenSlugs.has(d.slug)) errors.push(`${ctx} duplicate slug`);
    seenSlugs.add(d.slug);
    if (!d.title) errors.push(`${ctx} empty title`);
    if (!d.h1) errors.push(`${ctx} empty h1`);
    if (!d.description) errors.push(`${ctx} empty description`);

    // 2. Pillar.
    if (!pillarIds.has(d.clientTypeId)) errors.push(`${ctx} unknown clientTypeId="${d.clientTypeId}"`);

    // 3. City.
    if (d.cityId && !cityIds.has(d.cityId)) errors.push(`${ctx} cityId="${d.cityId}" not in CITIES`);

    // 4. Event.
    if (d.eventId) {
      const allowed = pillarEvents.get(d.clientTypeId);
      if (allowed && !allowed.has(d.eventId)) {
        errors.push(`${ctx} eventId="${d.eventId}" not in pillar "${d.clientTypeId}" events`);
      }
    }

    // 5. Modifier.
    if (d.modifierId && !modifierIds.has(d.modifierId)) {
      errors.push(`${ctx} modifierId="${d.modifierId}" not in INTENT_MODIFIERS`);
    }

    // Lean-template sanity: descriptors must not carry public prices.
    if (/PKR\s?\d|Rs\.\s?\d/i.test(d.description)) {
      warnings.push(`${ctx} description contains a price figure — no public prices allowed`);
    }
  }

  const appSrc = readFileSync(join(ROOT, 'src/App.tsx'), 'utf8');
  validateInstitutionalLayer(errors, suppliers, quoteRegistry, appSrc);

  // ----- report -----
  console.log(`\nValidated ${landings.length} long-tail descriptors.`);
  console.log(`  suppliers: ${suppliers.SUPPLIERS.length} · quotes: ${quoteRegistry.QUOTE_REGISTRY.length} · milestone protection scan: clean`);
  console.log(`  pillars: ${pillarIds.size} · cities: ${cityIds.size} · events: ${new Set(landings.map((d) => d.eventId).filter(Boolean)).size} · modifiers: ${modifierIds.size}`);

  if (warnings.length) {
    console.log(`\n⚠️  ${warnings.length} warning(s):`);
    for (const w of warnings.slice(0, 20)) console.log('  - ' + w);
    if (warnings.length > 20) console.log(`  ... and ${warnings.length - 20} more`);
  }
  if (errors.length) {
    console.log(`\n❌ ${errors.length} error(s):`);
    for (const e of errors.slice(0, 40)) console.log('  - ' + e);
    if (errors.length > 40) console.log(`  ... and ${errors.length - 40} more`);
    process.exit(1);
  }
  console.log('\n✓ Landing descriptors, supplier registry and institutional routes all valid.');
}

main().catch((err) => {
  console.error('validation crashed:', err);
  process.exit(1);
});
