#!/usr/bin/env node
/**
 * lint-all.mjs
 * Verifies default tokens contrast, every modular block in blocks/manifest.json,
 * and a sample composed email using the block compiler.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEmail, loadManifest } from './build-email.mjs';
import { lintEmailHtml, lintTokens } from './lint-email.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const TOKENS_PATH = path.join(SKILL_DIR, 'tokens/default-tokens.json');

let failures = 0;

// 1. Default tokens contrast check
const defaultTokens = JSON.parse(fs.readFileSync(TOKENS_PATH, 'utf8'));
const tokenErrors = lintTokens(defaultTokens);
if (tokenErrors.length > 0) {
  console.error('✗ Default token contrast failures:');
  for (const e of tokenErrors) console.error('  -', e);
  failures += tokenErrors.length;
} else {
  console.log('✓ Default tokens pass contrast checks (>= 4.5:1)');
}

// 2. Validate all modular blocks in blocks/manifest.json
const manifest = loadManifest();
let blockErrors = 0;
for (const b of manifest.blocks) {
  const raw = fs.readFileSync(path.join(SKILL_DIR, b.file), 'utf8');
  const res = lintEmailHtml(raw, { isFragment: true, label: b.id });
  if (!res.ok) {
    blockErrors += res.floor.length;
    console.error(`✗ Block ${b.id} failed checks:`);
    for (const f of res.floor) console.error(`    - ${f}`);
  }
}
if (blockErrors === 0) {
  console.log(`✓ All ${manifest.blocks.length} modular blocks pass HTML & Klaviyo Hybrid checks`);
} else {
  failures += blockErrors;
}

// 3. Verify sample multi-block email composition
const sample = compileEmail(
  {
    email_title: 'Sample Composed Email',
    preheader: 'Testing modular block compilation.',
    blocks: ['BAN-01', 'HDR-01', 'HERO-01', 'CPN-01', 'PROD-03', 'BRND-02', 'REV-01', 'CTA-03', 'FTR-01']
  },
  {},
  { manifest }
);
const sampleRes = lintEmailHtml(sample.fullHtml, { isFragment: false, label: 'sample-email.html' });
if (!sampleRes.ok) {
  console.error('✗ Sample composed email failed checks:');
  for (const f of sampleRes.floor) console.error(`    - ${f}`);
  failures += sampleRes.floor.length;
} else {
  console.log(`✓ Sample 9-block email compiled cleanly (${sampleRes.stats.kb} KB, ${sampleRes.stats.klaviyoRegions} Klaviyo regions)`);
}

process.exit(failures === 0 ? 0 : 1);
