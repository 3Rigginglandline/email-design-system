#!/usr/bin/env node
/**
 * push-klaviyo.mjs
 * Optional Klaviyo REST API push tool for:
 *   - Hybrid Templates (POST /api/templates/ with editor_type: "USER_DRAGGABLE")
 *   - Universal Content blocks (POST /api/template-universal-content/)
 *
 * Requires KLAVIYO_API_KEY env var (unless --dry-run is passed).
 * Override API revision with KLAVIYO_API_REVISION (defaults to 2025-10-15).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(SKILL_DIR, 'blocks/manifest.json');

const API_BASE = 'https://a.klaviyo.com/api';
const REVISION = process.env.KLAVIYO_API_REVISION || '2025-10-15';
const MAX_RETRIES = 4;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function loadManifestNameMap() {
  const map = new Map();
  try {
    const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    for (const b of manifest.blocks || []) {
      if (b.id && b.klaviyo_name) map.set(b.id, b.klaviyo_name);
    }
  } catch {
    // Manifest lookup is optional; fall back to "EDS | <basename>"
  }
  return map;
}

function parseArgs(argv) {
  const args = { positional: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) args[k] = true;
      else { args[k] = next; i++; }
    } else {
      args.positional.push(a);
    }
  }
  return args;
}

async function klaviyoPost(endpoint, payload, apiKey, dryRun) {
  if (dryRun) {
    console.log(`[DRY RUN] POST ${API_BASE}${endpoint} (revision: ${REVISION})`);
    console.log(JSON.stringify(payload, null, 2).slice(0, 600) + '\n...');
    return { dryRun: true };
  }

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const resp = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: {
        Authorization: `Klaviyo-API-Key ${apiKey}`,
        revision: REVISION,
        'Content-Type': 'application/vnd.api+json',
        Accept: 'application/vnd.api+json'
      },
      body: JSON.stringify(payload)
    });

    if (resp.status === 429 && attempt < MAX_RETRIES) {
      const retryAfterHeader = resp.headers.get('retry-after');
      const retryAfterSec = retryAfterHeader ? Number(retryAfterHeader) : NaN;
      const delayMs = Number.isFinite(retryAfterSec) && retryAfterSec > 0
        ? retryAfterSec * 1000
        : Math.min(16000, 1000 * Math.pow(2, attempt) + Math.floor(Math.random() * 250));
      console.warn(`! Rate limited (429) on ${endpoint} — retrying in ${(delayMs / 1000).toFixed(1)}s (attempt ${attempt + 1}/${MAX_RETRIES})...`);
      await sleep(delayMs);
      continue;
    }

    const text = await resp.text();
    if (!resp.ok) {
      throw new Error(`Klaviyo API ${resp.status}: ${text}`);
    }
    return JSON.parse(text);
  }

  throw new Error(`Klaviyo API 429: exceeded ${MAX_RETRIES} retries on ${endpoint}`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const target = args.positional[0];
  const mode = args.mode || 'hybrid';
  const dryRun = Boolean(args['dry-run']);
  const apiKey = process.env.KLAVIYO_API_KEY;

  if (!target) {
    console.error('Usage: node push-klaviyo.mjs <file-or-dir> --mode <hybrid|universal> [--name "Template Name"] [--dry-run]');
    process.exit(1);
  }
  if (!dryRun && !apiKey) {
    console.error('Missing KLAVIYO_API_KEY environment variable. Set KLAVIYO_API_KEY or pass --dry-run to preview payloads.');
    process.exit(1);
  }

  const resolved = path.resolve(target);
  const stat = fs.statSync(resolved);

  if (mode === 'hybrid') {
    if (!stat.isFile()) throw new Error('In --mode hybrid, provide a single compiled .html template file.');
    const html = fs.readFileSync(resolved, 'utf8');
    const name = args.name || `EDS | ${path.basename(resolved, '.html')}`;
    const payload = {
      data: {
        type: 'template',
        attributes: {
          name,
          editor_type: 'USER_DRAGGABLE',
          html
        }
      }
    };
    const res = await klaviyoPost('/templates/', payload, apiKey, dryRun);
    console.log(dryRun ? `✓ Dry run complete for Hybrid template "${name}"` : `✓ Created Klaviyo Hybrid template "${name}" (id: ${res.data?.id})`);
  } else if (mode === 'universal') {
    const manifestNames = loadManifestNameMap();
    const files = stat.isDirectory()
      ? fs.readdirSync(resolved).filter((f) => f.endsWith('.html')).sort().map((f) => path.join(resolved, f))
      : [resolved];

    for (let idx = 0; idx < files.length; idx++) {
      const f = files[idx];
      const html = fs.readFileSync(f, 'utf8');
      const base = path.basename(f, '.html');
      const name = (files.length === 1 && args.name)
        ? args.name
        : (manifestNames.get(base) || `EDS | ${base}`);
      const payload = {
        data: {
          type: 'template-universal-content',
          attributes: {
            name,
            definition: {
              content_type: 'block',
              type: 'html',
              data: { content: html }
            }
          }
        }
      };
      const res = await klaviyoPost('/template-universal-content/', payload, apiKey, dryRun);
      console.log(dryRun ? `✓ Dry run complete for Universal Content "${name}"` : `✓ Created Klaviyo Universal Content "${name}" (id: ${res.data?.id})`);
      if (!dryRun && idx < files.length - 1) {
        await sleep(150);
      }
    }
  } else {
    throw new Error(`Unsupported mode "${mode}". Use --mode hybrid or --mode universal.`);
  }
}

main().catch((err) => {
  console.error('✗', err.message);
  process.exit(1);
});
