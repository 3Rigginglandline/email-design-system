#!/usr/bin/env node
/**
 * build-gallery.mjs
 * Compiles all 100 modular blocks into docs/gallery-data.js for the static GitHub Pages gallery.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_ASSET_PREFIX,
  compileBlock,
  compileEmail,
  loadManifest
} from './build-email.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(SKILL_DIR, '../..');
const DOCS_DIR = path.join(REPO_ROOT, 'docs');
const TOKENS_PATH = path.join(SKILL_DIR, 'tokens/default-tokens.json');

fs.mkdirSync(DOCS_DIR, { recursive: true });

const defaultTokens = JSON.parse(fs.readFileSync(TOKENS_PATH, 'utf8'));
const manifest = loadManifest();

const galleryBlocks = manifest.blocks.map((meta) => {
  const { fullHtml: previewHtml } = compileEmail(
    {
      name: meta.name,
      email_title: meta.klaviyo_name,
      preheader: meta.description,
      blocks: [meta.id]
    },
    {},
    { previewMode: true, assetPrefix: './assets/placeholders/', manifest }
  );

  // Production Klaviyo HTML always uses hosted GitHub Pages placeholder URLs (never relative ./assets/)
  const { html: klaviyoBlockHtml } = compileBlock(
    meta.id,
    defaultTokens,
    {},
    { previewMode: false, assetPrefix: DEFAULT_ASSET_PREFIX, manifest }
  );
  const universalHtml = `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; margin: 0 auto;">\n${klaviyoBlockHtml}\n</table>`;

  return {
    id: meta.id,
    name: meta.name,
    category: meta.category,
    klaviyo_name: meta.klaviyo_name,
    description: meta.description,
    surface: meta.surface,
    supports_dynamic_data: meta.supports_dynamic_data,
    dynamic_vars: meta.dynamic_vars,
    byte_size: meta.byte_size,
    preview_image: `./assets/blocks/${meta.id}.png`,
    slots: meta.slots,
    preview_html: previewHtml,
    klaviyo_html: universalHtml
  };
});

const payload = {
  generated_at: new Date().toISOString(),
  version: manifest.version || '1.2.0',
  atom_count: manifest.atom_count,
  block_count: galleryBlocks.length,
  categories: [...new Set(galleryBlocks.map((b) => b.category))],
  blocks: galleryBlocks
};

fs.writeFileSync(
  path.join(DOCS_DIR, 'gallery-data.js'),
  `window.EDS_GALLERY_DATA = ${JSON.stringify(payload)};\n`
);

console.log(
  `Built docs/gallery-data.js (${galleryBlocks.length} modular blocks across ${payload.categories.length} categories)`
);
