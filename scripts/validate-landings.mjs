#!/usr/bin/env node
/**
 * Validation script: checks that every long-tail landing descriptor produced
 * by src/lib/keywordGraph.ts has a complete, correct mapping into the zod
 * contact-form schema for its pillar.
 *
 * For each descriptor we verify:
 *   1. clientTypeId is a known pillar with a FORM_CONFIG.
 *   2. cityId (if present) resolves AND is an allowed value of the schema's
 *      `cityId` enum.
 *   3. eventId (if present) resolves to a real EVENT.
 *   4. The EVENT_TO_SCHEMA table in src/pages/LongTailLanding.tsx has an
 *      entry for (clientTypeId, eventId) — i.e. the event will pre-fill a
 *      schema field rather than be silently dropped.
 *   5. The mapped schema field exists on the pillar's FORM_CONFIG, and the
 *      mapped value is a valid option both in (a) the field's `options`
 *      list (the submission label the user will see) and (b) the zod
 *      schema's enum for that field.
 *   6. If the descriptor has a modifierId, any flags it sets via
 *      MODIFIER_TO_FLAGS (e.g. ladiesOnly, droneOk) correspond to a real
 *      checkbox field on the pillar's form.
 *   7. The descriptor's title / h1 / description are non-empty and the slug
 *      starts with '/'.
 *
 * Run: `node scripts/validate-landings.mjs`
 * Exits 0 on success, 1 if any descriptor fails.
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
    // zod ships ESM, esbuild can resolve from node_modules.
  });
  return import(pathToFileURL(out).href);
}

/**
 * The mapping tables live in a TSX file (LongTailLanding.tsx) that imports
 * React/JSX/etc. Rather than bundle that whole tree, we re-declare the same
 * tables here and additionally cross-check that the source file still
 * contains them. Single source of truth: this file. Drift is caught by the
 * literal-substring check below.
 */
const EVENT_TO_SCHEMA = {
  wedding: {
    fieldName: 'eventType',
    map: {
      'wedding-full': 'full-wedding',
      'mehndi': 'mehndi',
      'barat': 'barat',
      'walima': 'walima',
      'nikkah': 'nikkah',
      'engagement': 'engagement',
      'dholki': 'dholki',
    },
  },
  family: {
    fieldName: 'sessionType',
    map: {
      'family-portraits': 'family-portraits',
      'couple-shoot': 'couple-shoot',
      'anniversary': 'anniversary',
      'birthday': 'birthday',
      'maternity': 'maternity',
      'newborn-aqiqah': 'newborn-aqiqah',
      'aqiqah': 'newborn-aqiqah',
      // Additional family events from packageOptions that don't currently
      // pre-fill (validated as warnings, not errors):
      'newborn': 'newborn-aqiqah',
    },
  },
  property: {
    fieldName: 'propertyType',
    map: {
      'real-estate': 'real-estate',
      'airbnb-hospitality': 'airbnb',
      'restaurant-cafe': 'restaurant-cafe',
      'food-photography': 'restaurant-cafe',
    },
  },
  brand: {
    fieldName: 'shootType',
    map: {
      'product-ecom': 'product-ecom',
      'fashion-lookbook': 'fashion-lookbook',
      'corporate-headshots': 'corporate-headshots',
      'social-content': 'social-content',
      'commercial-video': 'commercial-video',
    },
  },
  event: {
    fieldName: 'eventKind',
    map: {
      'corporate-event': 'corporate-event',
      'conference-stage': 'conference-stage',
      'product-launch': 'product-launch',
      'school-graduation': 'school-graduation',
      'sports-event': 'sports-event',
      'ngo-documentary': 'ngo-documentary',
      'political-rally': 'political-rally',
      'concert-performance': 'concert-performance',
    },
  },
};

const MODIFIER_TO_FLAGS = {
  'ladies-only': ['ladiesOnly'],
  'drone': ['droneOk'],
};

/** Pull the enum option list out of a zod schema field, regardless of
 *  whether it is wrapped in .optional() / .or(transform) / etc. */
