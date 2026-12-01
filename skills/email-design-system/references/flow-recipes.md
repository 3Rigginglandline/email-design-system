# Turnkey Klaviyo Flow Recipes & Brand Theme Presets

Skip blank-canvas assembly. This skill ships **10 production-ready Klaviyo flow recipes** (`recipes/*.json`) and **5 WCAG-AA-verified Brand DNA theme presets** (`themes/*.json`). Mix and match any recipe with any theme — or your own `./tokens.json` — in a single command.

---

## 1. Compile Any Recipe + Any Theme in One Command

### Inside This Repository
```bash
npm run build -- \
  --config skills/email-design-system/recipes/abandoned-checkout.json \
  --tokens skills/email-design-system/themes/clinical-longevity.json \
  --out ./output/abandoned-checkout.html \
  --universal-dir ./output/universal-blocks/
```

### When Installed via `npx skills add flowcandy/email-design-system`
Run `scripts/build-email.mjs` relative to your installed skill directory (for example `.agents/skills/email-design-system` or `.claude/skills/email-design-system`):

```bash
SKILL_DIR=".agents/skills/email-design-system"

node "$SKILL_DIR/scripts/build-email.mjs" \
  --config "$SKILL_DIR/recipes/welcome-1.json" \
  --tokens ./tokens.json \
  --out ./output/welcome-1.html \
  --universal-dir ./output/universal-blocks/
```

Verify inbox safety, WCAG AA contrast, Gmail 102 KB ceiling, and Klaviyo `USER_DRAGGABLE` markup before importing:

```bash
node "$SKILL_DIR/scripts/lint-email.mjs" ./output/welcome-1.html
```

---

## 2. The 10 Turnkey Klaviyo Flow Recipes (`recipes/*.json`)

Every recipe uses exact block IDs from the 100-block catalog (`blocks/manifest.json`), alternates light/muted/dark surfaces for visual rhythm, and ends with a Klaviyo compliance footer (`{% unsubscribe %}`).

| Recipe File | Klaviyo Trigger | Ordered Block Stack | Highlights |
| :--- | :--- | :--- | :--- |
| `welcome-1.json` | Subscribed to List (Immediate) | `BAN-01`, `HDR-01`, `HERO-01`, `CPN-01`, `PROD-03`, `BRND-01`, `BRND-02`, `FTR-01` | Brand intro, dynamic `WELCOME15` coupon, 3-col best sellers, Us vs. Them |
| `welcome-2.json` | Subscribed to List (Day 2–3, Non-Buyer) | `HDR-01`, `TEXT-02`, `BRND-04`, `REV-05`, `REV-02`, `CTA-04`, `FTR-01` | Founder letter, certifications, expert authority, reviews, 60-second quiz |
| `abandoned-checkout.json` | Started Checkout (1–4 hrs) | `BAN-01`, `HDR-03`, `HERO-03`, `DYN-01`, `REV-01`, `CTA-05`, `CTA-03`, `FTR-02` | Dynamic cart line items, HSA/FSA & 0% BNPL strip, 5-star review, 30-day guarantee |
| `browse-abandonment.json` | Viewed Product (2 hrs) | `HDR-01`, `DYN-02`, `REV-02`, `PROD-07`, `SUP-02`, `CTA-03`, `FTR-02` | Above-the-fold viewed SKU, own-SKU comparison matrix, compact FAQ |
| `post-purchase-confirm.json` | Placed / Fulfilled Order | `HDR-01`, `HERO-03`, `DYN-04`, `DYN-06`, `PROD-09`, `SUP-01`, `FTR-01` | Order receipt summary, 4-step shipping tracker, "Pairs Well With" cross-sell |
| `post-purchase-review.json` | Delivered + 10–14 Days | `HDR-01`, `REV-06`, `TEXT-08`, `KPF-01`, `RET-04`, `FTR-01` | 1-click star rating above the fold, care guide, catalog feed, Give $20 / Get $20 |
| `replenishment-reorder.json` | Placed Order + 25–45 Days (Non-Sub) | `BAN-01`, `HDR-01`, `HERO-03`, `DYN-05`, `RET-09`, `CPN-04`, `RET-05`, `FTR-01` | 1-click reorder card, 90-day milestone timeline, cost-per-serving, Subscribe & Save |
| `subscription-refill.json` | Upcoming Charge (3–5 Days Out) | `HDR-03`, `SUB-01`, `RET-14`, `PROD-09`, `FTR-04`, `FTR-01` | Swap/Skip/Delay action card, VIP tier progress bar, add-ons, FDA/clinical footnote |
| `bfcm-flash-sale.json` | Campaign / Peak Promo | `BAN-04`, `HDR-04`, `HERO-04`, `CPN-06`, `BAN-05`, `CAT-05`, `CPN-07`, `TEXT-09`, `FTR-01` | Live countdown, Subscribe vs. One-Time offer, ticker, shop-by-budget, deal jump-list |
| `winback-reactivation.json` | Cancelled Sub / 60–90d Lapsed | `HDR-01`, `HERO-03`, `SUB-03`, `CPN-05`, `CTA-02`, `FTR-02` | Cancelled sub 1-click reactivation, mystery gift reveal, Stay vs. Opt-Down split |

