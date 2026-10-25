/*
 * Puppeteer E2E orchestrator (w9).
 *
 * Two layers, one runner:
 *   1. UI journeys driven against the REAL built app (vite build → static
 *      serve with SPA fallback): home, programmatic long-tail landing,
 *      talent directory → profile, the /match two-stage intake flow
 *      (Stage 2 forced via a women-only portion → women_only_reassurance
 *      trigger), and /join-guild (guild form → WhatsApp panel).
 *   2. Module journeys bundled with esbuild (--bundle --platform=browser
 *      --format=iife) and injected into the live page via addScriptTag;
 *      Puppeteer evaluates window.__e2e.{deskJourney,supplierJourney,
 *      postEventJourney,slugs}() — the wave-4 laws re-proved in-browser.
 *
 * Evidence: screenshots + e2e-results.json + e2e-run.log under
 * docs/traceability/wave-4/evidence/. Exit 0 iff every check passes.
 */
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const DIST = path.join(ROOT, 'dist');
const CACHE = path.join(ROOT, 'node_modules', '.cache');
const EVID = path.join(ROOT, 'docs', 'traceability', 'wave-4', 'evidence');
const HARNESS_TS = path.join(HERE, 'harness.ts');
const HARNESS_IIFE = path.join(CACHE, 'e2e-harness.iife.js');
const PORT = 4673;
const BASE = `http://127.0.0.1:${PORT}`;

mkdirSync(CACHE, { recursive: true });
mkdirSync(EVID, { recursive: true });

/* ---------- helpers ---------- */

const logLines = [];
function log(line) {
  logLines.push(line);
  console.log(line);
}

/** Crash-resilient: flush partial evidence after each journey. */
function flushEvidence() {
  try {
    writeFileSync(path.join(EVID, 'e2e-run.log'), logLines.join('\n') + '\n');
    writeFileSync(
      path.join(EVID, 'e2e-results.json'),
      JSON.stringify({ startedAt: logLines[0], journeys }, null, 2),
    );
  } catch {
    /* best-effort */
  }
}

function run(cmd, args, opts = {}) {
  execFileSync(cmd, args, { cwd: ROOT, stdio: 'inherit', ...opts });
}

/** Tiny static file server with SPA fallback (any unknown path → index.html). */
function serveStatic(distDir, port) {
  const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.txt': 'text/plain; charset=utf-8',
    '.xml': 'application/xml',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.map': 'application/json',
    '.webmanifest': 'application/manifest+json',
  };
  const server = createServer((req, res) => {
    try {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.normalize(path.join(distDir, urlPath));
      if (!filePath.startsWith(distDir)) {
        res.writeHead(403).end('forbidden');
        return;
      }
      if (urlPath.endsWith('/') || !path.extname(filePath)) {
        filePath = path.join(distDir, urlPath, 'index.html');
      }
      if (!existsSync(filePath)) filePath = path.join(distDir, 'index.html'); // SPA fallback
      const body = readFileSync(filePath);
      res.writeHead(200, {
        'content-type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
        'cache-control': 'no-store',
      });
      res.end(body);
    } catch (err) {
      res.writeHead(500).end(String(err));
    }
  });
  server.listen(port, '127.0.0.1');
  return server;
}

/** In-page: set a value on a React-controlled input/textarea (native setter + events). */
async function setReactValue(page, selector, value) {
  await page.evaluate(
    (sel, val) => {
      const el = document.querySelector(sel);
      if (!el) throw new Error('element not found: ' + sel);
      const proto = el instanceof HTMLTextAreaElement
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
      setter.call(el, val);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    },
    selector,
    value,
  );
}

/** In-page: click the plain button whose trimmed text equals `text`. */
async function clickButtonByText(page, text) {
  const ok = await page.evaluate((t) => {
    const btn = [...document.querySelectorAll('button')].find(
      (b) => b.textContent.trim() === t,
    );
    if (!btn) return false;
    btn.click();
    return true;
  }, text);
  if (!ok) throw new Error(`button with text "${text}" not found`);
}

/** In-page: open a shadcn/Radix select by its trigger aria-label. */
async function openRadixSelect(page, ariaLabel) {
  const ok = await page.evaluate((label) => {
    const trigger = document.querySelector(`[aria-label="${label}"]`);
    if (!trigger) return false;
    trigger.click();
    return true;
  }, ariaLabel);
  if (!ok) throw new Error(`select trigger "${ariaLabel}" not found`);
}

/** In-page: click the rendered Radix option whose trimmed text equals `text`. */
async function clickRadixOption(page, text) {
  await page.waitForFunction(
    () => document.querySelectorAll('[role="option"]').length > 0,
    { timeout: 5000 },
  );
  const ok = await page.evaluate((t) => {
    const opt = [...document.querySelectorAll('[role="option"]')].find(
      (o) => o.textContent.trim() === t,
    );
    if (!opt) return false;
    opt.click();
    return true;
  }, text);
  if (!ok) throw new Error(`option "${text}" not found`);
}