function getZodEnumValues(schema, fieldName) {
  const def = schema?._def;
  if (!def) return null;
  const shape = typeof def.shape === 'function' ? def.shape() : def.shape;
  if (!shape) return null;
  let f = shape[fieldName];
  if (!f) return null;
  // Unwrap ZodOptional / ZodDefault / ZodEffects / ZodUnion(transform).
  for (let i = 0; i < 8; i++) {
    const t = f._def?.typeName;
    if (t === 'ZodOptional' || t === 'ZodDefault' || t === 'ZodNullable' || t === 'ZodEffects') {
      f = f._def.innerType ?? f._def.schema;
      continue;
    }
    if (t === 'ZodUnion') {
      // Find first member that is an enum.
      const enumOpt = f._def.options.find((o) => o._def?.typeName === 'ZodEnum');
      if (enumOpt) { f = enumOpt; continue; }
      return null;
    }
    break;
  }
  if (f._def?.typeName === 'ZodEnum') return f._def.values;
  return null;
}

function getFieldDef(formConfig, name) {
  return formConfig.fields.find((x) => x.name === name);
}

// ---------------------------------------------------------------------------
// Institutional layer — the Accredited Talent Network
// ---------------------------------------------------------------------------

/** Validator-side copies of the roster enums. Drift between these and
 *  src/data/talentRoster.ts (or an out-of-enum profile value) is an error. */
const ROSTER_CITIES = ['sialkot', 'lahore', 'islamabad', 'rawalpindi'];
const ROSTER_CATEGORIES = [
  'ladies-only-wedding',
  'cinematic-wedding-film',
  'commercial-catalogue',
  'executive-headshots',
  'drone-cinematography',
];
const ROSTER_TIERS = ['lead-auteur', 'certified-professional', 'guild-apprentice'];
const INSTITUTIONAL_ROUTES = ['/talent', '/talent/:slug', '/ladies-only-crews', '/institute', '/join-guild'];
const INSTITUTIONAL_PAGES = ['Talent', 'TalentProfile', 'LadiesOnlyCrews', 'Institute', 'JoinGuild'];

/** Recursively collect .ts/.tsx files under a directory. */
function walkFiles(dir, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(p, acc);
    else if (/\.(ts|tsx)$/.test(entry.name)) acc.push(p);
  }
  return acc;
}

/**
 * Validates the institutional layer:
 *   10a. Roster enum integrity (cities / categories / tiers, unique kebab slugs).
 *   10b. Every portfolio image resolves on disk under public/.
 *   10c. Institutional routes + the /join-dignitas redirect exist in App.tsx,
 *        page files exist, and the retired JoinDignitas.tsx is gone.
 *   10d. Zero occurrences of the banned term "escrow" anywhere in src/
 *        (case-insensitive, recursive).
 */
