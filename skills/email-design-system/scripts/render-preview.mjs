#!/usr/bin/env node
/**
 * render-preview.mjs
 * Renders Desktop (640px), Mobile (375px), and optional Dark Mode PNG previews
 * using headless Chromium directly (no npm dependencies required if chromium/chrome is installed).
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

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

function screenshot(browser, fileUrl, outPath, width, height, dark = false) {
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    `--window-size=${width},${height}`,
    `--screenshot=${outPath}`
  ];
  if (dark) args.push('--force-dark-mode');
  args.push(fileUrl);
  execFileSync(browser, args, { stdio: 'ignore' });
}

const argv = process.argv.slice(2);
const htmlFile = argv.find((a) => !a.startsWith('--'));
const includeMobile = argv.includes('--mobile');
const includeDark = argv.includes('--dark');
const outDirIdx = argv.indexOf('--out-dir');
const outDir = outDirIdx !== -1 && argv[outDirIdx + 1] ? path.resolve(argv[outDirIdx + 1]) : path.dirname(path.resolve(htmlFile || '.'));

if (!htmlFile) {
  console.error('Usage: node render-preview.mjs <email.html> [--mobile] [--dark] [--out-dir <dir>]');
  process.exit(1);
}

const browser = findBrowser();
if (!browser) {
  console.error('No Chromium/Chrome binary found. Set CHROME_PATH or install Chromium to render PNG previews.');
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
const absHtml = path.resolve(htmlFile);
const base = path.basename(absHtml, '.html');
const fileUrl = `file://${absHtml}`;

const desktopOut = path.join(outDir, `${base}-desktop.png`);
screenshot(browser, fileUrl, desktopOut, 680, 1400, false);
console.log(`✓ Rendered ${desktopOut}`);

if (includeMobile) {
  const mobileOut = path.join(outDir, `${base}-mobile.png`);
  screenshot(browser, fileUrl, mobileOut, 390, 1400, false);
  console.log(`✓ Rendered ${mobileOut}`);
}

if (includeDark) {
  const darkOut = path.join(outDir, `${base}-dark.png`);
  screenshot(browser, fileUrl, darkOut, 680, 1400, true);
  console.log(`✓ Rendered ${darkOut}`);
}
