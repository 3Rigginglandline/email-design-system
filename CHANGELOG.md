# Changelog

All notable changes to `flowcandy/email-design-system` are documented in this file.

## [1.0.0] - 2026-11-28

### Added
- Cross-agent Open Skill (`skills/email-design-system/SKILL.md`) with `.claude-plugin`, `.codex-plugin`, and `.agents/plugins` manifests.
- 5 atomic primitives (`ATOM-PREHEADER`, `ATOM-BTN`, `ATOM-BADGE`, `ATOM-SPACER`, `ATOM-LOGO`) and 48 modular Klaviyo Hybrid (`USER_DRAGGABLE`) email blocks across 14 categories with machine-readable `blocks/manifest.json`.
- 14 DTC retention flow blueprints (Welcome, Active on Site, Browse Abandonment, Abandoned Cart, Abandoned Checkout, Post-Purchase, Cross-Sell, Replenishment, Subscription Upsell, Quiz / Routine Finder, Price Drop, Back in Stock, Loyalty / Store Credit & Referral, Winback / Sunset, plus Plain-Text Founder Note).
- Lightweight Brand DNA token schema (`tokens/default-tokens.json`, `tokens/brand-dna.template.md`) and Bring Your Own Brand SOP mapped to FlowCandy's 8 Brand Rules.
- Zero-dependency Node toolchain: `build-email.mjs`, `lint-email.mjs` (Floor / Reflex / Finish gates + 80KB/95KB Gmail clip check + WCAG contrast + Klaviyo hybrid validator), `lint-all.mjs`, `build-gallery.mjs`, `render-preview.mjs`, and `push-klaviyo.mjs`.
- Static GitHub Pages interactive gallery (`docs/index.html`) with Desktop (600px) / Mobile (375px), Light / Dark mode toggles, slot anatomy inspection, and one-click Copy Klaviyo HTML.
