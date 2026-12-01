# Changelog

All notable changes to `flowcandy/email-design-system` are documented in this file.

## [1.2.0] - 2026-12-01

### Added
- **4 new P0 modular Klaviyo Hybrid (`USER_DRAGGABLE`) email blocks** — completing the milestone catalog of **100 modular blocks across 16 categories**:
  - `DYN-05` — Dynamic Replenishment / 1-Click Reorder Card (`Dynamic Product Blocks`)
  - `DYN-06` — Transactional Shipping & Delivery Status Card (`Dynamic Product Blocks`)
  - `SUB-03` — Cancelled Subscription Winback & 1-Click Reactivation Card (`Subscription & Billing`)
  - `RET-14` — Loyalty VIP Tier Status & Progress Bar Card (`Social Proof & Retention`)
- **10 turnkey Klaviyo flow recipes** (`skills/email-design-system/recipes/*.json` + `references/flow-recipes.md`) ready for one-command compilation via `--config`: Welcome #1 & #2, Abandoned Checkout, Browse Abandonment, Order & Shipping Confirmation, Post-Purchase Review & Care, Replenishment Reorder, Active Subscription Refill, BFCM Flash Sale, and Churn Winback.
- **5 WCAG-AA-verified Brand DNA theme presets** (`skills/email-design-system/themes/*.json`): `bw-base`, `clinical-longevity`, `botanical-skincare`, `bold-streetwear`, and `luxury-carry`.
- **Copy-paste Prompt Cookbook & Agency Setup** (`PROMPTS.md`) covering Website URL onboarding, Meta Ad Library onboarding, Klaviyo MCP winning-email extraction, full-flow sprints, and multi-client `brands/<client>/tokens.json` architecture.
- **Gallery data upgrades (`build-gallery.mjs`):** Includes `themes`, `recipes`, `default_tokens`, `shell_html`, and raw block templates in `window.EDS_GALLERY_DATA` to power the Live 5-Theme Brand Switcher and Full-Flow Previewer in `docs/index.html`.

### Fixed
- **Production placeholder URLs (`build-email.mjs`, `build-gallery.mjs`):** Default production `assetPrefix` and gallery `klaviyo_html` now emit hosted GitHub Pages placeholder URLs (`https://flowcandy.github.io/email-design-system/assets/placeholders/`) instead of broken relative `./assets/placeholders/` paths while keeping `--preview` and `--asset-prefix` overrideable for local rendering.
- **Template compiler (`build-email.mjs`):** Added nested `{{#if tokens.path}}...{{else}}...{{/if}}` conditional support for adaptive logo tokens, clean `previewMode` handling for Klaviyo tags (`{% unsubscribe_link %}`, `{% manage_preferences_link %}`, `{{ organization.* }}`, `{% for %}`/`{% endfor %}`, `{% if %}`/`{% endif %}`), and skill-relative resolution for `--config` and `--tokens`.
- **HTML, Outlook, Dark Mode & Klaviyo editability across blocks & `_shell.html`:** Fixed nested `<a>` unsubscribe tags in `FTR-01..03,05`, corrupted MSO ghost-table interleaving across 17 multi-column blocks, unclickable `KPF-02` cards, dynamic line-item/shipping/portal URLs in `DYN-01/04`, `SUB-01`, `REV-06`, `CPN-05`, dark-mode contrast in `PROD-07` and 30 light/muted blocks, Outlook `<a>`-wrapping-`<table>` and `float: right` rules, `.klaviyo-image-block` editability across 13 blocks + `RET-08`, and `ATOM-BTN` / `ATOM-LOGO` parity.
- **Linter hardening (`lint-email.mjs`, `lint-all.mjs`):** Added automated checks for nested `<a>` (including `{% unsubscribe '...' %}` inside `<a>`), relative `src="./"` in full builds, corrupted MSO ghost-table interleaving, `<a>` wrapping `<table>`, inline `float: right`, `--tokens` WCAG AA CLI validation, and full validation of `themes/*.json` and `recipes/*.json`.
- **Klaviyo API push & preview scripts (`push-klaviyo.mjs`, `render-preview.mjs`):** Bumped Klaviyo API revision to `2025-10-15` (overrideable via `KLAVIYO_API_REVISION`), aligned Universal Content names with `manifest.json` `klaviyo_name`, fixed `/api/template-universal-content/` docs, added 429 retry backoff, and fixed `render-preview.mjs` CLI argument parsing, dynamic full-page height capture, and genuine `@media (prefers-color-scheme: dark)` emulation.
- **Cross-agent install DX (`SKILL.md`, `references/*`, plugin manifests):** Replaced hardcoded repo-root paths with skill-relative paths for `npx skills add` installs, fixed `.dm-bg` → `.dm-canvas` in `klaviyo-hybrid-spec.md`, and synced `package.json`, `AGENTS.md`, `.claude-plugin/*`, `.codex-plugin/*`, and `.agents/plugins/marketplace.json` to `1.2.0`.