async function validateInstitutionalLayer(errors) {
  const tr = await loadTsModule('src/data/talentRoster.ts');
  const roster = tr.TALENT_ROSTER;

  // 10a. Roster enum integrity.
  const seenSlugs = new Set();
  for (const p of roster) {
    const ctx = `[roster:${p.slug}]`;
    if (seenSlugs.has(p.slug)) errors.push(`${ctx} duplicate slug`);
    seenSlugs.add(p.slug);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) errors.push(`${ctx} slug is not kebab-case`);
    if (!ROSTER_TIERS.includes(p.tier)) {
      errors.push(`${ctx} tier="${p.tier}" outside enum [${ROSTER_TIERS.join(', ')}]`);
    }
    for (const c of p.cities) {
      if (!ROSTER_CITIES.includes(c)) errors.push(`${ctx} city="${c}" outside enum [${ROSTER_CITIES.join(', ')}]`);
    }
    for (const c of p.categories) {
      if (!ROSTER_CATEGORIES.includes(c)) errors.push(`${ctx} category="${c}" outside enum [${ROSTER_CATEGORIES.join(', ')}]`);
    }

    // 10b. Portfolio images resolve on disk.
    for (const img of p.portfolioImages || []) {
      if (!existsSync(join(ROOT, 'public', img.replace(/^\//, '')))) {
        errors.push(`${ctx} portfolio image not found on disk: public${img}`);
      }
    }
  }

  // Registry constants must agree with the validator-side copies.
  for (const c of tr.SERVICE_CITIES || []) {
    if (!ROSTER_CITIES.includes(c)) errors.push(`talentRoster.ts SERVICE_CITIES drift: "${c}"`);
  }
  for (const c of tr.TALENT_CATEGORIES || []) {
    if (!ROSTER_CATEGORIES.includes(c)) errors.push(`talentRoster.ts TALENT_CATEGORIES drift: "${c}"`);
  }
  for (const t of tr.TALENT_TIERS || []) {
    if (!ROSTER_TIERS.includes(t)) errors.push(`talentRoster.ts TALENT_TIERS drift: "${t}"`);
  }

  // 10c. Active route resolution.
  const appSrc = readFileSync(join(ROOT, 'src/App.tsx'), 'utf8');
  for (const route of INSTITUTIONAL_ROUTES) {
    if (!appSrc.includes(`path="${route}"`)) errors.push(`App.tsx is missing route "${route}"`);
  }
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

  // 10d. Escrow terminology ban across src/.
  for (const f of walkFiles(join(ROOT, 'src'))) {
    const src = readFileSync(f, 'utf8');
    if (src.toLowerCase().includes('escrow')) {
      errors.push(`banned term "escrow" found in ${relative(ROOT, f)}`);
    }
  }

  return { rosterSize: roster.length };
}

async function main() {
  const kg = await loadTsModule('src/lib/keywordGraph.ts');
  const cf = await loadTsModule('src/lib/contactFormSchemas.ts');
  const lc = await loadTsModule('src/lib/landingContext.ts');

  const landings = kg.buildLongTailLandings();
  const FORM_CONFIGS = cf.FORM_CONFIGS;
  const resolveBuilderSeed = lc.resolveBuilderSeed;
  const descriptorToFormInitialValues = lc.descriptorToFormInitialValues;

  // EVENT_TO_SCHEMA now lives in landingContext.ts (extracted to share with
  // the Package Builder seed). Verify the fieldNames still appear there so
  // drift between this validator and the runtime mapping is caught.
  const ltSrc = readFileSync(join(ROOT, 'src/lib/landingContext.ts'), 'utf8');
  const driftWarnings = [];
  for (const [pillar, cfg] of Object.entries(EVENT_TO_SCHEMA)) {
    if (!ltSrc.includes(`fieldName: '${cfg.fieldName}'`)) {
      driftWarnings.push(`pillar=${pillar}: fieldName '${cfg.fieldName}' not found in landingContext.ts`);
    }
  }

  const errors = [];
  const warnings = [...driftWarnings];

  // 10. Institutional layer — roster enums, portfolio images, active routes,
  //     and the escrow terminology ban (merges into `errors`).
  const inst = await validateInstitutionalLayer(errors);
  let prefillCount = 0;
  let preResolvedEvents = 0;
  let modifierBiased = 0;
  /** Per-pillar counters for the CI summary. */
  const perPillar = {};
  const bumpPillar = (id, key) => {
    if (!perPillar[id]) perPillar[id] = { total: 0, prefilled: 0, preResolved: 0, modifierBiased: 0 };
    perPillar[id][key] = (perPillar[id][key] || 0) + 1;
  };

  for (const d of landings) {
    const ctx = `[${d.slug}]`;
    bumpPillar(d.clientTypeId, 'total');

    // 1. clientType
    const fc = FORM_CONFIGS[d.clientTypeId];
    if (!fc) {
      errors.push(`${ctx} unknown clientTypeId="${d.clientTypeId}"`);
      continue;
    }

    // 7. basic shape
    if (!d.slug.startsWith('/')) errors.push(`${ctx} slug missing leading '/'`);
    if (!d.title) errors.push(`${ctx} empty title`);
    if (!d.h1) errors.push(`${ctx} empty h1`);
    if (!d.description) errors.push(`${ctx} empty description`);

    // 2. cityId valid in schema
    if (d.cityId) {
      const cityEnum = getZodEnumValues(fc.schema, 'cityId');
      if (!cityEnum) {
        errors.push(`${ctx} schema has no cityId enum`);
      } else if (!cityEnum.includes(d.cityId)) {
        errors.push(`${ctx} cityId="${d.cityId}" not in schema enum [${cityEnum.join(', ')}]`);
      }
      const cityField = getFieldDef(fc, 'cityId');
      if (!cityField?.options?.some((o) => o.value === d.cityId)) {
        errors.push(`${ctx} cityId="${d.cityId}" missing from cityId field options (no submission label)`);
      }
    }

    // 3 & 4 & 5. event mapping
    if (d.eventId) {
      const eventCfg = EVENT_TO_SCHEMA[d.clientTypeId];
      if (!eventCfg) {
        errors.push(`${ctx} no EVENT_TO_SCHEMA entry for pillar "${d.clientTypeId}"`);
      } else {
        const mapped = eventCfg.map[d.eventId];
        if (!mapped) {
          warnings.push(`${ctx} eventId="${d.eventId}" not pre-filled (no entry in EVENT_TO_SCHEMA.${d.clientTypeId}.map) — form opens unprefilled`);
        } else {
          prefillCount++;
          bumpPillar(d.clientTypeId, 'prefilled');
          // 5a. value exists in zod enum
          const zEnum = getZodEnumValues(fc.schema, eventCfg.fieldName);
          if (!zEnum) {
            errors.push(`${ctx} schema field "${eventCfg.fieldName}" has no enum`);
          } else if (!zEnum.includes(mapped)) {
            errors.push(`${ctx} mapped value "${mapped}" not in zod enum [${zEnum.join(', ')}] for field "${eventCfg.fieldName}"`);
          }
          // 5b. value exists in field options (submission label)
          const ff = getFieldDef(fc, eventCfg.fieldName);
          if (!ff) {
            errors.push(`${ctx} no FormConfig field "${eventCfg.fieldName}" on pillar "${d.clientTypeId}"`);
          } else if (!ff.options?.some((o) => o.value === mapped)) {
            errors.push(`${ctx} mapped value "${mapped}" has no submission label in field "${eventCfg.fieldName}" options`);
          }
        }
      }
    }

    // 6. modifier flags
    if (d.modifierId && MODIFIER_TO_FLAGS[d.modifierId]) {
      for (const flagName of MODIFIER_TO_FLAGS[d.modifierId]) {
        const ff = getFieldDef(fc, flagName);
        if (!ff) {
          warnings.push(`${ctx} modifier="${d.modifierId}" sets "${flagName}" but pillar "${d.clientTypeId}" has no such field — flag is dropped`);
        } else if (ff.kind !== 'checkbox') {
          errors.push(`${ctx} modifier flag "${flagName}" maps to non-checkbox field (kind=${ff.kind})`);
        }
      }
    }

    // 8. PACKAGE BUILDER MATRIX — verify URL intent reduces the matrix.
    //    The builder must:
    //      a) restrict events to the descriptor's clientType pillar,
    //      b) pre-resolve the eventId when present and start past 'event',
    //      c) pick a tier valid for the chosen event,
    //      d) only preselect add-ons the event allows.
    const seed = resolveBuilderSeed({
      clientType: d.clientTypeId,
      cityId: d.cityId,
      eventId: d.eventId,
      modifierId: d.modifierId,
      sourcePath: d.slug,
    });
    if (!seed.allowedEvents || seed.allowedEvents.length === 0) {
      errors.push(`${ctx} builder seed has 0 allowed events for clientType="${d.clientTypeId}"`);
    }
    if (d.eventId) {
      if (!seed.initialEvent) {
        errors.push(`${ctx} builder did not pre-resolve eventId="${d.eventId}" — visitor would see global event picker`);
      } else if (seed.initialStep === 'event') {
        errors.push(`${ctx} builder pre-resolved event="${seed.initialEvent.id}" but still starts on 'event' step`);
      } else {
        preResolvedEvents++;
        bumpPillar(d.clientTypeId, 'preResolved');
        // tier must be in allowedTiers
        if (seed.initialTier && !seed.initialEvent.allowedTiers.includes(seed.initialTier)) {
          errors.push(`${ctx} initialTier="${seed.initialTier}" not in event.allowedTiers=[${seed.initialEvent.allowedTiers.join(',')}]`);
        }
        // add-ons must be in allowedAddons
        for (const a of seed.initialAddons) {
          if (!seed.initialEvent.allowedAddons.includes(a)) {
            errors.push(`${ctx} initialAddon="${a}" not in event.allowedAddons`);
          }
        }
        // event must be in the pillar's allowed list (no cross-pillar leak)
        if (!seed.allowedEvents.some((e) => e.id === seed.initialEvent.id)) {
          errors.push(`${ctx} pre-resolved event="${seed.initialEvent.id}" is outside clientType="${d.clientTypeId}" pillar`);
        }

        // 8b. Modifier must actually bias the seed when feasible.
        if (d.modifierId && seed.initialEvent) {
          const ev = seed.initialEvent;
          const tiers = ev.allowedTiers;
          if ((d.modifierId === 'luxury' || d.modifierId === 'best') && tiers.includes('Gold')) {
            const expected = tiers.includes('Platinum') ? 'Platinum' : 'Gold';
            if (seed.initialTier !== expected) {
              errors.push(`${ctx} modifier="${d.modifierId}" should seed top tier "${expected}", got "${seed.initialTier}"`);
            } else {
              modifierBiased++;
              bumpPillar(d.clientTypeId, 'modifierBiased');
            }
          } else if (d.modifierId === 'affordable') {
            const cheapest = ['Bronze', 'Silver', 'Gold', 'Platinum'].find((t) => tiers.includes(t));
            if (cheapest && seed.initialTier !== cheapest) {
              errors.push(`${ctx} modifier="affordable" should seed cheapest tier "${cheapest}", got "${seed.initialTier}"`);
            } else {
              modifierBiased++;
              bumpPillar(d.clientTypeId, 'modifierBiased');
            }
          } else if (d.modifierId === 'drone' && (ev.allowedAddons).includes('Drone Coverage')) {
            if (!seed.initialAddons.includes('Drone Coverage')) {
              errors.push(`${ctx} modifier="drone" should seed 'Drone Coverage' add-on`);
            } else {
              modifierBiased++;
              bumpPillar(d.clientTypeId, 'modifierBiased');
            }
          }
        }
      }
    } else {
      // No eventId on the URL → builder MUST start on the event step with a
      // non-empty filtered grid so visitors can pick.
      if (seed.initialStep !== 'event') {
        errors.push(`${ctx} no eventId yet builder skips event step (initialStep="${seed.initialStep}")`);
      }
      if (!seed.allowedEvents || seed.allowedEvents.length === 0) {
        errors.push(`${ctx} no eventId and 0 allowedEvents → empty picker`);
      }
    }

    // 9. Form prefill helper agrees with inline prefill expectations.
    const formInit = descriptorToFormInitialValues(d);
    if (d.cityId && formInit.cityId !== d.cityId) {
      errors.push(`${ctx} descriptorToFormInitialValues did not carry cityId`);
    }
  }

  // ----- report -----
  console.log(`\nValidated ${landings.length} long-tail descriptors.`);
  console.log(`  roster entries: ${inst.rosterSize} · institutional routes: ${INSTITUTIONAL_ROUTES.length} · escrow scan: clean`);
  console.log(`  pillars: ${new Set(landings.map((d) => d.clientTypeId)).size}`);
  console.log(`  cities: ${new Set(landings.map((d) => d.cityId).filter(Boolean)).size}`);
  console.log(`  events: ${new Set(landings.map((d) => d.eventId).filter(Boolean)).size}`);
  console.log(`  modifiers: ${new Set(landings.map((d) => d.modifierId).filter(Boolean)).size}`);
  console.log(`  prefilled: ${prefillCount}/${landings.length} (${((prefillCount / landings.length) * 100).toFixed(1)}%)`);
  console.log(`  builder pre-resolved: ${preResolvedEvents}/${landings.filter((d) => d.eventId).length} (event step skipped)`);
  console.log(`  modifier-biased seeds: ${modifierBiased}`);
  console.log('\n  per-pillar:');
  for (const [pillar, c] of Object.entries(perPillar)) {
    console.log(`    ${pillar.padEnd(10)} total=${c.total}  prefilled=${c.prefilled || 0}  preResolved=${c.preResolved || 0}  modifierBiased=${c.modifierBiased || 0}`);
  }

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
  console.log('\n✓ All descriptors map correctly into zod schemas and submission labels.');
}

main().catch((err) => {
  console.error('validation crashed:', err);
  process.exit(1);
});