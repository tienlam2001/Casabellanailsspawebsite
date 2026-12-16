#!/usr/bin/env node
/**
 * Post-build pre-renderer.
 *
 * Loads each public route of the built SPA (dist/) in headless Chromium and writes the rendered
 * DOM back to dist/ as static HTML, so title/meta/H1/content/JSON-LD are present without
 * JavaScript. Every third-party request (Firestore, the NailPOS REST menu, Facebook, Maps, fonts, ...)
 * is blocked, so snapshots are deterministic and use the baked data (src/data/nailposMenu.json for
 * prices, refreshed by `npm run sync:menu` before the build). The client still boots with
 * createRoot (not hydrateRoot), replaces #root and then loads live data in the browser.
 *
 * Layout (Cloudflare Pages serves /foo from foo.html):
 *   /            -> dist/index.html
 *   /contact     -> dist/contact.html
 *   anything else (blog posts, admin, 404s) -> dist/app-shell.html via dist/_redirects
 *
 * Usage: npm run build && npm run prerender   (or: npm run build:prod)
 * Env:   CHROME_PATH=/path/to/chrome  (optional)
 */
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { copyFile, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { PRERENDER_ROUTES } from '../src/constants/routes.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SHELL_NAME = 'app-shell.html';
const VIEWPORT = { width: 1440, height: 900 };
const NAV_TIMEOUT_MS = 30_000;
const SETTLE_MS = 500;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
};

const fail = (message) => {
  console.error(`\n[prerender] ERROR: ${message}`);
  process.exit(1);
};

const routeToFile = (route) => (route === '/' ? 'index.html' : `${route.replace(/^\/+|\/+$/g, '')}.html`);

const resolveChromePath = () => {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  if (existsSync('/opt/google/chrome/chrome')) return '/opt/google/chrome/chrome';
  return undefined; // let playwright-core use its default browser
};

/** Tiny static server for dist/ with SPA fallback to the original (pre-snapshot) shell. */
const startServer = (shellHtml) =>
  new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      const sendShell = () => {
        res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store' });
        res.end(shellHtml);
      };
      try {
        const { pathname } = new URL(req.url, 'http://localhost');
        const decoded = decodeURIComponent(pathname);
        // Always serve the clean shell for documents, never a file written by a previous run.
        if (decoded === '/' || decoded.endsWith('.html')) return sendShell();
        const filePath = path.normalize(path.join(DIST, decoded));
        if (!filePath.startsWith(DIST + path.sep)) {
          res.writeHead(403).end();
          return undefined;
        }
        const info = await stat(filePath).catch(() => null);
        if (!info?.isFile()) return sendShell();
        const body = await readFile(filePath);
        res.writeHead(200, {
          'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
        });
        res.end(body);
      } catch (err) {
        res.writeHead(500).end(String(err));
      }
      return undefined;
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });

/** Runs inside the page: strip runtime-only DOM so the snapshot is clean and boot-safe. */
const cleanDom = ({ shellScriptSrcs }) => {
  // Explicit opt-outs and any open modal / popup.
  document
    .querySelectorAll('[data-prerender-skip], .modal-backdrop, [role="dialog"], [aria-modal="true"]')
    .forEach((el) => el.remove());

  // Scripts injected at runtime (e.g. the Meta Pixel's fbevents.js loader, or anything the
  // Firebase SDK adds). The inline pixel snippet in the shell re-injects it on load, so leaving
  // it would load it twice. Only the shell's own scripts (the app bundle etc.) survive.
  document.querySelectorAll('script[src]').forEach((el) => {
    if (!shellScriptSrcs.includes(el.getAttribute('src'))) el.remove();
  });

  // Frames/scripts the Firebase SDK may inject into <head>/<body>. (Content <img>s served from
  // firebasestorage are deliberately kept.)
  document
    .querySelectorAll(
      'script[src*="firebase"], script[src*="googleapis"], iframe[src*="firebase"], iframe[src*="googleapis"]'
    )
    .forEach((el) => {
      if (!shellScriptSrcs.includes(el.getAttribute('src'))) el.remove();
    });

  // Embedded third-party frames never belong in a snapshot.
  document.querySelectorAll('iframe').forEach((el) => el.remove());

  // Keep the Google Fonts stylesheet non-blocking even if its onload fired during render.
  document.querySelectorAll('head > link[href*="fonts.googleapis.com/css"]').forEach((el) => {
    el.setAttribute('rel', 'preload');
    el.setAttribute('as', 'style');
    el.setAttribute('onload', "this.onload=null;this.rel='stylesheet'");
  });

  // One JSON-LD block per data-seo-id (keep the last, which is the most recent write).
  const seen = new Map();
  document.querySelectorAll('script[type="application/ld+json"][data-seo-id]').forEach((el) => {
    const id = el.dataset.seoId;
    seen.get(id)?.remove();
    seen.set(id, el);
  });

  // Scroll lock or other body state left behind by popups.
  document.body.style.removeProperty('overflow');
  if (!document.body.getAttribute('style')) document.body.removeAttribute('style');
};

