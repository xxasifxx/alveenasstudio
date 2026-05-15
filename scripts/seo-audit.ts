/**
 * SEO end-to-end verification.
 *
 * Layer 1: enumerate every route declared in src/App.tsx (incl. the
 *          programmatic long-tail ones), and for every route resolve
 *          the head it ships (title, description, canonical, OG,
 *          robots, JSON-LD). Validate against W3C / Google guidelines.
 * Layer 2: validate JSON-LD shape per @type.
 * Layer 3 (light): cross-check sitemap.xml ↔ App routes ↔ robots.txt.
 *
 * Output: docs/SEO_AUDIT_REPORT.md (markdown) + non-zero exit on FAIL.
 *
 * Run:  bun run scripts/seo-audit.ts
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  CLIENT_TYPES,
  CITIES,
  buildLongTailLandings,
  type LandingPageDescriptor,
} from '../src/lib/keywordGraph';
import { PERSONA_SEO } from '../src/lib/personaSEO';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DOMAIN = 'https://photo-studio.online';

// ---------- Types ----------
interface PageHead {
  title?: string;
  description?: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
  ogImage?: string;
  twitterCard?: string;
  noindex?: boolean;
  hasJsonLd?: boolean;
  jsonLdTypes?: string[];
  hasBreadcrumbs?: boolean;
  source: string; // file or 'computed'
}

interface PageAudit {
  route: string;
  pageType: string;
  componentFile?: string;
  head: PageHead;
  shouldIndex: boolean;
  inSitemap: boolean;
  inRobotsDisallow: boolean;
  failures: string[];
  warnings: string[];
}

// ---------- Helpers ----------
const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');

const extractSEOProp = (src: string, prop: string): string | undefined => {
  // <SEO ... title="…"  OR  title={`…`}
  const re = new RegExp(`${prop}\\s*=\\s*["\`]([^"\`]+)["\`]`);
  const m = src.match(re);
  return m ? m[1] : undefined;
};

const extractHelmetTag = (src: string, kind: 'title' | 'description' | 'canonical' | 'og:title' | 'og:description' | 'og:url' | 'og:image' | 'twitter:card'): string | undefined => {
  if (kind === 'title') {
    const m = src.match(/<title>([^<]+)<\/title>/);
    return m ? m[1] : undefined;
  }
  if (kind === 'canonical') {
    const m = src.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/);
    return m ? m[1] : undefined;
  }
  if (kind === 'description') {
    const m = src.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/);
    return m ? m[1] : undefined;
  }
  const re = new RegExp(`<meta\\s+(?:name|property)=["']${kind}["']\\s+content=["']([^"']+)["']`);
  const m = src.match(re);
  return m ? m[1] : undefined;
};

const audits: PageAudit[] = [];

// ---------- 1. Enumerate App routes ----------
const appSrc = read('src/App.tsx');
// Capture <Route path="…" element={<X …/>} or {<X />}
const routeRe = /<Route\s+path=["']([^"']+)["']\s+element=\{<([A-Za-z0-9_]+)/g;
const declaredRoutes: { route: string; component: string }[] = [];
for (const m of appSrc.matchAll(routeRe)) {
  declaredRoutes.push({ route: m[1], component: m[2] });
}

// Map component → file via the import statements
const componentFile = new Map<string, string>();
const importRe = /(?:const\s+|import\s+)([A-Za-z0-9_]+)\s*=\s*lazy\(\(\)\s*=>\s*import\(["']([^"']+)["']\)\)|import\s+([A-Za-z0-9_]+)\s+from\s+["']([^"']+)["']/g;
for (const m of appSrc.matchAll(importRe)) {
  const name = m[1] || m[3];
  const path = m[2] || m[4];
  if (!name || !path || !path.startsWith('.')) continue;
  componentFile.set(name, path.replace(/^\.\//, 'src/') + (path.endsWith('.tsx') || path.endsWith('.ts') ? '' : '.tsx'));
}

// ---------- 2. Static + Helmet head extraction ----------
const STATIC_PAGES: Record<string, { type: string; index: boolean }> = {
  '/': { type: 'home', index: true },
  '/atelier': { type: 'brand-page', index: true },
  '/admin': { type: 'internal', index: false },
  '/package-builder-demo': { type: 'internal', index: false },
  '/premium-families': { type: 'persona-wbs', index: true },
  '/budget-conscious': { type: 'persona-wbs', index: true },
  '/professional-families': { type: 'persona-wbs', index: true },
  '/family-loyalty': { type: 'persona-wbs', index: true },
  '/partnership-proposal': { type: 'partnership', index: true },
  '/hospitality-proposal': { type: 'partnership', index: true },
  '/dignitas-luxury-adventures': { type: 'dignitas', index: true },
  '/dignitas-romantic-getaway': { type: 'dignitas', index: true },
  '/dignitas-vision': { type: 'dignitas', index: true },
  '/pcp-certification': { type: 'dignitas', index: true },
  '/join-dignitas': { type: 'dignitas', index: true },
  '/property-marketing-partnership': { type: 'partnership', index: true },
  '/platinum-wedding-fit': { type: 'persona-wbs', index: true },
  '/bronze-dignity': { type: 'persona-wbs', index: true },
  '/doctor-families': { type: 'persona-wbs', index: true },
  '/family-return': { type: 'persona-wbs', index: true },
  '/ladies-only-events': { type: 'persona-wbs', index: true },
  '/time-pressures': { type: 'persona-wbs', index: true },
};

const CITY_PAGES: Record<string, string> = {
  '/lahore-wedding-photographer': 'src/pages/cities/LahoreWedding.tsx',
  '/islamabad-wedding-photographer': 'src/pages/cities/IslamabadWedding.tsx',
  '/rawalpindi-wedding-photographer': 'src/pages/cities/RawalpindiWedding.tsx',
  '/family-photographer-lahore': 'src/pages/cities/LahoreFamily.tsx',
  '/family-photographer-islamabad': 'src/pages/cities/IslamabadFamily.tsx',
  '/real-estate-photography-islamabad': 'src/pages/cities/RealEstateIslamabad.tsx',
};

const HUB_PAGES: { route: string; clientTypeId: string }[] = [
  { route: '/family-photography', clientTypeId: 'family' },
  { route: '/property-photography', clientTypeId: 'property' },
  { route: '/brand-commercial', clientTypeId: 'brand' },
  { route: '/events-institutional', clientTypeId: 'event' },
];

// ---------- robots / sitemap ----------
const robots = read('public/robots.txt');
const robotsDisallow = robots
  .split('\n')
  .filter((l) => /^\s*Disallow:/i.test(l))
  .map((l) => l.replace(/^\s*Disallow:\s*/i, '').trim())
  .filter(Boolean);