## [1.1.0] - 2026-11-29

### Added
- **40 new modular Klaviyo Hybrid (`USER_DRAGGABLE`) email blocks** benchmarked across 70+ leading DTC brands (bringing the complete library from 56 → **96 modular blocks** across **16 categories**):
  - **Subscription & Billing (new category):** `SUB-01` (Upcoming Refill Action Card), `SUB-02` (Failed Payment Dunning Recovery Card)
  - **Banners & Headers:** `BAN-04` (Live Countdown Bar), `BAN-05` (Marquee Ticker Strip), `HDR-04` (Promo-Pill & Co-Branded Collab Header)
  - **Editorial, Specs & Scheduling:** `TEXT-05` (Nutrition/Hardware Spec Table), `TEXT-06` (Newsletter Masthead & 3-Col Article Feed), `TEXT-07` (AM-to-PM Routine / Recipe Card), `TEXT-08` (Post-Purchase Care & Wash Guide), `TEXT-09` (Peak-Season Shipping Cutoff Calendar)
  - **Products & Personalization:** `PROD-06` (Colorway/Flavor Swatch Strip), `PROD-07` (Own-SKU Comparison Matrix), `PROD-08` (Spend-Threshold GWP / Starter Kit Unboxing), `PROD-09` (Ecosystem Compatibility Add-Ons), `PROD-10` (Apparel Fit Spectrum & Model Stats), `PROD-11` (Custom Monogram / Engraving / Formula Label), `PROD-12` (Digital E-Gift Card)
  - **Dynamic & Reviews:** `DYN-04` (Transactional Order & Shipping Summary), `REV-05` (Medical Advisory / Expert Spotlight), `REV-06` (1-Click Star Rating Review Request)
  - **Offers, Routing & Retention:** `CAT-04` (Story-Bubble Circular Nav), `CAT-05` (Shop-by-Budget Gift Guide), `CPN-04` (Cost-Per-Serving Receipt), `CPN-05` (Mystery Gift Reveal), `CPN-06` (Sub vs. One-Time Dual Offer), `CPN-07` (Daily Deal + Stacked Jump-List), `CTA-04` (Quiz Entry Card), `CTA-05` (HSA/FSA + 0% APR BNPL), `CTA-06` (Multi-Audience Split CTA Row), `BRND-04` (Certifications & Traceability), `BRND-05` (Omnichannel Retail Locator), `BRND-06` (1-for-1 Social Impact Counter), `RET-09` (90-Day Milestone Timeline), `RET-10` (Visual Product Poll Grid), `RET-11` (SMS Early-Access Mockup & App Drop), `RET-12` (Biometric App Recap Card), `RET-13` (VIP Club Gate & Giveaway), `PLAIN-02` (Research-TOC Hybrid Letter), `FTR-04` (FDA Compliance Band), `FTR-05` (Mobile Chevron Nav Footer)
- Rendered Retina PNG previews for all 96 blocks (`docs/assets/blocks/*.png`), updated hero & workflow banners, URL hash deep-linking in `docs/index.html`, and full 96-block GitHub landing page in `README.md`.

## [1.0.0] - 2026-11-29

### Added
- Cross-agent Open Skill (`skills/email-design-system/SKILL.md`) with `.claude-plugin`, `.codex-plugin`, and `.agents/plugins` manifests.
- 5 atomic primitives (`ATOM-PREHEADER`, `ATOM-BTN`, `ATOM-BADGE`, `ATOM-SPACER`, `ATOM-LOGO`) and 56 modular Klaviyo drag-and-drop (`USER_DRAGGABLE`) email blocks across 15 categories with `blocks/manifest.json`.
- Individual PNG preview images for all 56 blocks (`docs/assets/blocks/*.png`).
- Clear "Bring Your Own Brand" SOP (`references/brand-rules-and-dna.md`) and Brand DNA token templates (`tokens/default-tokens.json`, `tokens/brand-dna.template.md`).
- Zero-dependency Node CLI scripts to compose any block stack (`build-email.mjs`), verify Klaviyo/HTML safety (`lint-email.mjs`, `lint-all.mjs`), render previews (`render-preview.mjs`), build the gallery (`build-gallery.mjs`), and optionally push directly to Klaviyo (`push-klaviyo.mjs`).
- Static GitHub Pages interactive block gallery (`docs/index.html`) with Desktop (600px) / Mobile (375px), Light / Dark toggles, and one-click Copy Klaviyo HTML.