const main = async () => {
  const shellPath = path.join(DIST, 'index.html');
  if (!existsSync(shellPath)) fail('dist/index.html not found. Run `vite build` first.');

  let shellHtml = await readFile(shellPath, 'utf8');
  const appShellPath = path.join(DIST, SHELL_NAME);
  if (/<div id="root">\s*<\/div>/.test(shellHtml)) {
    await copyFile(shellPath, appShellPath);
  } else if (existsSync(appShellPath)) {
    // dist/index.html was already pre-rendered by an earlier run; reuse the saved clean shell.
    console.warn('[prerender] dist/index.html is already a snapshot; using dist/app-shell.html as the shell.');
    shellHtml = await readFile(appShellPath, 'utf8');
  } else {
    fail('dist/index.html is not a clean SPA shell and no dist/app-shell.html exists. Re-run `vite build`.');
  }

  const shellScriptSrcs = [...shellHtml.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1]);
  const entryScript = shellScriptSrcs.find((src) => /^\/assets\/index-[^/]+\.js$/.test(src));
  const entryCss = shellHtml.match(/<link\b[^>]*href="(\/assets\/index-[^"]+\.css)"/)?.[1];
  if (!entryScript) fail('Could not find the /assets/index-*.js module script in the shell.');

  const server = await startServer(shellHtml);
  const origin = `http://127.0.0.1:${server.address().port}`;
  const executablePath = resolveChromePath();
  const browser = await chromium.launch({ executablePath, headless: true });
  const context = await browser.newContext({ viewport: VIEWPORT, serviceWorkers: 'block' });

  // Allow only the local server; abort Firestore, NailPOS, Facebook, Google Maps embeds,
  // Cloudflare Insights, fonts and any other third party.
  const blocked = new Map();
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith(origin) || url.startsWith('data:') || url.startsWith('blob:')) return route.continue();
    const host = new URL(url).host;
    const entry = blocked.get(host) || { count: 0, sample: url.slice(0, 100) };
    entry.count += 1;
    blocked.set(host, entry);
    return route.abort('blockedbyclient');
  });

  const snapshots = [];
  const warnings = [];
  try {
    for (const route of PRERENDER_ROUTES) {
      const page = await context.newPage();
      page.on('pageerror', (err) => warnings.push(`${route}: page error: ${err.message}`));
      try {
        await page.goto(`${origin}${route}`, { waitUntil: 'load', timeout: NAV_TIMEOUT_MS });
      } catch (err) {
        warnings.push(`${route}: load not reached (${err.message.split('\n')[0]})`);
      }

      await page.waitForFunction(
        (expected) => {
          const root = document.getElementById('root');
          const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
          return (
            Boolean(document.title) &&
            root?.children.length > 0 &&
            new URL(canonical, location.href).pathname === expected
          );
        },
        route,
        { timeout: NAV_TIMEOUT_MS }
      );
      // The canonical tag is set in an effect after the page commits, so an h1 (if the route has
      // one) is normally already present; allow a short grace period and report pages without one.
      await page.waitForSelector('#root h1', { timeout: 2_000 }).catch(() => {
        warnings.push(`${route}: page has no <h1>`);
      });

      // Remote requests are blocked, so the page settles on its baked/static data quickly.
      await page.waitForTimeout(SETTLE_MS);

      await page.evaluate(cleanDom, { shellScriptSrcs });
      const info = await page.evaluate(() => ({
        title: document.title,
        h1: document.querySelector('#root h1')?.textContent.trim().replace(/\s+/g, ' ') || '',
        h1Count: document.querySelectorAll('#root h1').length,
        ldJson: document.querySelectorAll('script[type="application/ld+json"]').length,
        html: `<!doctype html>\n${document.documentElement.outerHTML}`,
      }));
      await page.close();

      const count = (needle) => info.html.split(needle).length - 1;
      if (count(`src="${entryScript}"`) !== 1) fail(`${route}: entry script ${entryScript} is not present exactly once.`);
      if (entryCss && count(`href="${entryCss}"`) !== 1) fail(`${route}: entry CSS ${entryCss} is not present exactly once.`);
      if (/<iframe\b/i.test(info.html)) fail(`${route}: snapshot still contains an <iframe>.`);

      if (/<script\b[^>]*\bsrc="[^"]*(firebase|googleapis)/i.test(info.html)) {
        fail(`${route}: snapshot still contains a Firebase/googleapis <script>.`);
      }

      if (info.h1Count !== 1) warnings.push(`${route}: expected exactly one <h1>, found ${info.h1Count}`);

      snapshots.push({ route, file: routeToFile(route), ...info });
    }
  } finally {
    await browser.close();
    server.close();
  }

  // Write only after every route rendered, so a failed run leaves no half-snapshotted dist/.
  for (const snap of snapshots) {
    await writeFile(path.join(DIST, snap.file), snap.html, 'utf8');
  }
  // Scoped rewrites only. A catch-all `/*` rewrite on Cloudflare Pages overrides real files
  // and loops on the .html -> extensionless 308, so unknown paths use Pages' SPA fallback (index.html).
  const SHELL_PATH = `/${SHELL_NAME.replace(/\.html$/, '')}`;
  await writeFile(path.join(DIST, '_redirects'), `/blog/* ${SHELL_PATH} 200\n/admin/* ${SHELL_PATH} 200\n`, 'utf8');

  const rows = snapshots.map((s) => ({
    route: s.route,
    file: `dist/${s.file}`,
    bytes: Buffer.byteLength(s.html),
    title: s.title,
    h1: s.h1.length > 60 ? `${s.h1.slice(0, 57)}...` : s.h1,
    h1s: s.h1Count,
    'ld+json': s.ldJson,
  }));
  console.log(`\n[prerender] Chromium: ${executablePath || 'playwright default'}`);
  console.table(rows);
  console.log(`[prerender] dist/${SHELL_NAME} = clean SPA shell; dist/_redirects -> /blog/* and /admin/* rewrite to the shell`);
  if (blocked.size) {
    console.log('[prerender] blocked third-party requests:');
    blocked.forEach(({ count, sample }, host) => console.log(`  ${host} x${count}  e.g. ${sample}`));
  }
  if (warnings.length) {
    console.warn(`[prerender] warnings:\n  ${[...new Set(warnings)].join('\n  ')}`);
  }
};

main().catch((err) => fail(err?.stack || String(err)));
