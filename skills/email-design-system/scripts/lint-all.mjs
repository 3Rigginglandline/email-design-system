#!/usr/bin/env node
/**
 * lint-all.mjs
 * Verifies default tokens contrast, every Brand DNA theme in themes/*.json (WCAG AA),
 * every modular block in blocks/manifest.json, a sample composed email, and every
 * flow recipe in recipes/*.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEmail, deepMerge, loadManifest } from './build-email.mjs';
import { lintEmailHtml, lintTokens } from './lint-email.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const TOKENS_PATH = path.join(SKILL_DIR, 'tokens/default-tokens.json');
const THEMES_DIR = path.join(SKILL_DIR, 'themes');
const RECIPES_DIR = path.join(SKILL_DIR, 'recipes');

let failures = 0;

// 1. Default tokens WCAG AA check
const defaultTokens = JSON.parse(fs.readFileSync(TOKENS_PATH, 'utf8'));
const tokenErrors = lintTokens(defaultTokens);
if (tokenErrors.length > 0) {
  console.error('✗ Default token contrast failures:');
  for (const e of tokenErrors) console.error('  -', e);
  failures += tokenErrors.length;
} else {
  console.log('✓ Default tokens pass WCAG AA (>= 4.5:1) contrast checks');
}

// 2. Validate every Brand DNA theme in themes/*.json (if present)
if (fs.existsSync(THEMES_DIR)) {
  const themeFiles = fs.readdirSync(THEMES_DIR).filter((f) => f.endsWith('.json')).sort();
  if (themeFiles.length > 0) {
    let themeErrors = 0;
    for (const file of themeFiles) {
      try {
        const raw = JSON.parse(fs.readFileSync(path.join(THEMES_DIR, file), 'utf8'));
        const override = raw.tokens && typeof raw.tokens === 'object' ? raw.tokens : raw;
        const merged = deepMerge(defaultTokens, override);
        const errs = lintTokens(merged);
        if (errs.length > 0) {
          themeErrors += errs.length;
          console.error(`✗ Theme ${file} failed WCAG AA checks:`);
          for (const e of errs) console.error(`    - ${e}`);
        }
      } catch (err) {
        themeErrors++;
        console.error(`✗ Theme ${file} failed to parse: ${err.message}`);
      }
    }
    if (themeErrors === 0) {
      console.log(`✓ All ${themeFiles.length} Brand DNA themes pass WCAG AA (>= 4.5:1) contrast checks`);
    } else {
      failures += themeErrors;
    }
  }
}

// 3. Validate all modular blocks in blocks/manifest.json
const manifest = loadManifest();
const validBlockIds = new Set(manifest.blocks.map((b) => b.id));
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

// 4. Verify sample multi-block email composition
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

// 5. Validate every flow recipe in recipes/*.json (if present)
if (fs.existsSync(RECIPES_DIR)) {
  const recipeFiles = fs.readdirSync(RECIPES_DIR).filter((f) => f.endsWith('.json')).sort();
  if (recipeFiles.length > 0) {
    let recipeErrors = 0;
    for (const file of recipeFiles) {
      try {
        const recipe = JSON.parse(fs.readFileSync(path.join(RECIPES_DIR, file), 'utf8'));
        if (!Array.isArray(recipe.blocks) || recipe.blocks.length === 0) {
          recipeErrors++;
          console.error(`✗ Recipe ${file} missing non-empty "blocks" array.`);
          continue;
        }
        const unknownIds = recipe.blocks
          .map((entry) => (typeof entry === 'string' ? entry : entry?.id))
          .filter((id) => !validBlockIds.has(id));
        if (unknownIds.length > 0) {
          recipeErrors += unknownIds.length;
          console.error(`✗ Recipe ${file} references unknown block ID(s): ${unknownIds.join(', ')}`);
          continue;
        }
        const compiled = compileEmail(recipe, {}, { manifest });
        const res = lintEmailHtml(compiled.fullHtml, { isFragment: false, label: file });
        if (!res.ok) {
          recipeErrors += res.floor.length;
          console.error(`✗ Recipe ${file} failed compiled HTML checks:`);
          for (const f of res.floor) console.error(`    - ${f}`);
        }
      } catch (err) {
        recipeErrors++;
        console.error(`✗ Recipe ${file} failed validation: ${err.message}`);
      }
    }
    if (recipeErrors === 0) {
      console.log(`✓ All ${recipeFiles.length} flow recipes compiled cleanly and pass full Klaviyo Hybrid checks`);
    } else {
      failures += recipeErrors;
    }
  }
}

process.exit(failures === 0 ? 0 : 1);
