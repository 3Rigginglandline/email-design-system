#!/usr/bin/env node
/**
 * build-email.mjs
 * Compiles a blueprint JSON + tokens JSON + canonical EDS blocks into:
 *   1. Production Klaviyo Hybrid (USER_DRAGGABLE) HTML
 *   2. Optional local preview HTML (resolving Klaviyo |default:'...' tags cleanly)
 *   3. Optional standalone Universal Content block files (1:1 named)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const BLOCKS_DIR = path.join(SKILL_DIR, 'blocks');
const DEFAULT_TOKENS_PATH = path.join(SKILL_DIR, 'tokens/default-tokens.json');

export function deepMerge(base, override) {
  if (!override || typeof override !== 'object') return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const [k, v] of Object.entries(override)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && base && typeof base[k] === 'object') {
      out[k] = deepMerge(base[k], v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

export function getByPath(obj, dotted) {
  return dotted.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

/**
 * Replaces {{tokens.*}} and {{slot_name}} placeholders while preserving Klaviyo
 * Django tags (those containing spaces, pipes, {% ... %}, organization.*, event.*, etc.)
 */
export function renderTemplate(html, tokens, slotValues = {}, options = {}) {
  const { previewMode = false, assetPrefix = '' } = options;

  // First pass: resolve slot values (may themselves reference {{tokens.*}})
  let out = html.replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, (match, key) => {
    if (Object.prototype.hasOwnProperty.call(slotValues, key)) {
      return String(slotValues[key]);
    }
    return match;
  });

  // Second pass: resolve {{tokens.a.b}}
  out = out.replace(/\{\{tokens\.([a-zA-Z0-9_.]+)\}\}/g, (match, dotted) => {
    const val = getByPath(tokens, dotted);
    return val !== undefined ? String(val) : match;
  });

  // Third pass: handle tokens.brand.url inside Klaviyo default filters e.g. |default:tokens.brand.url
  out = out.replace(/\|default:tokens\.([a-zA-Z0-9_.]+)/g, (match, dotted) => {
    const val = getByPath(tokens, dotted);
    return val !== undefined ? `|default:'${val}'` : match;
  });

  // Rewrite relative placeholder paths when assetPrefix is given
  if (assetPrefix) {
    out = out.replace(/\.\/assets\/placeholders\//g, assetPrefix);
  }

  // Optional local preview mode: resolve Klaviyo {{ expr|default:'Fallback' }} & compliance tags for clean visual screenshots
  if (previewMode) {
    out = out
      .replace(/\{\{\s*[^}]*?\|default:'([^']*)'\s*\}\}/g, '$1')
      .replace(/\{\%\s*coupon_code\s+'([^']+)'\s*\%\}/g, '$1')
      .replace(/\{\%\s*unsubscribe\s+'([^']+)'\s*\%\}/g, '$1')
      .replace(/\{\%\s*unsubscribe_link\s*\%\}/g, '#unsubscribe')
      .replace(/\{\%\s*manage_preferences_link\s*\%\}/g, '#preferences')
      .replace(/\{\%\s*update_property_link\s+'[^']+'\s+'[^']+'\s+'([^']+)'\s*\%\}/g, '$1')
      .replace(/\{\{\s*organization\.name\s*\}\}/g, tokens.brand?.name || 'Atelier Studio')
      .replace(/\{\{\s*organization\.full_address\s*\}\}/g, '415 Howard St, Suite 200, San Francisco, CA 94105');
  }

  return out;
}

export function loadManifest() {
  return JSON.parse(fs.readFileSync(path.join(BLOCKS_DIR, 'manifest.json'), 'utf8'));
}

export function compileBlock(blockId, tokens, overrides = {}, options = {}) {
  const manifest = loadManifest();
  const meta = manifest.blocks.find((b) => b.id === blockId);
  if (!meta) throw new Error(`Unknown block ID: ${blockId}`);
  const rawHtml = fs.readFileSync(path.join(SKILL_DIR, meta.file), 'utf8');

  const slotDefaults = {};
  for (const [slotKey, spec] of Object.entries(meta.slots || {})) {
    if (spec && spec.default !== undefined) slotDefaults[slotKey] = spec.default;
  }
  const mergedSlots = { ...slotDefaults, ...overrides };
  const rendered = renderTemplate(rawHtml, tokens, mergedSlots, options);
  return { meta, html: rendered };
}

export function compileBlueprint(blueprint, tokensOverride = {}, options = {}) {
  const defaultTokens = JSON.parse(fs.readFileSync(DEFAULT_TOKENS_PATH, 'utf8'));
  const tokens = deepMerge(defaultTokens, tokensOverride);
  const shellRaw = fs.readFileSync(path.join(BLOCKS_DIR, '_shell.html'), 'utf8');

  const compiledBlocks = [];
  for (const entry of blueprint.blocks || []) {
    const id = typeof entry === 'string' ? entry : entry.id;
    const overrides = typeof entry === 'string' ? {} : (entry.overrides || {});
    compiledBlocks.push(compileBlock(id, tokens, overrides, options));
  }

  const googleFontsLink = tokens.typography?.google_fonts_url
    ? `<link rel="stylesheet" href="${tokens.typography.google_fonts_url}">`
    : '';

  const fullHtml = renderTemplate(
    shellRaw,
    tokens,
    {
      email_title: blueprint.email_title || blueprint.name || tokens.brand.name,
      preheader: blueprint.preheader || tokens.brand.tagline,
      google_fonts_link: googleFontsLink,
      blocks_html: compiledBlocks.map((b) => b.html).join('\n')
    },
    options
  );

  return { fullHtml, compiledBlocks, tokens };
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        args[key] = true;
      } else {
        args[key] = next;
        i++;
      }
    }
  }
  return args;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = parseArgs(process.argv.slice(2));
  if (!args.blueprint) {
    console.error('Usage: node build-email.mjs --blueprint <file.json> [--tokens <tokens.json>] [--out <file.html>] [--universal-dir <dir>] [--preview]');
    process.exit(1);
  }
  const blueprint = JSON.parse(fs.readFileSync(path.resolve(args.blueprint), 'utf8'));
  const tokensOverride = args.tokens ? JSON.parse(fs.readFileSync(path.resolve(args.tokens), 'utf8')) : {};
  const { fullHtml, compiledBlocks } = compileBlueprint(blueprint, tokensOverride, {
    previewMode: Boolean(args.preview),
    assetPrefix: args['asset-prefix'] || ''
  });

  if (args.out) {
    fs.mkdirSync(path.dirname(path.resolve(args.out)), { recursive: true });
    fs.writeFileSync(path.resolve(args.out), fullHtml);
    console.log(`Built ${args.out} (${(Buffer.byteLength(fullHtml, 'utf8') / 1024).toFixed(1)} KB, ${compiledBlocks.length} blocks)`);
  } else {
    process.stdout.write(fullHtml);
  }

  if (args['universal-dir']) {
    const uDir = path.resolve(args['universal-dir']);
    fs.mkdirSync(uDir, { recursive: true });
    for (const b of compiledBlocks) {
      const snippet = `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; margin: 0 auto;">\n${b.html}\n</table>\n`;
      fs.writeFileSync(path.join(uDir, `${b.meta.id}.html`), snippet);
    }
    console.log(`Exported ${compiledBlocks.length} Klaviyo Universal Content blocks to ${uDir}`);
  }
}
