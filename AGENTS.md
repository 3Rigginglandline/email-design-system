# AGENTS.md

This repository is an open-source **Email Design System (EDS)** maintained by **FlowCandy** — a modular library of 96 Klaviyo drag-and-drop (`USER_DRAGGABLE`) email blocks and 5 atomic primitives.

## Repo Map
- `skills/email-design-system/SKILL.md` — Primary agent instructions for picking blocks, applying Brand DNA tokens, and exporting to Klaviyo.
- `skills/email-design-system/blocks/` — 96 canonical modular HTML blocks (`HDR-01`..`SUP-02`), 5 atoms, `_shell.html`, and `manifest.json`.
- `skills/email-design-system/tokens/` — Neutral `default-tokens.json` and `brand-dna.template.md`.
- `skills/email-design-system/references/` — `brand-rules-and-dna.md` (Bring Your Own Brand guide) and `klaviyo-hybrid-spec.md`.
- `skills/email-design-system/scripts/` — Zero-dependency Node CLI tools (`build-email.mjs`, `lint-email.mjs`, `lint-all.mjs`, `build-gallery.mjs`, `render-preview.mjs`, `push-klaviyo.mjs`).
- `docs/` — Static GitHub Pages interactive block gallery (`docs/index.html`) and preview images for every block (`docs/assets/blocks/*.png`).

## Verification Before Any Commit
Run `npm test` to rebuild `docs/gallery-data.js` and verify all 96 modular blocks compile cleanly and pass HTML/Klaviyo syntax checks.