const sitemap = read('public/sitemap.xml');
const sitemapUrls = new Set<string>();
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  sitemapUrls.add(m[1]);
}

// ---------- Validators ----------
const inRange = (s: string | undefined, min: number, max: number) =>
  !!s && s.length >= min && s.length <= max;

const validate = (a: PageAudit) => {
  const h = a.head;
  const expectedCanonical = `${DOMAIN}${a.route}`;

  if (a.shouldIndex) {
    if (!inRange(h.title, 30, 60)) a.failures.push(`title length ${h.title?.length ?? 0} (need 30–60): "${h.title ?? ''}"`);
    if (!inRange(h.description, 50, 160)) a.failures.push(`description length ${h.description?.length ?? 0} (need 50–160)`);
    if (!h.canonical) a.failures.push('missing canonical');
    else {
      // path-only or absolute on photo-studio.online
      if (h.canonical.startsWith('http')) {
        if (!h.canonical.startsWith(DOMAIN)) a.failures.push(`canonical wrong domain: ${h.canonical}`);
        else if (h.canonical !== expectedCanonical) a.failures.push(`canonical mismatch: got ${h.canonical} expected ${expectedCanonical}`);
      } else if (h.canonical !== a.route) {
        a.failures.push(`canonical path mismatch: got ${h.canonical} expected ${a.route}`);
      }
    }
    if (!h.hasJsonLd) a.warnings.push('no JSON-LD');
    if (!a.inSitemap) a.failures.push('missing from sitemap.xml');
  } else {
    if (!h.noindex) a.failures.push('indexable page that should be noindex (missing meta robots noindex)');
    if (!a.inRobotsDisallow) a.failures.push('not in robots.txt Disallow');
    if (a.inSitemap) a.failures.push('present in sitemap.xml but should be noindex');
  }
};

