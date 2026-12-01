# Email Design System — Copy-Paste Prompt Cookbook

High-signal prompts for **Claude Code**, **Cursor**, **Codex**, and **Antigravity** once you have installed `email-design-system`:

```bash
npx skills add flowcandy/email-design-system
```

Every prompt below compiles clean, inbox-safe **Klaviyo Hybrid (`USER_DRAGGABLE`)** templates plus **1:1 Universal Content blocks** — zero generic AI slop.

---

## 1. Two-Minute Website URL Onboarding

Use this first on any new store. It extracts your visual system, voice rules, and merchandising proof into reusable `./tokens.json` and `./brand-dna.md` files.

```text
Use the email-design-system skill to onboard our brand from https://YOURSTORE.com
(inspect the homepage, 2 best-seller product pages, and the About/FAQ page).

1. Create ./tokens.json matching skills/email-design-system/tokens/default-tokens.json
   with our exact hex palette, display & body font stacks (+ email-safe fallbacks),
   button/card border-radius (0px, 4px, 6px, or 999px), logo URLs, and footer links.
2. Verify every foreground/background color pair meets >= 4.5:1 WCAG AA contrast
   (including buttons, eyebrows, muted copy, and dark bands).
3. Create ./brand-dna.md matching brand-dna.template.md with our positioning,
   voice rules, forbidden clichés, top 3 SKUs (real URLs & image URLs), USPs,
   social proof stats, and default welcome offer.
4. Build a quick smoke-test preview using recipes/welcome-1.json + ./tokens.json
   and run lint-email.mjs to confirm 0 errors.
```

---

## 2. Meta Ad Library & Static Ad Onboarding

Already have winning Meta static ads or landing pages? Match your email creative directly to your highest-ROAS acquisition hooks so post-click scent stays 100% consistent.

```text
Use the email-design-system skill. I'm sharing screenshots / URLs of our top-performing
Meta Ad Library static ads and landing page:
- Ad / LP references: [PASTE URLS OR ATTACH SCREENSHOTS]

1. Extract the visual hierarchy (background tones, primary CTA color, badge/pill style,
   typography contrast, and sharp vs. rounded corners) into ./tokens.json (WCAG AA >= 4.5:1).
2. Capture the winning hook angles, objection handlers, and proof points in ./brand-dna.md.
3. Build a matching Welcome #1 email starting from recipes/welcome-1.json, overriding
   HERO-01, CPN-01, BRND-01, and BRND-02 copy so the email mirrors our top Meta ad angle
   while staying within every block's manifest.json word-count limits.
4. Compile to ./output/welcome-1-ad-matched.html and verify with lint-email.mjs.
```

---

## 3. Pull Winning Past Emails via Klaviyo MCP

Connected to Klaviyo via MCP? Audit what already prints revenue in the account and upgrade the winners into modular, drag-and-drop editable EDS templates.

```text
Use Klaviyo MCP together with the email-design-system skill.

1. Pull our top 5 highest-revenue campaigns and top 3 performing flow emails from the
   last 90 days (include open rate, click rate, placed-order revenue, subject lines,
   and offer structures).
2. Summarize what converts best for our list (tone, offer framing, hero structure,
   proof types, and SKU merchandising) and save those patterns into ./brand-dna.md.
3. Map our #1 winning campaign structure onto exact block IDs from blocks/manifest.json
   (no custom ad-hoc HTML tables), compile it with ./tokens.json to
   ./output/winning-template-v2.html + ./output/universal-blocks/, and run lint-email.mjs.
4. Keep every text and image region Klaviyo USER_DRAGGABLE so our retention team can
   duplicate and edit future sends directly inside Klaviyo without touching code.
```

---

## 4. Single Promo & Full-Flow Sprint Prompts

### 4A. Single Campaign / Flash Sale / Product Launch
```text
Use the email-design-system skill with ./tokens.json and ./brand-dna.md.

Build a [BFCM Flash Sale / Product Launch / Restock] campaign for:
- Offer / Angle: [e.g., 25% off sitewide + free travel pouch at $100+, ends Sunday 11:59 PM]
- Featured SKUs (name, price, URL, image URL):
  1. [SKU 1]
  2. [SKU 2]
  3. [SKU 3]

Start from recipes/bfcm-flash-sale.json (or select 6–9 blocks from blocks/manifest.json
with alternating light/muted/dark surfaces). Respect every slot's max_words limit,
keep total HTML well under 85 KB (Gmail clips at 102 KB), compile to
./output/campaign.html + ./output/universal-blocks/, and run lint-email.mjs.
```

