#!/usr/bin/env node
/**
 * Build-time sitemap generator.
 *
 * Combines:
 *  1. The hand-curated "evergreen" entries (existing public/sitemap.xml entries
 *     that are not produced by the keyword graph — partnership pages, atelier,
 *     persona landings, etc.).
 *  2. The programmatic long-tail expansion from src/lib/keywordGraph.ts
 *     (city × event × modifier).
 *
 * Run: `node scripts/generate-sitemap.mjs`
 * The output is written to public/sitemap.xml.
 *
 * NOTE: We dynamically import the TS source via tsx-less ESM-friendly trick:
 * we transpile on the fly using the project's existing TypeScript by
 * delegating to `tsx` if present, otherwise we ship a JSON fallback.
 * To keep this dependency-free we re-implement the expansion in pure JS using
 * a small shared JSON manifest emitted next to keywordGraph.ts.
 *
 * Implementation choice: import the .ts module via a child `tsx` invocation
 * is brittle in CI; instead we read the manifest by spawning Vite-compiled
 * code through node --experimental-strip-types when available, falling back
 * to a static list parsed from the .ts source via a minimal regex.
 *
 * To avoid all of that, we instead require the caller to have already run
 * the Vite build OR we do a quick eval using esbuild (already a Vite dep).
 */

import { build } from 'esbuild';
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SITE = 'https://photo-studio.online';
const TODAY = new Date().toISOString().slice(0, 10);

// Evergreen URLs preserved across regenerations. These are pages that exist
// in the React app independent of the keyword graph.
const EVERGREEN = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  { loc: '/property-marketing-partnership', priority: '0.85', changefreq: 'monthly' },
  { loc: '/family-photography', priority: '0.9', changefreq: 'weekly' },
  { loc: '/property-photography', priority: '0.9', changefreq: 'weekly' },
  { loc: '/brand-commercial', priority: '0.9', changefreq: 'weekly' },
  { loc: '/events-institutional', priority: '0.9', changefreq: 'weekly' },
  { loc: '/partnership-proposal', priority: '0.7', changefreq: 'monthly' },
  { loc: '/hospitality-proposal', priority: '0.7', changefreq: 'monthly' },
  { loc: '/dignitas-luxury-adventures', priority: '0.7', changefreq: 'monthly' },
  { loc: '/dignitas-romantic-getaway', priority: '0.7', changefreq: 'monthly' },
  { loc: '/dignitas-vision', priority: '0.6', changefreq: 'monthly' },
  { loc: '/pcp-certification', priority: '0.6', changefreq: 'monthly' },
  // Institutional layer — the Accredited Talent Network
  { loc: '/talent', priority: '1.0', changefreq: 'daily' },
  { loc: '/ladies-only-crews', priority: '0.9', changefreq: 'weekly' },
  { loc: '/institute', priority: '0.8', changefreq: 'monthly' },
  { loc: '/join-guild', priority: '0.8', changefreq: 'weekly' },
  { loc: '/atelier', priority: '0.6', changefreq: 'monthly' },
];

/** Bundle a TS module into a temp ESM file using esbuild, then import it. */
async function loadTsModule(relPath) {
  const out = join(tmpdir(), `mod-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`);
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

function priorityFor(d) {
  if (d.modifierId) return '0.65';
  if (d.cityId && d.eventId) return '0.8';
  return '0.9';
}

function changefreqFor(d) {
  if (d.modifierId) return 'monthly';
  return 'weekly';
}

function urlEntry(loc, priority, changefreq) {
  return `  <url><loc>${SITE}${loc}</loc><lastmod>${TODAY}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
}

async function main() {
  const [{ buildAllLandings }, { PERSONA_SEO }] = await Promise.all([
    loadTsModule('src/lib/keywordGraph.ts'),
    loadTsModule('src/lib/personaSEO.ts'),
  ]);
  const landings = buildAllLandings();

  // Auto-derive persona/WBS entries from the shared SEO registry so a single
  // edit to personaSEO.ts updates both head meta and the sitemap.
  const personaEntries = Object.values(PERSONA_SEO).map((p) => ({
    loc: p.route,
    priority: '0.75',
    changefreq: 'monthly',
  }));

  const seen = new Set();
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>',
                 '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];

  for (const e of [...EVERGREEN, ...personaEntries]) {
    if (seen.has(e.loc)) continue;
    seen.add(e.loc);
    lines.push(urlEntry(e.loc, e.priority, e.changefreq));
  }

  for (const d of landings) {
    if (seen.has(d.slug)) continue;
    seen.add(d.slug);
    lines.push(urlEntry(d.slug, priorityFor(d), changefreqFor(d)));
  }

  lines.push('</urlset>');

  const outPath = join(ROOT, 'public/sitemap.xml');
  writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');
  console.log(`✓ sitemap.xml written with ${seen.size} URLs (${landings.length} programmatic, ${EVERGREEN.length} evergreen, ${personaEntries.length} persona)`);

  // Emit robots.txt from the same SITE base so the Sitemap: directive
  // can never drift away from the actual sitemap location.
  const robots = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /package-builder-demo',
    '',
    '# Sitemap',
    `Sitemap: ${SITE}/sitemap.xml`,
    '',
    'Crawl-delay: 1',
    '',
    'User-agent: SemrushBot',
    'Disallow: /',
    '',
    'User-agent: AhrefsBot',
    'Disallow: /',
    '',
  ].join('\n');
  writeFileSync(join(ROOT, 'public/robots.txt'), robots, 'utf8');
  console.log(`✓ robots.txt written (Sitemap: ${SITE}/sitemap.xml)`);
}

main().catch((err) => {
  console.error('sitemap generation failed:', err);
  process.exit(1);
});