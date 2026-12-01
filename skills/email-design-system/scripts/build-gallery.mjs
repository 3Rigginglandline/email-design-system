#!/usr/bin/env node
/**
 * build-gallery.mjs
 * Compiles all modular blocks, themes, and flow recipes into docs/gallery-data.js
 * for the static GitHub Pages interactive gallery, Live Brand Switcher, and Flow Previewer.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_ASSET_PREFIX,
  compileBlock,
  compileEmail,
  deepMerge,
  loadManifest
} from './build-email.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(SKILL_DIR, '../..');
const DOCS_DIR = path.join(REPO_ROOT, 'docs');
const BLOCKS_DIR = path.join(SKILL_DIR, 'blocks');
const TOKENS_PATH = path.join(SKILL_DIR, 'tokens/default-tokens.json');
const THEMES_DIR = path.join(SKILL_DIR, 'themes');
const RECIPES_DIR = path.join(SKILL_DIR, 'recipes');

fs.mkdirSync(DOCS_DIR, { recursive: true });

const defaultTokens = JSON.parse(fs.readFileSync(TOKENS_PATH, 'utf8'));
const shellHtml = fs.readFileSync(path.join(BLOCKS_DIR, '_shell.html'), 'utf8');
const manifest = loadManifest();
const validBlockIds = new Set(manifest.blocks.map((b) => b.id));

function titleCaseId(id) {
  return id
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function readJsonDir(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((file) => ({
      file,
      id: path.basename(file, '.json'),
      data: JSON.parse(fs.readFileSync(path.join(dirPath, file), 'utf8'))
    }));
}

function extractThemeTokens(raw) {
  const source = raw.tokens && typeof raw.tokens === 'object' ? raw.tokens : raw;
  const cleaned = {};
  for (const key of ['brand', 'colors', 'typography', 'layout', 'footer']) {
    if (source[key] !== undefined) cleaned[key] = source[key];
  }
  return deepMerge(defaultTokens, cleaned);
}

const galleryBlocks = manifest.blocks.map((meta) => {
  const rawHtml = fs.readFileSync(path.join(SKILL_DIR, meta.file), 'utf8');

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
    raw_html: rawHtml,
    preview_html: previewHtml,
    klaviyo_html: universalHtml
  };
});

// Load optional Brand DNA theme presets (gracefully handles missing/empty themes/ dir)
const THEME_DISPLAY_NAMES = {
  'bw-base': 'B&W Base',
  'clinical-longevity': 'Clinical Longevity',
  'botanical-skincare': 'Botanical Skincare',
  'bold-streetwear': 'Bold Streetwear',
  'luxury-carry': 'Luxury Carry'
};

const loadedThemes = readJsonDir(THEMES_DIR).map(({ id, data }) => {
  const tokens = extractThemeTokens(data);
  const themeId = data.id || data._meta?.id || id;
  return {
    id: themeId,
    name: data.name || data._meta?.name || THEME_DISPLAY_NAMES[themeId] || titleCaseId(themeId),
    brand_name: tokens.brand?.name || '',
    description: data.description || data._meta?.description || tokens.brand?.tagline || '',
    vibe: data.vibe || data._meta?.vibe || '',
    tokens
  };
});

// Put bw-base first if present; fall back to default B&W theme if themes/ is empty
loadedThemes.sort((a, b) => {
  if (a.id === 'bw-base') return -1;
  if (b.id === 'bw-base') return 1;
  return a.name.localeCompare(b.name);
});

const themes = loadedThemes.length > 0
  ? loadedThemes
  : [
      {
        id: 'bw-base',
        name: 'B&W Base',
        description: defaultTokens.brand.tagline,
        vibe: 'Clean B&W Editorial',
        tokens: defaultTokens
      }
    ];

// Load optional Klaviyo flow recipes (gracefully handles missing/empty recipes/ dir)
const recipes = [];
for (const { id, data } of readJsonDir(RECIPES_DIR)) {
  const rawBlocks = Array.isArray(data.blocks) ? data.blocks : [];
  const resolvedBlocks = rawBlocks.filter((entry) => {
    const blockId = typeof entry === 'string' ? entry : entry?.id;
    return validBlockIds.has(blockId);
  });
  const missingBlocks = rawBlocks
    .map((entry) => (typeof entry === 'string' ? entry : entry?.id))
    .filter((blockId) => !validBlockIds.has(blockId));

  if (missingBlocks.length > 0) {
    console.warn(`! Skipping missing block(s) in recipe ${id}: ${missingBlocks.join(', ')}`);
  }
  if (resolvedBlocks.length === 0) continue;

  const recipeConfig = {
    email_title: data.email_title || data.name || titleCaseId(id),
    preheader: data.preheader || data.description || '',
    blocks: resolvedBlocks
  };

  const { fullHtml: previewHtml } = compileEmail(
    recipeConfig,
    {},
    { previewMode: true, assetPrefix: './assets/placeholders/', manifest }
  );
  const { fullHtml: klaviyoHtml } = compileEmail(
    recipeConfig,
    {},
    { previewMode: false, assetPrefix: DEFAULT_ASSET_PREFIX, manifest }
  );

  recipes.push({
    id: data.id || id,
    name: data.name || titleCaseId(id),
    category: data.category || 'Flow',
    description: data.description || '',
    email_title: recipeConfig.email_title,
    preheader: recipeConfig.preheader,
    blocks: resolvedBlocks,
    block_count: resolvedBlocks.length,
    byte_size: Buffer.byteLength(klaviyoHtml, 'utf8'),
    preview_html: previewHtml,
    klaviyo_html: klaviyoHtml
  });
}

const payload = {
  generated_at: new Date().toISOString(),
  version: manifest.version || '1.2.0',
  atom_count: manifest.atom_count,
  block_count: galleryBlocks.length,
  theme_count: themes.length,
  recipe_count: recipes.length,
  asset_prefix: DEFAULT_ASSET_PREFIX,
  categories: [...new Set(galleryBlocks.map((b) => b.category))],
  default_tokens: defaultTokens,
  shell_html: shellHtml,
  themes,
  recipes,
  blocks: galleryBlocks
};

fs.writeFileSync(
  path.join(DOCS_DIR, 'gallery-data.js'),
  `window.EDS_GALLERY_DATA = ${JSON.stringify(payload)};\n`
);

console.log(
  `Built docs/gallery-data.js (${galleryBlocks.length} modular blocks across ${payload.categories.length} categories, ${themes.length} themes, ${recipes.length} flow recipes)`
);