### 4B. Full 6-Flow Lifecycle Sprint (Turnkey Klaviyo Stack)
```text
Use the email-design-system skill with ./tokens.json and ./brand-dna.md to generate
our core 6-flow Klaviyo lifecycle suite in one sprint:

1. Welcome #1 & #2           -> recipes/welcome-1.json, recipes/welcome-2.json
2. Abandoned Checkout        -> recipes/abandoned-checkout.json
3. Browse Abandonment        -> recipes/browse-abandonment.json
4. Post-Purchase (Confirm + Review) -> recipes/post-purchase-confirm.json, recipes/post-purchase-review.json
5. Replenishment Reorder     -> recipes/replenishment-reorder.json
6. Churn Winback             -> recipes/winback-reactivation.json

For each recipe:
- Copy into ./emails/<recipe>.json and tailor all copy overrides to our brand voice
  and real product URLs/images (preserve all Klaviyo dynamic tags like
  {{ event.extra.checkout_url }}, {{ event.Name }}, and {% coupon_code %}).
- Compile to ./output/flows/<recipe>.html and export shared blocks to ./output/universal-blocks/.
- Lint every compiled file with lint-email.mjs and report a summary table
  (file, block count, KB size, Klaviyo regions, PASS/FAIL).
```

### 4C. Pre-Send Dark Mode, Outlook & 102 KB Audit
```text
Run lint-email.mjs on every HTML file in ./output/ and check:
1. Total file size is under 90 KB (safe margin below Gmail's 102 KB clip limit).
2. Zero relative ./assets/placeholders/ URLs remain in production HTML.
3. All Klaviyo dynamic variables, coupon tags, and {% unsubscribe %} compliance links
   are intact and never nested inside duplicate <a> tags.
4. Render desktop, mobile, and dark-mode previews with render-preview.mjs and flag any
   contrast, wrapping, or logo visibility issues before we push to Klaviyo.
```

---

## 5. For Klaviyo Agencies (Multi-Client Architecture)

Running retention for 5–50 DTC clients? Keep one shared EDS engine and isolate every client's Brand DNA, flow configs, and compiled HTML under `brands/<client-slug>/`:

```text
agency-email-workspace/
├── brands/
│   ├── helix-labs/
│   │   ├── brand-dna.md          # Voice, offers, top SKUs, Klaviyo notes
│   │   ├── tokens.json           # Client colors, fonts, logos, radii (WCAG AA)
│   │   ├── emails/               # Client-customized recipe JSONs
│   │   └── output/               # Compiled Hybrid HTML + universal-blocks/
│   ├── verdant-apothecary/
│   │   ├── brand-dna.md
│   │   ├── tokens.json
│   │   ├── emails/
│   │   └── output/
│   └── kestrel-carry/
│       └── ...
```

### Build & Lint Any Client in One Line
```bash
CLIENT="helix-labs"
npm run build -- \
  --config "brands/$CLIENT/emails/abandoned-checkout.json" \
  --tokens "brands/$CLIENT/tokens.json" \
  --out "brands/$CLIENT/output/abandoned-checkout.html" \
  --universal-dir "brands/$CLIENT/output/universal-blocks/"

npm run lint -- "brands/$CLIENT/output/abandoned-checkout.html"
```

### Safe Per-Client Klaviyo API Push
Scope `KLAVIYO_API_KEY` inline per command (never store client private keys in git or global shell history):

```bash
KLAVIYO_API_KEY="pk_client_private_key" \
  npm run push:klaviyo -- \
    "brands/$CLIENT/output/abandoned-checkout.html" \
    --mode hybrid \
    --name "EDS | Abandoned Checkout"

KLAVIYO_API_KEY="pk_client_private_key" \
  npm run push:klaviyo -- \
    "brands/$CLIENT/output/universal-blocks/" \
    --mode universal
```

### Agency Client-Onboarding Prompt (< 10 Minutes per New Retainer)
```text
Onboard a new agency client using email-design-system:
- Client slug: [client-slug]
- Store URL: https://[client-domain].com
- Starting theme inspiration: skills/email-design-system/themes/[closest-theme].json

Create brands/[client-slug]/tokens.json and brands/[client-slug]/brand-dna.md,
customize recipes/welcome-1.json, recipes/abandoned-checkout.json, and
recipes/post-purchase-confirm.json into brands/[client-slug]/emails/, compile all
three into brands/[client-slug]/output/ (plus universal-blocks/), and run
lint-email.mjs on every output file.
```