---

## 3. The 5 WCAG-AA Brand DNA Theme Presets (`themes/*.json`)

Every preset matches `tokens/default-tokens.json` and has been mathematically verified for **≥ 4.5:1 WCAG AA contrast** across all foreground/background color pairs (body text, muted copy, buttons, eyebrows, badges, dark bands, stars, and status callouts).

| Theme File | Aesthetic / Vertical Vibe | Typography (Display / Body) | Button Radius | Min WCAG Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `bw-base.json` | Clean B&W Editorial (Neutral Starter) | Georgia / System Sans | `4px` | `5.88:1` |
| `clinical-longevity.json` | Deep Navy & Clinical Slate (Supplements / Biotech) | Source Serif 4 / Inter | `4px` | `5.46:1` |
| `botanical-skincare.json` | Warm Cream & Forest Moss (Skincare / Wellness) | Playfair Display / DM Sans | `999px` (pill) | `5.74:1` |
| `bold-streetwear.json` | High-Contrast Ink & Crimson (Apparel / Performance) | Space Grotesk / Inter | `0px` (sharp) | `5.34:1` |
| `luxury-carry.json` | Warm Sand, Espresso & Charcoal (Carry / Craft) | Libre Baskerville / Inter | `6px` | `5.61:1` |

> **Tip:** Copy the closest preset to `./tokens.json`, swap in your brand name, hex codes, logo URLs, and footer links, and every recipe instantly re-skins to your store.

---

## 4. Customizing a Recipe & Importing Into Klaviyo

### Overriding Copy, Images, or Block Order
Copy any file from `recipes/` into your workspace (e.g., `./emails/welcome-1.json`) and edit its `blocks` array. Each entry accepts an `id` plus an optional `overrides` map matching the slot names in `blocks/manifest.json`:

```json
{
  "id": "welcome-1",
  "email_title": "Welcome to Acme — 15% off inside",
  "preheader": "Your single-use code is ready.",
  "blocks": [
    { "id": "BAN-01", "overrides": { "banner_text": "Free shipping over $50 · 60-day guarantee" } },
    { "id": "HDR-01" },
    { "id": "HERO-01", "overrides": { "headline": "Built for quieter mornings.", "cta_label": "Shop Now" } },
    { "id": "CPN-01" },
    { "id": "FTR-01" }
  ]
}
```

### Importing Into Klaviyo (Hybrid Template vs. Universal Content)
- **Full Drag-and-Drop Email (Hybrid `USER_DRAGGABLE`):** Upload `./output/<recipe>.html` in **Klaviyo → Content → Templates → Import**, or run `push-klaviyo.mjs ./output/<recipe>.html --mode hybrid --name "EDS | Welcome #1"`. Marketers can click-edit text, swap images, and drag blocks right inside Klaviyo.
- **Reusable Modular Blocks (Universal Content):** Upload individual files from `./output/universal-blocks/` via `push-klaviyo.mjs ./output/universal-blocks/ --mode universal` so your team can drag saved `EDS | <ID>` sections into any campaign or flow.