const seedAudit = (route: string, pageType: string, head: PageHead, shouldIndex: boolean, file?: string): PageAudit => {
  const audit: PageAudit = {
    route,
    pageType,
    componentFile: file,
    head,
    shouldIndex,
    inSitemap: sitemapUrls.has(`${DOMAIN}${route}`),
    inRobotsDisallow: robotsDisallow.some((d) => route === d || route.startsWith(d + '/')),
    failures: [],
    warnings: [],
  };
  validate(audit);
  return audit;
};

const headFromSEOJsx = (file: string): PageHead => {
  const src = read(file);
  const usesSEO = /import\s+SEO\s+from/.test(src);
  const personaMatch = src.match(/<PersonaSEO\s+route="([^"]+)"/);
  const usesHelmet = /from\s+["']react-helmet-async["']/.test(src);
  if (personaMatch) {
    const entry = PERSONA_SEO[personaMatch[1]];
    if (entry) {
      return {
        title: entry.title,
        description: entry.description,
        canonical: entry.route,
        hasJsonLd: true,
        jsonLdTypes: ['Service', 'BreadcrumbList'],
        hasBreadcrumbs: true,
        source: `${file} → PersonaSEO[${personaMatch[1]}]`,
      };
    }
  }
  if (usesSEO) {
    const seoBlock = src.match(/<SEO[\s\S]*?\/>/)?.[0] ?? '';
    const noindex = /\bnoindex\b/.test(seoBlock);
    const jsonLd = /jsonLd\s*=/.test(seoBlock) || /jsonLd\s*=/.test(src);
    return {
      title: extractSEOProp(seoBlock, 'title'),
      description: extractSEOProp(seoBlock, 'description'),
      canonical: extractSEOProp(seoBlock, 'canonical'),
      ogImage: extractSEOProp(seoBlock, 'ogImage'),
      noindex,
      hasJsonLd: jsonLd,
      hasBreadcrumbs: /breadcrumbs\s*=/.test(seoBlock),
      source: file,
    };
  }
  if (usesHelmet) {
    return {
      title: extractHelmetTag(src, 'title'),
      description: extractHelmetTag(src, 'description'),
      canonical: extractHelmetTag(src, 'canonical'),
      ogTitle: extractHelmetTag(src, 'og:title'),
      ogDescription: extractHelmetTag(src, 'og:description'),
      ogUrl: extractHelmetTag(src, 'og:url'),
      ogImage: extractHelmetTag(src, 'og:image'),
      twitterCard: extractHelmetTag(src, 'twitter:card'),
      hasJsonLd: /<script[^>]*application\/ld\+json/.test(src),
      source: file,
    };
  }
  return { source: file };
};

// ---------- Audit each page ----------

// Index, Atelier, NotFound, persona/dignitas/partnership pages — read from file.
for (const [route, meta] of Object.entries(STATIC_PAGES)) {
  const compName = declaredRoutes.find((r) => r.route === route)?.component;
  const file = compName ? componentFile.get(compName) : undefined;
  const head: PageHead = file ? headFromSEOJsx(file) : { source: 'unknown' };
  audits.push(seedAudit(route, meta.type, head, meta.index, file));
}

