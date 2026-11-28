#!/usr/bin/env node
/**
 * build-gallery.mjs
 * Compiles all modular blocks and all 16 flow blueprints into docs/gallery-data.js
 * so docs/index.html works as a fast, zero-backend GitHub Pages gallery (and offline).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileBlock, compileBlueprint, loadManifest } from './build-email.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(SKILL_DIR, '../..');
const DOCS_DIR = path.join(REPO_ROOT, 'docs');
const BLUEPRINTS_DIR = path.join(SKILL_DIR, 'blueprints');
const TOKENS_PATH = path.join(SKILL_DIR, 'tokens/default-tokens.json');

fs.mkdirSync(DOCS_DIR, { recursive: true });

const tokens = JSON.parse(fs.readFileSync(TOKENS_PATH, 'utf8'));
const manifest = loadManifest();

// Build standalone preview & copy-ready Klaviyo HTML for every block
const galleryBlocks = manifest.blocks.map((meta) => {
  const singleBp = {
    id: meta.id,
    name: meta.name,
    email_title: meta.klaviyo_name,
    preheader: meta.description,
    blocks: [{ id: meta.id }]
  };
  const { fullHtml: previewHtml } = compileBlueprint(singleBp, {}, { previewMode: true });
  const { html: klaviyoBlockHtml } = compileBlock(meta.id, tokens, {}, { previewMode: false });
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
    best_for_flows: meta.best_for_flows,
    byte_size: meta.byte_size,
    slots: meta.slots,
    preview_html: previewHtml,
    klaviyo_html: universalHtml
  };
});

// Build all flow blueprints (both Klaviyo production HTML and clean preview HTML)
const bpFiles = fs.readdirSync(BLUEPRINTS_DIR).filter((f) => f.endsWith('.json')).sort();
const galleryFlows = bpFiles.map((file) => {
  const bp = JSON.parse(fs.readFileSync(path.join(BLUEPRINTS_DIR, file), 'utf8'));
  const { fullHtml: klaviyoHtml } = compileBlueprint(bp, {}, { previewMode: false });
  const { fullHtml: previewHtml } = compileBlueprint(bp, {}, { previewMode: true });
  return {
    id: bp.id,
    name: bp.name,
    stage: bp.stage,
    email_title: bp.email_title,
    preheader: bp.preheader,
    block_ids: bp.blocks.map((b) => (typeof b === 'string' ? b : b.id)),
    kb: Number((Buffer.byteLength(klaviyoHtml, 'utf8') / 1024).toFixed(1)),
    preview_html: previewHtml,
    klaviyo_html: klaviyoHtml
  };
});

const payload = {
  generated_at: new Date().toISOString(),
  atom_count: manifest.atom_count,
  block_count: galleryBlocks.length,
  flow_count: galleryFlows.length,
  categories: [...new Set(galleryBlocks.map((b) => b.category))],
  blocks: galleryBlocks,
  flows: galleryFlows
};

fs.writeFileSync(
  path.join(DOCS_DIR, 'gallery-data.js'),
  `window.EDS_GALLERY_DATA = ${JSON.stringify(payload)};\n`
);

console.log(`Built docs/gallery-data.js (${galleryBlocks.length} blocks, ${galleryFlows.length} flow blueprints)`);
