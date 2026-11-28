#!/usr/bin/env node
/**
 * lint-email.mjs
 * Three-tier Quality Gate linter (Floor / Reflex / Finish) for FlowCandy Email Design System.
 * Zero external dependencies.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function hexToRgb(hex) {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    return [0, 1, 2].map((i) => parseInt(clean[i] + clean[i], 16));
  }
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
  const floor = [];
  const pairs = [
    ['text_primary on bg_surface', tokens.colors.text_primary, tokens.colors.bg_surface],
    ['text_secondary on bg_surface', tokens.colors.text_secondary, tokens.colors.bg_surface],
    ['accent_text on accent_primary', tokens.colors.accent_text, tokens.colors.accent_primary],
    ['text_inverse on bg_dark', tokens.colors.text_inverse, tokens.colors.bg_dark]
  ];
  for (const [label, fg, bg] of pairs) {
    const ratio = contrastRatio(fg, bg);
    if (ratio !== null && ratio < 4.5) {
      floor.push(`WCAG AA contrast failure (${label}): ${ratio.toFixed(2)}:1 (must be >= 4.5:1)`);
    }
  }
  return floor;
}

export function lintEmailHtml(html, options = {}) {
  const { isFragment = false, label = 'email.html' } = options;
  const floor = [];
  const reflex = [];
  const finish = [];

  const bytes = Buffer.byteLength(html, 'utf8');
  const kb = Number((bytes / 1024).toFixed(2));

  // === FLOOR GATES (Hard Fail) ===
  if (!isFragment) {
    if (!/<!DOCTYPE html>/i.test(html)) floor.push('Missing <!DOCTYPE html> declaration.');
    if (!/<html[^>]*lang="[^"]+"/i.test(html)) floor.push('Missing lang attribute on <html> for screen-reader accessibility.');
    if (!/<meta[^>]*name="viewport"/i.test(html)) floor.push('Missing responsive viewport <meta> tag.');
    if (!/\{%\s*unsubscribe/i.test(html)) floor.push('Missing mandatory Klaviyo {% unsubscribe %} compliance tag.');
    if (bytes > 95 * 1024) floor.push(`HTML size is ${kb} KB — exceeds 95 KB hard ceiling (Gmail clips at 102 KB after tracking overhead).`);
  }

  // Forbidden modern web-only CSS / unsafe tags
  if (/<script[\s>]/i.test(html)) floor.push('Forbidden <script> tag found (stripped/flagged by email clients).');
  if (/display\s*:\s*(flex|inline-flex|grid|inline-grid)/i.test(html)) floor.push('Forbidden CSS flexbox/grid layout detected (breaks Outlook).');
  if (/position\s*:\s*(fixed|absolute)/i.test(html)) floor.push('Forbidden CSS position: fixed/absolute detected (unsupported in email clients).');

  // Klaviyo Hybrid region validation
  const regionTags = html.match(/<[a-z0-9]+[^>]*data-klaviyo-region="true"[^>]*>/gi) || [];
  if (regionTags.length === 0) {
    floor.push('No data-klaviyo-region="true" drop zones found — template will not be editable in Klaviyo drag-and-drop.');
  }
  for (const tag of regionTags) {
    if (!/^<td\b/i.test(tag)) {
      floor.push(`data-klaviyo-region="true" must sit on a <td> element (found: ${tag.slice(0, 60)}).`);
    }
    if (!/data-klaviyo-region-width-pixels="\d+"/i.test(tag)) {
      floor.push(`Missing explicit data-klaviyo-region-width-pixels on Klaviyo region: ${tag.slice(0, 60)}.`);
    }
  }

  // Duplicate class attributes check
  const dupClass = html.match(/<[a-z0-9]+[^>]*\bclass="[^"]*"[^>]*\bclass="[^"]*"[^>]*>/gi) || [];
  if (dupClass.length > 0) {
    floor.push(`Duplicate class attribute on element: ${dupClass[0].slice(0, 80)}`);
  }

  // Image hygiene: alt required, no empty src, no hallucinated stock/placeholder domains
  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  const forbiddenUrlPattern = /(example\.com|placeholder\.com|via\.placeholder|loremflickr|unsplash\.com\/random|picsum\.photos)/i;
  let placeholderImgCount = 0;
  for (const img of imgTags) {
    if (!/\balt="/i.test(img)) {
      floor.push(`Image missing alt attribute: ${img.slice(0, 80)}`);
    }
    const srcMatch = img.match(/\bsrc="([^"]*)"/i);
    if (!srcMatch || !srcMatch[1].trim()) {
      floor.push(`Image has empty src attribute: ${img.slice(0, 80)}`);
    } else {
      const src = srcMatch[1];
      if (forbiddenUrlPattern.test(src)) {
        floor.push(`Hallucinated/forbidden placeholder URL detected: ${src}`);
      }
      if (/assets\/placeholders\//i.test(src)) {
        placeholderImgCount++;
      }
    }
  }

  // Layout tables should declare role="presentation"
  const tableTags = html.match(/<table\b[^>]*>/gi) || [];
  const missingRoleTables = tableTags.filter((t) => !/role="presentation"/i.test(t));
  if (missingRoleTables.length > 0) {
    floor.push(`${missingRoleTables.length} layout <table> tag(s) missing role="presentation".`);
  }

  // Unresolved template token check (excluding valid Klaviyo tags)
  const unresolvedTokens = html.match(/\{\{tokens\.[a-zA-Z0-9_.]+\}\}/g) || [];
  if (!isFragment && unresolvedTokens.length > 0) {
    floor.push(`Unresolved design tokens found: ${[...new Set(unresolvedTokens)].join(', ')}`);
  }

  // === REFLEX GATES (AI-Slop & Deliverability Warnings) ===
  if (!isFragment && bytes > 80 * 1024 && bytes <= 95 * 1024) {
    reflex.push(`HTML size is ${kb} KB — above 80 KB safe target (watch Gmail 102 KB clipping after Klaviyo tracking links).`);
  }

  // Dark mode guardrails
  if (!isFragment) {
    if (!/name="color-scheme"/i.test(html)) reflex.push('Missing <meta name="color-scheme" content="light dark"> tag.');
    if (!/prefers-color-scheme:\s*dark/i.test(html)) reflex.push('Missing @media (prefers-color-scheme: dark) dark-mode rules.');
    if (!/\[data-ogsc\]/i.test(html)) reflex.push('Missing [data-ogsc] Outlook dark-mode selector.');
  }

  // Multi-column MSO ghost table check
  const hasMultiCol = /class="[^"]*\bstack-col\b[^"]*"/i.test(html);
  if (hasMultiCol && !/<!--\[if mso\]>/i.test(html)) {
    reflex.push('Multi-column layout (.stack-col) missing <!--[if mso]> ghost table for Outlook.');
  }

  // Live text ratio (anti image-only spam check)
  if (!isFragment) {
    const visibleText = html
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&[a-z#0-9]+;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const wordCount = visibleText ? visibleText.split(' ').length : 0;
    if (wordCount < 40) {
      reflex.push(`Low live text count (${wordCount} words) — image-heavy emails risk spam filtering.`);
    }
  }

  // === FINISH GATES (Craft Advisories) ===
  if (!isFragment && !/&zwnj;&nbsp;/i.test(html)) {
    finish.push('Missing zero-width preheader padding hack (&zwnj;&nbsp;) to prevent inbox snippet bleed.');
  }
  if (placeholderImgCount > 0) {
    finish.push(`${placeholderImgCount} swappable placeholder image slot(s) active — swap with hosted Klaviyo/CDN URLs before live send.`);
  }

  return {
    label,
    ok: floor.length === 0,
    stats: {
      bytes,
      kb,
      klaviyoRegions: regionTags.length,
      klaviyoBlocks: (html.match(/class="[^"]*\bklaviyo-block\b[^"]*"/gi) || []).length,
      images: imgTags.length
    },
    floor,
    reflex,
    finish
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
    console.log(`\n[EDS LINT] ${report.label}`);
    console.log(`  Size: ${report.stats.kb} KB | Klaviyo Regions: ${report.stats.klaviyoRegions} | Editable Blocks: ${report.stats.klaviyoBlocks} | Images: ${report.stats.images}`);
    console.log(`  FLOOR  (${report.floor.length}): ${report.floor.length === 0 ? 'PASS' : 'FAIL'}`);
    for (const msg of report.floor) console.log(`    ✗ ${msg}`);
    console.log(`  REFLEX (${report.reflex.length}): ${report.reflex.length === 0 ? 'CLEAN' : 'WARN'}`);
    for (const msg of report.reflex) console.log(`    ! ${msg}`);
    console.log(`  FINISH (${report.finish.length}):`);
    for (const msg of report.finish) console.log(`    · ${msg}`);
  }

  process.exit(report.ok ? 0 : 1);
}