/** Screenshot a JourneyResult into the evidence dir as a rendered report page. */
async function shootJourney(page, journey, shotName) {
  const rows = journey.checks
    .map((c) => `${c.pass ? 'PASS' : 'FAIL'}  ${c.name}${c.detail ? `  — ${c.detail}` : ''}`)
    .join('\n');
  await page.setContent(
    `<!doctype html><html><body style="font-family:ui-monospace,monospace;background:#ffffff;color:#111;padding:28px">
     <h1 style="font-size:20px">${journey.name}</h1>
     <pre style="font-size:13px;line-height:1.7;white-space:pre-wrap">${rows}</pre>
     <p style="font-size:14px"><b>${journey.passed} passed, ${journey.failed} failed</b></p>
     </body></html>`,
    { waitUntil: 'load' },
  );
  await page.screenshot({ path: path.join(EVID, shotName), fullPage: true });
}

/* ---------- main ---------- */

async function main() {
  log(`[e2e] start ${new Date().toISOString()}`);

  // 1. Bundle the module-journey harness to an IIFE.
  log('[e2e] bundling harness (esbuild IIFE)…');
  run(process.execPath, [
    'node_modules/esbuild/bin/esbuild',
    HARNESS_TS,
    '--bundle',
    '--platform=browser',
    '--format=iife',
    `--outfile=${HARNESS_IIFE}`,
  ]);

  // 2. Build the real app.
  log('[e2e] building app (vite build)…');
  run(process.execPath, ['node_modules/vite/bin/vite.js', 'build']);

  // 3. Serve dist + launch Chrome.
  const server = serveStatic(DIST, PORT);
  await new Promise((resolve) => server.once('listening', resolve));
  log(`[e2e] serving ${DIST} at ${BASE}`);
  log('[e2e] launching Chrome…');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });
  log('[e2e] Chrome launched');
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(String(err)));

  const journeys = []; // { name, checks:[{name,pass,detail?}], passed, failed }

  const assert = (ok, msg) => {
    if (!ok) throw new Error(msg);
  };
  const text = () => page.evaluate(() => document.body.innerText);

  /** Run one async UI journey; every check() appends a result. Never throws. */
  async function recordJourney(name, body) {
    log(`[e2e] starting ${name}…`);
    const checks = [];
    const t0 = Date.now();
    try {
      await body((n, pass, detail) => checks.push({ name: n, pass, detail }));
    } catch (err) {
      checks.push({ name: 'journey completed without throwing', pass: false, detail: String(err) });
    }
    const passed = checks.filter((c) => c.pass).length;
    const failed = checks.length - passed;
    for (const c of checks) {
      log(`  ${c.pass ? 'PASS' : 'FAIL'}  [${name}] ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
    }
    log(`[e2e] ${name}: ${passed} passed, ${failed} failed (${Date.now() - t0}ms)`);
    journeys.push({ name, checks, passed, failed });
  }

  try {
    /* ---- UI journey: home ---- */
    await recordJourney('ui:home', async (check) => {
      await page.goto(`${BASE}/`, { waitUntil: 'networkidle2' });
      check('root renders', await page.evaluate(() => (document.querySelector('#root')?.children.length ?? 0) > 0));
      check('hero h1 present', await page.evaluate(() => !!document.querySelector('h1')));
      await page.screenshot({ path: path.join(EVID, 'e2e-home.png') });
    });

    /* ---- UI journey: curated long-tail landing ---- */
    await recordJourney('ui:longtail-curated', async (check) => {
      await page.goto(`${BASE}/lahore-wedding-photographer`, { waitUntil: 'networkidle2' });
      const h1 = await page.evaluate(() => document.querySelector('h1')?.textContent?.trim() ?? '');
      check('landing renders an h1', h1.length > 0, h1.slice(0, 60));
      check('h1 mentions Lahore', /lahore/i.test(h1), h1.slice(0, 60));
      await page.screenshot({ path: path.join(EVID, 'e2e-longtail-lahore.png') });
    });

    /* ---- UI journey: talent directory → profile ---- */
    await recordJourney('ui:talent', async (check) => {
      await page.goto(`${BASE}/talent`, { waitUntil: 'networkidle2' });
      const dirText = await text();
      check('directory lists Alveena', dirText.includes('Alveena'));
      await page.screenshot({ path: path.join(EVID, 'e2e-talent-directory.png') });
      await page.goto(`${BASE}/talent/alveena`, { waitUntil: 'networkidle2' });
      const h1 = await page.evaluate(() => document.querySelector('h1')?.textContent?.trim() ?? '');
      check('profile h1 names Alveena', /alveena/i.test(h1), h1.slice(0, 60));
      await page.screenshot({ path: path.join(EVID, 'e2e-talent-profile.png') });
    });

    /* ---- UI journey: programmatic long-tail slugs (from the harness bundle) ---- */
    await recordJourney('ui:longtail-programmatic', async (check) => {
      await page.goto(`${BASE}/`, { waitUntil: 'networkidle2' });
      await page.addScriptTag({ path: HARNESS_IIFE });
      const slugs = await page.evaluate(() => window.__e2e.slugs());
      check('long-tail slugs generated', Array.isArray(slugs.longTail) && slugs.longTail.length === 3, slugs.longTail.join(', '));
      for (const raw of slugs.longTail) {
        const slug = raw.replace(/^\/+/, ''); // registry slugs carry a leading slash — never double it
        await page.goto(`${BASE}/${slug}`, { waitUntil: 'networkidle2' });
        const h1 = await page.evaluate(() => document.querySelector('h1')?.textContent?.trim() ?? '');
        check(`landing /${slug} renders its landing h1`, h1.length > 0 && !/^404\b/.test(h1), h1.slice(0, 60));
      }
      await page.screenshot({ path: path.join(EVID, 'e2e-longtail-programmatic.png') });
    });

    /* ---- UI journey: /match two-stage intake (women-only portion forces Stage 2) ---- */
    await recordJourney('ui:match-two-stage', async (check) => {
      await page.goto(`${BASE}/match`, { waitUntil: 'networkidle2' });

      await page.select('#occasion', 'WEDDING_ARC'); // seeds Mehndi/Baraat/Walima day labels
      await page.select('#city', 'Lahore');
      await setReactValue(page, '#day-date-0', '2026-10-09');
      await setReactValue(page, '#day-date-1', '2026-10-10');
      await setReactValue(page, '#day-date-2', '2026-10-11');

      // Add a portion on day 1 and mark it women-only → women_only_reassurance trigger.
      await clickButtonByText(page, 'Add portion');
      await setReactValue(page, 'input[placeholder^="Portion 1"]', 'Ladies mehndi');
      await page.evaluate(() => {
        const input = [...document.querySelectorAll('input[placeholder^="Portion 1"]')][0];
        const cb = input.closest('div').querySelector('input[type="checkbox"]');
        if (!cb) throw new Error('women-only checkbox not found');
        cb.click();
      });
      await page.screenshot({ path: path.join(EVID, 'e2e-match-stage1.png') });

      await clickButtonByText(page, 'Continue');
      await page.waitForSelector('#decisionMaker', { timeout: 8000 });
      check('Stage 2 opens on women-only trigger', true);

      await page.select('#decisionMaker', 'mother');
      await setReactValue(page, '#contextBrief', 'Ammi will host the ladies mehndi — photography crew must be women-only for that portion.');
      await setReactValue(page, '#adjacentFamilyEvents', "A cousin's walima two days before");
      await page.screenshot({ path: path.join(EVID, 'e2e-match-stage2.png') });

      await clickButtonByText(page, 'Compile my brief');
      await page.waitForFunction(
        () => document.body.innerText.includes('Your brief is ready.'),
        { timeout: 8000 },
      );
      check('brief result panel renders', true);
      const href = await page.evaluate(() => document.querySelector('a[href^="https://wa.me"]')?.href ?? '');
      check('WhatsApp CTA present', href.startsWith('https://wa.me/'), href.slice(0, 48));
      check('brief shows city + women-only routing', (await text()).includes('women-only'));
      await page.screenshot({ path: path.join(EVID, 'e2e-match-brief.png'), fullPage: true });
    });

    /* ---- UI journey: /join-guild §12 talent gateway wizard → WhatsApp panel ---- */
    await recordJourney('ui:join-guild', async (check) => {
      await page.goto(`${BASE}/join-guild`, { waitUntil: 'networkidle2' });

      // Step 1: work mode — a Card, not a <button>, so click via data-testid.
      await page.evaluate(() => document.querySelector('[data-testid="mode-individual_crew"]')?.click());
      await page.waitForFunction(
        () => !!document.querySelector('[data-testid="craft-lead_photographer"]'),
        { timeout: 5000 },
      );
      await clickButtonByText(page, 'Lead photographer'); // craft chip (exact-text button)

      const next = () => clickButtonByText(page, 'Continue');
      await next(); // → step 2: path promise (informational)
      await next(); // → step 3: essentials
      await setReactValue(page, '#name', 'Ayesha Khan (E2E)');
      await openRadixSelect(page, 'City you are based in');
      await clickRadixOption(page, 'Lahore');
      await setReactValue(page, '#phone', '0300 1234567');
      await next(); // → step 4: capacity + working area
      await clickButtonByText(page, 'Lahore'); // work-cities chip (exact-text button)
      await clickButtonByText(page, 'Islamabad');
      await clickButtonByText(page, 'Full-time'); // availability chip
      await page.screenshot({ path: path.join(EVID, 'e2e-join-guild-form.png'), fullPage: true });
      await next(); // → step 5: craft questions
      await setReactValue(page, '#kit', 'Sony A7III + two lenses');
      await page.evaluate(() => {
        const lbl = [...document.querySelectorAll('label')].find(
          (l) => l.querySelector('input[type="checkbox"]') && /women/i.test(l.textContent),
        );
        lbl?.querySelector('input')?.click();
      });
      await next(); // → step 6: money
      await next(); // → step 7: referrals
      await next(); // → step 8: review
      await page.evaluate(() => document.querySelector('[data-testid="join-submit"]')?.click());
      await page.waitForFunction(
        () => document.body.innerText.includes('Your brief is ready.'),
        { timeout: 8000 },
      );
      check('honest WhatsApp result panel renders (§8)', true);
      const href = await page.evaluate(
        () => document.querySelector('[data-testid="send-whatsapp"]')?.href ?? '',
      );
      check('Send on WhatsApp CTA present', href.startsWith('https://wa.me/'), href.slice(0, 48));
      await page.screenshot({ path: path.join(EVID, 'e2e-join-guild-submitted.png'), fullPage: true });
    });

    /* ---- Module journeys: wave-4 laws re-proved in-browser ---- */
    log('[e2e] evaluating module journeys in-browser…');
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle2' });
    await page.addScriptTag({ path: HARNESS_IIFE });

    const moduleResults = await page.evaluate(() => ({
      desk: window.__e2e.deskJourney(),
      supplier: window.__e2e.supplierJourney(),
      postEvent: window.__e2e.postEventJourney(),
    }));
    for (const [key, name, shot] of [
      ['desk', 'module:desk-journal (operator logging)', 'e2e-desk-journey.png'],
      ['supplier', 'module:supplier-operations', 'e2e-supplier-journey.png'],
      ['postEvent', 'module:post-event-resolution', 'e2e-postevent-journey.png'],
    ]) {
      const j = moduleResults[key];
      journeys.push(j);
      for (const c of j.checks) {
        log(`  ${c.pass ? 'PASS' : 'FAIL'}  [${name}] ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
      }
      log(`[e2e] ${name}: ${j.passed} passed, ${j.failed} failed`);
      await shootJourney(page, j, shot);
    }
    flushEvidence();
  } finally {
    await browser.close();
    server.close();
  }

  if (pageErrors.length > 0) {
    log(`[e2e] WARNING: ${pageErrors.length} uncaught page error(s):`);
    for (const e of pageErrors) log(`  pageerror: ${e}`);
  }

  // 4. Evidence.
  const totals = journeys.reduce(
    (acc, j) => ({ passed: acc.passed + j.passed, failed: acc.failed + j.failed }),
    { passed: 0, failed: 0 },
  );
  const verdict = totals.failed === 0 && pageErrors.length === 0 ? 'PASS' : 'FAIL';
  writeFileSync(
    path.join(EVID, 'e2e-results.json'),
    JSON.stringify({ startedAt: logLines[0], verdict, totals, pageErrors, journeys }, null, 2),
  );
  logLines.push('');
  logLines.push(`[e2e] TOTAL: ${totals.passed} passed, ${totals.failed} failed, ${pageErrors.length} page error(s)`);
  logLines.push(`[e2e] VERDICT: ${verdict}`);
  writeFileSync(path.join(EVID, 'e2e-run.log'), logLines.join('\n') + '\n');
  log(`[e2e] TOTAL: ${totals.passed} passed, ${totals.failed} failed, ${pageErrors.length} page error(s)`);
  log(`[e2e] VERDICT: ${verdict}`);
  log(`[e2e] evidence → ${EVID}`);

  if (verdict !== 'PASS') process.exit(1);
}

main().catch((err) => {
  console.error('[e2e] runner crashed:', err);
  logLines.push(`[e2e] runner crashed: ${err && err.stack ? err.stack : err}`);
  flushEvidence();
  process.exit(1);
});

// Surface silent deaths: log + flush anything uncaught, then die loudly.
process.on('uncaughtException', (err) => {
  logLines.push(`[e2e] uncaughtException: ${err && err.stack ? err.stack : err}`);
  flushEvidence();
  process.exit(1);
});
process.on('unhandledRejection', (reason) => {
  logLines.push(`[e2e] unhandledRejection: ${reason && reason.stack ? reason.stack : reason}`);
  flushEvidence();
  process.exit(1);
});
