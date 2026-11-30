# Changelog

All notable changes to `flowcandy/email-design-system` are documented in this file.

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
