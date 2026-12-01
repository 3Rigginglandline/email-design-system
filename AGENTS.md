# AGENTS.md

This repository is an open-source **Email Design System (EDS)** maintained by **FlowCandy** — a modular library of **100 Klaviyo drag-and-drop (`USER_DRAGGABLE`) email blocks across 16 categories**, 5 atomic primitives, 10 turnkey flow recipes, and 5 WCAG-AA Brand DNA themes.

## Repo Map
- `skills/email-design-system/SKILL.md` — Primary agent instructions for picking blocks, applying Brand DNA tokens, compiling recipes, and exporting to Klaviyo.
- `skills/email-design-system/blocks/` — 100 canonical modular HTML blocks (`HDR-01`..`SUP-02`, including `DYN-05`, `DYN-06`, `SUB-03`, `RET-14`), 5 atoms, `_shell.html`, and `manifest.json`.
- `skills/email-design-system/recipes/` — 10 turnkey Klaviyo flow recipes (`welcome-1.json`..`winback-reactivation.json`) compatible with `build-email.mjs --config`.
- `skills/email-design-system/themes/` — 5 WCAG-AA-verified Brand DNA theme presets (`bw-base.json`, `clinical-longevity.json`, `botanical-skincare.json`, `bold-streetwear.json`, `luxury-carry.json`) compatible with `--tokens`.
- `skills/email-design-system/tokens/` — Neutral `default-tokens.json` and `brand-dna.template.md`.
- `skills/email-design-system/references/` — `brand-rules-and-dna.md` (Bring Your Own Brand guide), `flow-recipes.md`, and `klaviyo-hybrid-spec.md`.
- `skills/email-design-system/scripts/` — Zero-dependency Node CLI tools (`build-email.mjs`, `lint-email.mjs`, `lint-all.mjs`, `build-gallery.mjs`, `render-preview.mjs`, `push-klaviyo.mjs`).
- `PROMPTS.md` — Copy-paste Prompt Cookbook for URL/Ad/MCP onboarding, full-flow sprints, and multi-client Klaviyo agency setups.
- `docs/` — Static GitHub Pages interactive block gallery, Live 5-Theme Brand Switcher, Full-Flow Previewer (`docs/index.html`), and preview images for every block (`docs/assets/blocks/*.png`).

## Verification Before Any Commit
Run `npm test` to rebuild `docs/gallery-data.js` and verify all 100 modular blocks, 5 themes (WCAG AA), and 10 flow recipes compile cleanly and pass HTML/Outlook/Klaviyo Hybrid checks.