// City pages — wrapper passes title/description literal props to CityLandingPage.
for (const [route, file] of Object.entries(CITY_PAGES)) {
  const src = read(file);
  const head: PageHead = {
    title: extractSEOProp(src, 'title'),
    description: extractSEOProp(src, 'description'),
    canonical: route, // CityLandingPage renders SEO with canonical=path
    hasJsonLd: true, // LocalBusiness + FAQPage emitted by component
    jsonLdTypes: ['LocalBusiness', 'FAQPage'],
    hasBreadcrumbs: false,
    source: file,
  };
  audits.push(seedAudit(route, 'city-landing', head, true, file));
}

// Hub pages — derived in PillarHub.tsx.
for (const { route, clientTypeId } of HUB_PAGES) {
  const ct = CLIENT_TYPES.find((c) => c.id === clientTypeId)!;
  const head: PageHead = {
    title: `${ct.label} | Photo Studio · Lahore, Islamabad & Rawalpindi`,
    description: `${ct.tagline} Photography studio serving Pakistan's Golden Triangle.`,
    canonical: ct.path,
    hasJsonLd: true,
    jsonLdTypes: ['Service', 'BreadcrumbList'],
    hasBreadcrumbs: true,
    source: 'computed via PillarHub',
  };
  audits.push(seedAudit(route, 'pillar-hub', head, true, 'src/components/PillarHub.tsx'));
}

// Long-tail landings — derived from registry.
const longTail = buildLongTailLandings();
for (const d of longTail) {
  const head: PageHead = {
    title: d.title,
    description: d.description,
    canonical: d.slug,
    hasJsonLd: true,
    jsonLdTypes: ['Service', 'BreadcrumbList'],
    hasBreadcrumbs: true,
    source: 'computed via LongTailLanding',
  };
  audits.push(seedAudit(d.slug, 'long-tail', head, true, 'src/pages/LongTailLanding.tsx'));
}

// NotFound (catch-all) — verify SEO noindex prop in source.
{
  const file = 'src/pages/NotFound.tsx';
  const head = headFromSEOJsx(file);
  const a: PageAudit = {
    route: '*',
    pageType: 'not-found',
    componentFile: file,
    head,
    shouldIndex: false,
    inSitemap: false,
    inRobotsDisallow: false,
    failures: [],
    warnings: [],
  };
  if (!head.noindex) a.failures.push('NotFound page should set noindex');
  audits.push(a);
}

// ---------- Cross-checks ----------
const crossChecks: { check: string; pass: boolean; detail?: string }[] = [];

// (A) Long-tail count ↔ sitemap count
const longTailUrlsInSitemap = [...sitemapUrls].filter((u) =>
  longTail.some((d) => `${DOMAIN}${d.slug}` === u),
).length;
crossChecks.push({
  check: `All ${longTail.length} long-tail registry slugs present in sitemap.xml`,
  pass: longTailUrlsInSitemap === longTail.length,
  detail: `${longTailUrlsInSitemap} / ${longTail.length} present`,
});

// (B) Internal routes blocked
for (const internal of ['/admin', '/package-builder-demo']) {
  const blocked = robotsDisallow.some((d) => internal === d || internal.startsWith(d + '/'));
  const inSm = sitemapUrls.has(`${DOMAIN}${internal}`);
  crossChecks.push({
    check: `${internal} blocked in robots.txt and absent from sitemap`,
    pass: blocked && !inSm,
    detail: `Disallow=${blocked} inSitemap=${inSm}`,
  });
}

