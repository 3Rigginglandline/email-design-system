#!/usr/bin/env node
/**
 * lint-email.mjs
 * Lightweight email HTML & Klaviyo Hybrid syntax checker (zero external dependencies).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function hexToRgb(hex) {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) return [0, 1, 2].map((i) => parseInt(clean[i] + clean[i], 16));
  if (clean.length !== 6) return null;
  return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
}

function relativeLuminance([r, g, b]) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

export function contrastRatio(hex1, hex2) {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  if (!c1 || !c2) return null;
  const l1 = relativeLuminance(c1);
  const l2 = relativeLuminance(c2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function lintTokens(tokens) {
  const errors = [];
  const pairs = [
    ['text_primary on bg_surface', tokens.colors.text_primary, tokens.colors.bg_surface],
    ['text_secondary on bg_surface', tokens.colors.text_secondary, tokens.colors.bg_surface],
    ['accent_text on accent_primary', tokens.colors.accent_text, tokens.colors.accent_primary],
    ['text_inverse on bg_dark', tokens.colors.text_inverse, tokens.colors.bg_dark]
  ];
  for (const [label, fg, bg] of pairs) {
    const ratio = contrastRatio(fg, bg);
    if (ratio !== null && ratio < 4.5) {
      errors.push(`WCAG AA contrast failure (${label}): ${ratio.toFixed(2)}:1 (must be >= 4.5:1)`);
    }
  }
  return errors;
}

export function lintEmailHtml(html, options = {}) {
  const { isFragment = false, label = 'email.html' } = options;
  const errors = [];
  const warnings = [];

  const bytes = Buffer.byteLength(html, 'utf8');
  const kb = Number((bytes / 1024).toFixed(2));

  if (!isFragment) {
    if (!/<!DOCTYPE html>/i.test(html)) errors.push('Missing <!DOCTYPE html> declaration.');
    if (!/<html[^>]*lang="[^"]+"/i.test(html)) errors.push('Missing lang attribute on <html>.');
    if (!/<meta[^>]*name="viewport"/i.test(html)) errors.push('Missing responsive viewport <meta> tag.');
    if (!/\{%\s*unsubscribe/i.test(html)) errors.push('Missing Klaviyo {% unsubscribe %} compliance tag.');
    if (bytes > 95 * 1024) errors.push(`HTML size is ${kb} KB — exceeds 95 KB safe ceiling (Gmail clips at 102 KB).`);
    else if (bytes > 80 * 1024) warnings.push(`HTML size is ${kb} KB — approaching Gmail's 102 KB clipping limit.`);
  }

  if (/<script[\s>]/i.test(html)) errors.push('Forbidden <script> tag found.');
  if (/display\s*:\s*(flex|inline-flex|grid|inline-grid)/i.test(html)) errors.push('Forbidden flexbox/grid CSS detected (breaks Outlook).');
  if (/position\s*:\s*(fixed|absolute)/i.test(html)) errors.push('Forbidden position: fixed/absolute detected.');

  const regionTags = html.match(/<[a-z0-9]+[^>]*data-klaviyo-region="true"[^>]*>/gi) || [];
  if (regionTags.length === 0) {
    errors.push('No data-klaviyo-region="true" drop zones found.');
  }
  for (const tag of regionTags) {
    if (!/^<td\b/i.test(tag)) errors.push(`data-klaviyo-region="true" must sit on a <td> element.`);
    if (!/data-klaviyo-region-width-pixels="\d+"/i.test(tag)) errors.push(`Missing data-klaviyo-region-width-pixels on Klaviyo region.`);
  }

  const dupClass = html.match(/<[a-z0-9]+[^>]*\bclass="[^"]*"[^>]*\bclass="[^"]*"[^>]*>/gi) || [];
  if (dupClass.length > 0) errors.push(`Duplicate class attribute on element.`);

  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  const forbiddenUrlPattern = /(example\.com|placeholder\.com|via\.placeholder|loremflickr|unsplash\.com\/random|picsum\.photos)/i;
  for (const img of imgTags) {
    if (!/\balt="/i.test(img)) errors.push(`Image missing alt attribute.`);
    const srcMatch = img.match(/\bsrc="([^"]*)"/i);
    if (!srcMatch || !srcMatch[1].trim()) errors.push(`Image has empty src attribute.`);
    else if (forbiddenUrlPattern.test(srcMatch[1])) errors.push(`Placeholder/fake domain URL detected: ${srcMatch[1]}`);
  }

  const tableTags = html.match(/<table\b[^>]*>/gi) || [];
  const missingRoleTables = tableTags.filter((t) => !/role="presentation"/i.test(t));
  if (missingRoleTables.length > 0) errors.push(`${missingRoleTables.length} layout <table> tag(s) missing role="presentation".`);

  const unresolvedTokens = html.match(/\{\{tokens\.[a-zA-Z0-9_.]+\}\}/g) || [];
  if (!isFragment && unresolvedTokens.length > 0) {
    errors.push(`Unresolved design tokens: ${[...new Set(unresolvedTokens)].join(', ')}`);
  }

  return {
    label,
    ok: errors.length === 0,
    stats: {
      bytes,
      kb,
      klaviyoRegions: regionTags.length,
      klaviyoBlocks: (html.match(/class="[^"]*\bklaviyo-block\b[^"]*"/gi) || []).length,
      images: imgTags.length
    },
    floor: errors,
    warnings
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2);
  const file = argv.find((a) => !a.startsWith('--'));
  const asJson = argv.includes('--json');
  const isFragment = argv.includes('--fragment');

  if (!file) {
    console.error('Usage: node lint-email.mjs <file.html> [--fragment] [--json]');
    process.exit(1);
  }

  const html = fs.readFileSync(path.resolve(file), 'utf8');
  const report = lintEmailHtml(html, { isFragment, label: file });

  if (asJson) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`[EDS CHECK] ${report.label} — ${report.ok ? 'PASS' : 'FAIL'} (${report.stats.kb} KB, ${report.stats.klaviyoRegions} Klaviyo regions, ${report.stats.klaviyoBlocks} editable blocks)`);
    for (const msg of report.floor) console.log(`  ✗ ${msg}`);
    for (const msg of report.warnings) console.log(`  ! ${msg}`);
  }

  process.exit(report.ok ? 0 : 1);
}
