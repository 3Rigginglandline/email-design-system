# Changelog

All notable changes to `flowcandy/email-design-system` are documented in this file.

## [1.0.0] - 2026-11-29

### Added
- Cross-agent Open Skill (`skills/email-design-system/SKILL.md`) with `.claude-plugin`, `.codex-plugin`, and `.agents/plugins` manifests.
- 5 atomic primitives (`ATOM-PREHEADER`, `ATOM-BTN`, `ATOM-BADGE`, `ATOM-SPACER`, `ATOM-LOGO`) and 56 modular Klaviyo drag-and-drop (`USER_DRAGGABLE`) email blocks across 15 categories with `blocks/manifest.json`.
- Individual PNG preview images for all 56 blocks (`docs/assets/blocks/*.png`).
- Clear "Bring Your Own Brand" SOP (`references/brand-rules-and-dna.md`) and Brand DNA token templates (`tokens/default-tokens.json`, `tokens/brand-dna.template.md`).
- Zero-dependency Node CLI scripts to compose any block stack (`build-email.mjs`), verify Klaviyo/HTML safety (`lint-email.mjs`, `lint-all.mjs`), render previews (`render-preview.mjs`), build the gallery (`build-gallery.mjs`), and optionally push directly to Klaviyo (`push-klaviyo.mjs`).
- Static GitHub Pages interactive block gallery (`docs/index.html`) with Desktop (600px) / Mobile (375px), Light / Dark toggles, and one-click Copy Klaviyo HTML.