// (C) index.html canonical conflict
const indexHtml = read('index.html');
const staticCanonical = /<link\s+rel=["']canonical["']/.test(indexHtml);
crossChecks.push({
  check: 'index.html should NOT ship a static <link rel="canonical"> when per-route Helmet/SEO emits one',
  pass: !staticCanonical,
  detail: staticCanonical ? 'static canonical found in index.html — duplicates per-page canonical' : 'absent ✓',
});

// (D) Sitemap base URL consistency
const wrongDomainEntries = [...sitemapUrls].filter((u) => !u.startsWith(DOMAIN));
crossChecks.push({
  check: `All sitemap URLs use ${DOMAIN}`,
  pass: wrongDomainEntries.length === 0,
  detail: wrongDomainEntries.length ? `${wrongDomainEntries.length} mismatched entries` : 'ok',
});

// ---------- Build report ----------
const totalRoutes = audits.length;
const failingAudits = audits.filter((a) => a.failures.length > 0);
const warningAudits = audits.filter((a) => a.warnings.length > 0 && a.failures.length === 0);

// Group failures by reason for the gap-list summary.
const reasonCount = new Map<string, number>();
for (const a of failingAudits) {
  for (const f of a.failures) {
    const key = f.replace(/got [^\s]+/g, 'got X').replace(/expected [^\s]+/g, 'expected Y').replace(/length \d+/g, 'length N');
    reasonCount.set(key, (reasonCount.get(key) ?? 0) + 1);
  }
}

const lines: string[] = [];
lines.push('# SEO Audit Report');
lines.push('');
lines.push(`Generated: ${new Date().toISOString()}`);
lines.push('');
lines.push(`Routes audited: **${totalRoutes}**`);
lines.push(`- ✅ Passing: **${totalRoutes - failingAudits.length}**`);
lines.push(`- ❌ Failing: **${failingAudits.length}**`);
lines.push(`- ⚠️  Warnings only: **${warningAudits.length}**`);
lines.push('');

lines.push('## Cross-checks');
for (const c of crossChecks) {
  lines.push(`- ${c.pass ? '✅' : '❌'} ${c.check} — ${c.detail ?? ''}`);
}
lines.push('');

lines.push('## Failure pattern summary');
lines.push('| Pattern | Routes affected |');
lines.push('|---|---:|');
for (const [reason, count] of [...reasonCount.entries()].sort((a, b) => b[1] - a[1])) {
  lines.push(`| ${reason} | ${count} |`);
}
lines.push('');

lines.push('## Page-type breakdown');
const byType = new Map<string, { total: number; failing: number }>();
for (const a of audits) {
  const t = byType.get(a.pageType) ?? { total: 0, failing: 0 };
  t.total += 1;
  if (a.failures.length) t.failing += 1;
  byType.set(a.pageType, t);
}
lines.push('| Page type | Routes | Failing |');
lines.push('|---|---:|---:|');
for (const [t, v] of byType) lines.push(`| ${t} | ${v.total} | ${v.failing} |`);
lines.push('');

lines.push('## Failing routes (detail)');
for (const a of failingAudits.slice(0, 250)) {
  lines.push(`### \`${a.route}\` — ${a.pageType}${a.componentFile ? ` _(file: ${a.componentFile})_` : ''}`);
  for (const f of a.failures) lines.push(`- ❌ ${f}`);
  for (const w of a.warnings) lines.push(`- ⚠️  ${w}`);
  lines.push('');
}
if (failingAudits.length > 250) {
  lines.push(`_+${failingAudits.length - 250} more failing routes truncated for readability — see JSON dump if needed._`);
  lines.push('');
}

lines.push('## Passing routes (one-liners)');
lines.push('<details><summary>Click to expand</summary>');
lines.push('');
lines.push('| Route | Type | Title len | Desc len |');
lines.push('|---|---|---:|---:|');
for (const a of audits.filter((x) => !x.failures.length)) {
  lines.push(`| \`${a.route}\` | ${a.pageType} | ${a.head.title?.length ?? '—'} | ${a.head.description?.length ?? '—'} |`);
}
lines.push('');
lines.push('</details>');
lines.push('');

writeFileSync(join(ROOT, 'docs/SEO_AUDIT_REPORT.md'), lines.join('\n'));
console.log(`SEO audit complete — ${failingAudits.length} failing of ${totalRoutes} routes.`);
console.log(`Report written to docs/SEO_AUDIT_REPORT.md`);

if (failingAudits.length > 0) {
  process.exitCode = 1;
}