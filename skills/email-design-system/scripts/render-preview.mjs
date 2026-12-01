#!/usr/bin/env node
/**
 * render-preview.mjs
 * Renders full-height Desktop (680px), Mobile (390px), and optional Dark Mode PNG previews
 * using headless Chromium directly (no npm dependencies required if chromium/chrome is installed).
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

function parseArgs(argv) {
  const args = { positional: [] };
  const valueFlags = new Set(['out-dir', 'width', 'mobile-width']);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      if (valueFlags.has(key) && argv[i + 1] !== undefined && !argv[i + 1].startsWith('--')) {
        args[key] = argv[++i];
      } else {
        args[key] = true;
      }
    } else {
      args.positional.push(a);
    }
  }
  return args;
}

function injectIntoHead(html, snippet) {
  if (/<head[^>]*>/i.test(html)) {
    return html.replace(/<head([^>]*)>/i, `<head$1>\n${snippet}`);
  }
  return `${snippet}\n${html}`;
}

function prepareRenderHtml(rawHtml, baseDir, { dark = false, measure = false } = {}) {
  const baseHref = pathToFileURL(baseDir + path.sep).href;
  let html = injectIntoHead(rawHtml, `<base href="${baseHref}">`);

  if (dark) {
    // Emulate real @media (prefers-color-scheme: dark) rules rather than Chromium's fake auto-inversion
    html = html.replace(/@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)/gi, '@media all');
  }

  if (measure) {
    const measureScript = `<script>
      (function () {
        function recordHeight() {
          var h = Math.max(
            document.body ? document.body.scrollHeight : 0,
            document.documentElement ? document.documentElement.scrollHeight : 0
          );
          var meta = document.querySelector('meta[name="eds-measured-height"]');
          if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('name', 'eds-measured-height');
            (document.head || document.documentElement).appendChild(meta);
          }
          meta.setAttribute('content', String(Math.ceil(h)));
        }
        window.addEventListener('load', recordHeight);
        if (document.readyState === 'complete') recordHeight();
        else document.addEventListener('DOMContentLoaded', recordHeight);
      })();
    </script>`;
    html = /<\/body>/i.test(html)
      ? html.replace(/<\/body>/i, `${measureScript}\n</body>`)
      : `${html}\n${measureScript}`;
  }

  return html;
}

function measureFullHeight(browser, rawHtml, baseDir, width, dark, tmpDir) {
  const probeFile = path.join(tmpDir, `probe-${width}-${dark ? 'dark' : 'light'}.html`);
  fs.writeFileSync(probeFile, prepareRenderHtml(rawHtml, baseDir, { dark, measure: true }));
  try {
    const dom = execFileSync(
      browser,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--hide-scrollbars',
        `--window-size=${width},900`,
        '--virtual-time-budget=3000',
        '--dump-dom',
        pathToFileURL(probeFile).href
      ],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 16 * 1024 * 1024 }
    );
    const m =
      dom.match(/<meta\s+name="eds-measured-height"\s+content="(\d+)"/i) ||
      dom.match(/<meta\s+content="(\d+)"\s+name="eds-measured-height"/i);
    if (m) {
      const measured = parseInt(m[1], 10);
      if (Number.isFinite(measured) && measured > 0) {
        return Math.min(Math.max(measured + 24, 240), 14000);
      }
    }
  } catch {
    // Fall back to safe tall default if --dump-dom fails
  }
  return 1600;
}

function screenshot(browser, rawHtml, baseDir, outPath, width, dark, tmpDir) {
  const height = measureFullHeight(browser, rawHtml, baseDir, width, dark, tmpDir);
  const renderFile = path.join(tmpDir, `render-${width}-${dark ? 'dark' : 'light'}.html`);
  fs.writeFileSync(renderFile, prepareRenderHtml(rawHtml, baseDir, { dark, measure: false }));

  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--virtual-time-budget=3000',
    `--window-size=${width},${height}`,
    `--screenshot=${outPath}`,
    pathToFileURL(renderFile).href
  ];
  execFileSync(browser, args, { stdio: 'ignore' });
  return height;
}

const args = parseArgs(process.argv.slice(2));
const htmlFile = args.positional[0];
const includeMobile = Boolean(args.mobile);
const includeDark = Boolean(args.dark);
const desktopWidth = Number(args.width) || 680;
const mobileWidth = Number(args['mobile-width']) || 390;

if (!htmlFile) {
  console.error('Usage: node render-preview.mjs <email.html> [--mobile] [--dark] [--out-dir <dir>] [--width 680] [--mobile-width 390]');
  process.exit(1);
}

const absHtml = path.resolve(htmlFile);
if (!fs.existsSync(absHtml) || !fs.statSync(absHtml).isFile()) {
  console.error(`HTML file not found: ${absHtml}`);
  process.exit(1);
}

const browser = findBrowser();
if (!browser) {
  console.error('No Chromium/Chrome binary found. Set CHROME_PATH or install Chromium to render PNG previews.');
  process.exit(1);
}

const outDir = args['out-dir'] ? path.resolve(args['out-dir']) : path.dirname(absHtml);
fs.mkdirSync(outDir, { recursive: true });

const base = path.basename(absHtml, path.extname(absHtml));
const baseDir = path.dirname(absHtml);
const rawHtml = fs.readFileSync(absHtml, 'utf8');
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'eds-preview-'));

try {
  const desktopOut = path.join(outDir, `${base}-desktop.png`);
  const dH = screenshot(browser, rawHtml, baseDir, desktopOut, desktopWidth, false, tmpDir);
  console.log(`✓ Rendered ${desktopOut} (${desktopWidth}x${dH})`);

  if (includeMobile) {
    const mobileOut = path.join(outDir, `${base}-mobile.png`);
    const mH = screenshot(browser, rawHtml, baseDir, mobileOut, mobileWidth, false, tmpDir);
    console.log(`✓ Rendered ${mobileOut} (${mobileWidth}x${mH})`);
  }

  if (includeDark) {
    const darkOut = path.join(outDir, `${base}-dark.png`);
    const dkH = screenshot(browser, rawHtml, baseDir, darkOut, desktopWidth, true, tmpDir);
    console.log(`✓ Rendered ${darkOut} (${desktopWidth}x${dkH}, dark mode)`);
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
