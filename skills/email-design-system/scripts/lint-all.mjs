#!/usr/bin/env node
/**
 * lint-all.mjs
 * Verifies default tokens WCAG contrast, every individual block in blocks/manifest.json,
 * and every compiled flow blueprint in blueprints/*.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileBlueprint, loadManifest } from './build-email.mjs';
import { lintEmailHtml, lintTokens } from './lint-email.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const BLUEPRINTS_DIR = path.join(SKILL_DIR, 'blueprints');
const TOKENS_PATH = path.join(SKILL_DIR, 'tokens/default-tokens.json');

let failures = 0;

// 1. Check default token contrast
const tokens = JSON.parse(fs.readFileSync(TOKENS_PATH, 'utf8'));
const tokenErrors = lintTokens(tokens);
if (tokenErrors.length > 0) {
  console.error('✗ Token contrast failures:');
  for (const e of tokenErrors) console.error('  -', e);
  failures += tokenErrors.length;
} else {
  console.log('✓ Default Brand DNA tokens pass WCAG AA (>= 4.5:1) contrast checks');
}

// 2. Lint every modular block fragment
const manifest = loadManifest();
let blockFloorErrors = 0;
for (const b of manifest.blocks) {
  const raw = fs.readFileSync(path.join(SKILL_DIR, b.file), 'utf8');
  const res = lintEmailHtml(raw, { isFragment: true, label: b.id });
  if (!res.ok) {
    blockFloorErrors += res.floor.length;
    console.error(`✗ Block ${b.id} failed FLOOR:`);
    for (const f of res.floor) console.error(`    - ${f}`);
  }
}
if (blockFloorErrors === 0) {
  console.log(`✓ All ${manifest.blocks.length} modular blocks pass FLOOR checks (0 errors)`);
} else {
  failures += blockFloorErrors;
}

// 3. Compile & lint every flow blueprint
const bpFiles = fs.readdirSync(BLUEPRINTS_DIR).filter((f) => f.endsWith('.json')).sort();
let bpFloorErrors = 0;
let maxKb = 0;
for (const file of bpFiles) {
  const bp = JSON.parse(fs.readFileSync(path.join(BLUEPRINTS_DIR, file), 'utf8'));
  const { fullHtml } = compileBlueprint(bp);
  const res = lintEmailHtml(fullHtml, { isFragment: false, label: bp.id });
  maxKb = Math.max(maxKb, res.stats.kb);
  if (!res.ok) {
    bpFloorErrors += res.floor.length;
    console.error(`✗ Blueprint ${bp.id} failed FLOOR:`);
    for (const f of res.floor) console.error(`    - ${f}`);
  }
  if (res.reflex.length > 0) {
    console.warn(`! Blueprint ${bp.id} REFLEX warnings: ${res.reflex.join(' | ')}`);
  }
}
if (bpFloorErrors === 0) {
  console.log(`✓ All ${bpFiles.length} flow blueprints compiled & passed FLOOR checks (largest: ${maxKb.toFixed(1)} KB / 80 KB budget)`);
} else {
  failures += bpFloorErrors;
}

process.exit(failures === 0 ? 0 : 1);
