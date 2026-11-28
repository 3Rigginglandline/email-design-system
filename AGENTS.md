# AGENTS.md

This repository is an open-source **Email Design System (EDS)** and cross-agent skill maintained by **FlowCandy**.

## Repo Map
- `skills/email-design-system/SKILL.md` — Primary agent instructions for building, styling, auditing, and exporting Klaviyo drag-and-drop emails.
- `skills/email-design-system/blocks/` — Canonical modular HTML blocks (`HDR-01`..`FTR-03`) + `manifest.json`.
- `skills/email-design-system/blueprints/` — 14 DTC retention flow blueprints.
- `skills/email-design-system/tokens/` — Base neutral `default-tokens.json` and `brand-dna.template.md`.
- `skills/email-design-system/references/` — Brand Rules SOP, Visual Hierarchy & QC Checklist, Klaviyo Hybrid spec, and Flow Blueprints guide.
- `skills/email-design-system/scripts/` — Zero-dependency Node CLI tools (`build-email.mjs`, `lint-email.mjs`, `lint-all.mjs`, `build-gallery.mjs`, `render-preview.mjs`, `push-klaviyo.mjs`).
- `docs/` — Static GitHub Pages interactive block gallery & preview assets.

## Verification Before Any Commit
Run `npm test` to rebuild the gallery data and lint every block and all 14 compiled flow blueprints. Every output must pass all **Floor** gates with zero errors and stay under the **80KB** target (hard fail at **95KB**).
