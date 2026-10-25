#!/usr/bin/env node
/**
 * Build-time sitemap generator.
 *
 * Combines:
 *  1. The hand-curated "evergreen" entries — every live static route in
 *     App.tsx (home, institutional pages, city pillars).
 *  2. Supplier profile pages from src/data/suppliers.ts, so the sitemap
 *     grows automatically as the desk accredits new members.
 *  3. The programmatic long-tail expansion from src/lib/keywordGraph.ts
 *     (city × event × modifier).
 *
 * Redirect-only routes (old persona/partnership/dignitas/hub paths) are
 * deliberately excluded: they 301 via <Navigate> and must not be listed
 * as indexable URLs.
 *
 * Run: `node scripts/generate-sitemap.mjs` (or `npm run sitemap:generate`)
 * The output is written to public/sitemap.xml + public/robots.txt.
 */

import { build } from 'esbuild';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SITE = 'https://photo-studio.online';

// Evergreen URLs — live static routes only.
const EVERGREEN = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  // Institutional layer — the network desk
  { loc: '/talent', priority: '1.0', changefreq: 'daily' },
  { loc: '/join-guild', priority: '0.9', changefreq: 'weekly' },
  { loc: '/match', priority: '0.9', changefreq: 'weekly' },
  // Strategic revenue & audience expansions
  { loc: '/pricing', priority: '0.9', changefreq: 'weekly' },
  { loc: '/overseas', priority: '0.9', changefreq: 'weekly' },
  { loc: '/partners', priority: '0.8', changefreq: 'monthly' },
  // Institutional charters & governance
  { loc: '/about', priority: '0.8', changefreq: 'monthly' },
  { loc: '/trust', priority: '0.8', changefreq: 'monthly' },
  { loc: '/terms', priority: '0.7', changefreq: 'monthly' },
  { loc: '/vendor-terms', priority: '0.5', changefreq: 'monthly' },
  { loc: '/privacy', priority: '0.7', changefreq: 'monthly' },
  // City landing pages (static routes in App.tsx — kept out of the keyword graph)
  { loc: '/lahore-wedding-photographer', priority: '0.9', changefreq: 'monthly' },
  { loc: '/islamabad-wedding-photographer', priority: '0.9', changefreq: 'monthly' },
  { loc: '/rawalpindi-wedding-photographer', priority: '0.9', changefreq: 'monthly' },
  { loc: '/sialkot-wedding-photographer', priority: '0.9', changefreq: 'monthly' },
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
  return `  <url><loc>${SITE}${loc}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
}

async function main() {
  const [{ buildAllLandings }, { activeSuppliers }] = await Promise.all([
    loadTsModule('src/lib/keywordGraph.ts'),
    loadTsModule('src/data/suppliers.ts'),
  ]);
  const landings = buildAllLandings();

  // Supplier profile pages — derived from the registry.
  const profileEntries = activeSuppliers().map((s) => ({
    loc: `/talent/${s.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
  }));

  const seen = new Set();
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>',
                 '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];

  for (const e of [...EVERGREEN, ...profileEntries]) {
    if (seen.has(e.loc)) continue;
    seen.add(e.loc);
    lines.push(urlEntry(e.loc, e.priority, e.changefreq));
  }

  for (const d of landings) {
    if (seen.has(d.slug)) continue;
    seen.add(d.slug);
    lines.push(urlEntry(d.slug, priorityFor(d), changefreqFor(d)));
  }

  // Urdu twins — only pages with written Urdu copy (mirrors URDU_READY in src/i18n).
  const { URDU_READY } = await loadTsModule('src/i18n/index.ts');
  const urReady = [...seen].filter((loc) =>
    URDU_READY.some((r) => (typeof r === 'string' ? r === loc : r.test(loc))),
  );
  for (const loc of urReady) {
    lines.push(urlEntry(loc === '/' ? '/ur' : `/ur${loc}`, '0.8', 'weekly'));
  }

  lines.push('</urlset>');

  const outPath = join(ROOT, 'public/sitemap.xml');
  writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');
  console.log(`✓ sitemap.xml written with ${seen.size} URLs (${landings.length} programmatic, ${EVERGREEN.length} evergreen, ${profileEntries.length} supplier profiles)`);

  // Emit robots.txt from the same SITE base so the Sitemap: directive
  // can never drift away from the actual sitemap location.
  const robots = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /package-builder',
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
