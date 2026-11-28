# 14 DTC Retention Flow Blueprints

Derived from FlowCandy's production 2026 Klaviyo retention programs. Every blueprint is stored as a ready-to-compile JSON file in `skills/email-design-system/blueprints/` and can be compiled directly with `scripts/build-email.mjs`.

| # | Blueprint File | Flow Purpose | Recommended Block Stack |
| :-: | :--- | :--- | :--- |
| 1 | `welcome-01.json` | **Pre-Purchase Welcome #1** (Incentive + brand intro + best sellers) | `BAN-01` → `HDR-01` → `HERO-01` → `CPN-01` → `PROD-03` → `BRND-01` → `FTR-01` |
| 2 | `active-on-site.json` | **Active on Site** (Soft re-entry for returning visitors who didn't view a SKU) | `HDR-01` → `HERO-03` → `CAT-01` → `REV-01` → `CTA-01` → `FTR-01` |
| 3 | `browse-abandon.json` | **Browse Abandonment** (Dynamic viewed product + objection buster) | `HDR-01` → `DYN-02` → `BRND-02` → `REV-02` → `CTA-03` → `FTR-01` |
| 4 | `abandon-cart.json` | **Abandoned Cart** (Dynamic cart items + reviews + risk reversal) | `BAN-01` → `HDR-01` → `HERO-03` → `DYN-01` → `REV-01` → `CTA-03` → `FTR-01` |
| 5 | `abandon-checkout.json` | **Abandoned Checkout** (High-intent recovery + urgency + support) | `BAN-02` → `HDR-01` → `DYN-01` → `CPN-01` → `BRND-01` → `CTA-03` → `FTR-01` |
| 6 | `post-purchase.json` | **New Customer Post-Purchase** (Order status + how-to + SMS/referral) | `HDR-01` → `HERO-03` → `RET-08` → `TEXT-03` → `RET-03` → `RET-04` → `FTR-01` |
| 7 | `cross-sell.json` | **Cross-Sell Flow** (Complementary pairings + bundle savings) | `HDR-02` → `HERO-02` → `PROD-05` → `KPF-01` → `REV-01` → `FTR-01` |
| 8 | `replenishment.json` | **Replenishment Reminder** (Timed refill + Subscribe & Save upgrade) | `HDR-01` → `HERO-02` → `PROD-01` → `RET-05` → `CTA-01` → `FTR-01` |
| 9 | `subscription-upsell.json` | **Subscription Upsell** (Convert repeat buyers to auto-delivery) | `BAN-01` → `HDR-01` → `HERO-04` → `RET-05` → `BRND-02` → `CTA-01` → `FTR-01` |
| 10 | `quiz-routine-finder.json` | **Quiz / Routine Finder** (1-click zero-party segmentation + personalized routine) | `HDR-01` → `HERO-02` → `RET-06` → `TEXT-03` → `PROD-02` → `FTR-01` |
| 11 | `price-drop.json` | **Price Drop Alert** (Dynamic savings highlight + urgency) | `BAN-02` → `HDR-01` → `DYN-03` → `REV-01` → `KPF-02` → `FTR-01` |
| 12 | `back-in-stock.json` | **Back-in-Stock Alert** (High-demand restock FOMO + social proof) | `BAN-02` → `HDR-01` → `HERO-05` → `DYN-03` → `REV-04` → `FTR-01` |
| 13 | `loyalty-credits-referral.json` | **Loyalty / Store Credits & Referral** (Expiring credits + Give \$20 / Get \$20) | `BAN-03` → `HDR-01` → `RET-05B` → `PROD-02` → `RET-04` → `FTR-01` |
| 14 | `winback-sunset.json` | **Winback & Sunset Re-engagement** (High-value offer or clean opt-down) | `HDR-01` → `HERO-03` → `CPN-01` → `RET-06` → `CTA-02` → `FTR-02` |
| + | `campaign-launch.json` | **Product Launch Campaign** (Editorial hero + press + bundle + FAQ) | `BAN-01` → `HDR-02` → `HERO-01` → `RET-01` → `TEXT-04` → `PROD-05` → `REV-03` → `FTR-01` |
| + | `plain-text-founder.json` | **Plain-Text Personal Founder Note** (1:1 letter for Welcome/VIP/Winback) | `PLAIN-01` → `FTR-03` |
