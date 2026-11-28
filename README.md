<div align="center">

<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/hero-dark.png">
    <img alt="Email Design System — Klaviyo drag-and-drop emails your designer won't hate." src="docs/assets/hero-light.png" width="900">
  </picture>
</h1>

**An open-source Email Design System & agent skill that builds Klaviyo drag-and-drop emails your designer won't hate.<br>56 modular blocks. 16 retention flow blueprints. Zero raw-HTML lock-in.**

[![GitHub stars](https://img.shields.io/github/stars/flowcandy/email-design-system?style=flat-square&color=161614)](https://github.com/flowcandy/email-design-system/stargazers)
[![skills.sh installs](https://img.shields.io/badge/skills.sh-flowcandy%2Femail--design--system-9a3412?style=flat-square)](https://skills.sh)
[![CI](https://img.shields.io/github/actions/workflow/status/flowcandy/email-design-system/ci.yml?branch=main&style=flat-square&label=CI)](.github/workflows/ci.yml)
[![Klaviyo Hybrid](https://img.shields.io/badge/Klaviyo-USER__DRAGGABLE-161614?style=flat-square)](skills/email-design-system/references/klaviyo-hybrid-spec.md)
[![MIT license](https://img.shields.io/badge/license-MIT-555555?style=flat-square)](LICENSE)

**[Live Block Gallery](https://flowcandy.github.io/email-design-system/) · [FlowCandy Systems Library](https://flowcandy.com/systems-library) · [Changelog](CHANGELOG.md)**

[Install](#install) · [Visual Preview](#visual-preview--what-it-makes) · [How a Build Runs](#how-a-build-runs) · [Block Catalog](#block-catalog) · [Retention Flows](#retention-flow-blueprints) · [Bring Your Brand](#bring-your-own-brand) · [Klaviyo Export](#klaviyo-drag-and-drop-export) · [Quality Gates](#quality-gates)

<br>

<code>npx skills add flowcandy/email-design-system</code>

<br><br>

<img src="docs/assets/workflow-strip.png" alt="Plain-English prompt becomes linted desktop/mobile email blocks editable directly in Klaviyo's drag-and-drop editor" width="900" />

</div>

<br>

Ask your agent in plain words:

- *"Build Email #1 of our Welcome Flow using our `brand-dna.md` — hero, 15% coupon box, 3-column best sellers, Us vs. Them comparison, and footer."*
- *"Create an Abandoned Cart email with Klaviyo dynamic cart line items, a 5-star customer review card, and a 30-day guarantee strip."*
- *"Give me a Back-in-Stock alert email for our Hero Serum and push it to Klaviyo as a Hybrid drag-and-drop template."*
- *"Audit `./campaign.html` against the Email Design System QC checklist and verify Gmail 102KB clipping, dark mode, and mobile stacking."*

The agent picks exact Lego-brick block IDs, respects strict word-count slot contracts, lints the output for inbox safety, and exports a **Klaviyo `USER_DRAGGABLE` template + Universal Content blocks** your team can edit visually in seconds.

---

## Why an Email Design System (Not Another AI Prompt)?

Most AI-generated emails fail in production for the same five reasons:

1. **They lock you into raw HTML.** Changing one headline or swapping a product photo means going back to AI or calling a developer.
2. **They look like AI slop.** Walls of text inside 3-column cards, four competing CTAs, no visual pacing, and generic stock vibes.
3. **They break in real inboxes.** Outlook Word-engine table collapse, vanished transparent logos in dark mode, and Gmail clipping your unsubscribe footer past 102KB.
4. **They invent fake assets.** Broken placeholder URLs and hardcoded cart items that break in Klaviyo flows.
5. **Every email is a one-off.** Zero component reuse across Welcome, Cart, Post-Purchase, and Campaigns.

**Email Design System** gives your AI agent the exact modular architecture FlowCandy has built for hundreds of DTC brands: **battle-tested Lego-brick blocks**, **clean Brand DNA token hooks**, **automated inbox linting**, and **Klaviyo drag-and-drop editability out of the box**.

---

## Visual Preview — What It Makes

<table>
  <tr>
    <td width="20%" valign="top"><a href="docs/index.html"><img src="docs/assets/previews/welcome-01.png" alt="Welcome #1 email preview" /></a></td>
    <td width="20%" valign="top"><a href="docs/index.html"><img src="docs/assets/previews/abandon-cart.png" alt="Abandoned Cart dynamic email preview" /></a></td>
    <td width="20%" valign="top"><a href="docs/index.html"><img src="docs/assets/previews/campaign-launch.png" alt="Product Launch Campaign preview" /></a></td>
    <td width="20%" valign="top"><a href="docs/index.html"><img src="docs/assets/previews/post-purchase.png" alt="Post-Purchase & Referral preview" /></a></td>
    <td width="20%" valign="top"><a href="docs/index.html"><img src="docs/assets/previews/plain-text-founder.png" alt="Plain-Text Personal Founder Note preview" /></a></td>
  </tr>
  <tr>
    <td><b>Welcome #1</b><br/><sub>Hero, Coupon, Best Sellers &amp; Us vs. Them</sub></td>
    <td><b>Abandoned Cart</b><br/><sub>Dynamic Cart Loop, Reviews &amp; Guarantee</sub></td>
    <td><b>Product Launch</b><br/><sub>Editorial Hero, Press, Bundle &amp; FAQ</sub></td>
    <td><b>Post-Purchase</b><br/><sub>Order Progress, Routine, SMS &amp; Referral</sub></td>
    <td><b>Founder Note</b><br/><sub>1:1 Plain-Text · High Deliverability</sub></td>
  </tr>
</table>

Browse all **56 blocks** and **16 flow blueprints** live with Desktop (600px) / Mobile (375px) + Light / Dark toggles and one-click **Copy Klaviyo HTML** in the **[Live Block Gallery](https://flowcandy.github.io/email-design-system/)** (or open [`docs/index.html`](docs/index.html) locally).

---

## Install

Works with any host that reads [Agent Skills](https://skills.sh) — including **Antigravity**, **Claude Code**, **Cursor**, **Codex**, **Gemini CLI**, **GitHub Copilot**, **Windsurf**, and **Cline**:

```bash
npx skills add flowcandy/email-design-system
```

| Harness | Install / Invoke |
| :--- | :--- |
| **Universal (`skills.sh`)** | `npx skills add flowcandy/email-design-system` |
| **Claude Code Plugin** | `/plugin marketplace add flowcandy/email-design-system` → `/plugin install email-design-system@flowcandy-email-design-system` |
| **Local CLI / CI** | `git clone https://github.com/flowcandy/email-design-system` → `npm test` |
| **No CLI / Marketers** | Open the **[Live Block Gallery](https://flowcandy.github.io/email-design-system/)** and click **Copy Klaviyo HTML** on any block or flow |

---

## How a Build Runs

1. **Pre-Flight (Brand + Real Assets):** Reads `brand-dna.md` / `tokens.json` (colors, font stack, fallbacks, button radius, logo, footer legal). Uses your real product URLs — or emits clean, swappable `klaviyo-image-block` placeholders. Never invents broken URLs.
2. **Block Selection (Lego-Brick Assembly):** Picks exact block IDs from [`blocks/manifest.json`](skills/email-design-system/blocks/manifest.json) and enforces each block's copy-length contract so headlines and multi-column cards never overflow.
3. **Klaviyo Hybrid Compilation:** Wraps editable regions in `data-klaviyo-region="true"` with `.klaviyo-text-block` / `.klaviyo-image-block` slots and exports matching **Universal Content** snippets using a 1:1 naming convention.
4. **Automated Quality Gates:** Runs `node skills/email-design-system/scripts/lint-email.mjs` (80KB Gmail clip budget, Outlook ghost tables, dark-mode contrast, Klaviyo tags, alt text) plus optional Desktop/Mobile/Dark Chromium visual inspection.

```bash
# Compile any blueprint with your brand tokens + export Universal Content blocks
node skills/email-design-system/scripts/build-email.mjs \
  --blueprint skills/email-design-system/blueprints/welcome-01.json \
  --tokens ./tokens.json \
  --out ./output/welcome-01.html \
  --universal-dir ./output/universal-blocks/

# Verify Floor / Reflex / Finish quality gates
node skills/email-design-system/scripts/lint-email.mjs ./output/welcome-01.html

# Render Desktop (600px), Mobile (375px), and Dark Mode PNG previews
node skills/email-design-system/scripts/render-preview.mjs ./output/welcome-01.html --mobile --dark
```

---

## Block Catalog

Every block uses a **1:1 ID convention** mirroring saved **Klaviyo Universal Content** names, includes Outlook `<!--[if mso]>` ghost tables and dark-mode `[data-ogsc]` guards, and lives as a standalone file in [`skills/email-design-system/blocks/`](skills/email-design-system/blocks/).

### Atomic Primitives (5)
[`ATOM-PREHEADER`](skills/email-design-system/blocks/atoms/ATOM-PREHEADER.html) (hidden preview + `&zwnj;&nbsp;` padding) · [`ATOM-BTN`](skills/email-design-system/blocks/atoms/ATOM-BTN.html) (bulletproof CTA, ≥44px tap target) · [`ATOM-BADGE`](skills/email-design-system/blocks/atoms/ATOM-BADGE.html) (eyebrow pills) · [`ATOM-SPACER`](skills/email-design-system/blocks/atoms/ATOM-SPACER.html) (Outlook-safe spacing) · [`ATOM-LOGO`](skills/email-design-system/blocks/atoms/ATOM-LOGO.html) (dark-mode-safe logo)

### Modular Blocks (56 Blocks Across 15 Categories)

| Category | Block IDs | Included Variants |
| :--- | :--- | :--- |
| **Headers** | `HDR-01` – `HDR-03` | Minimal centered logo · Logo + nav links · Split logo + utility CTA |
| **Banners** | `BAN-01` – `BAN-03` | Free shipping strip · Urgency promo bar · VIP / store credit alert |
| **Heroes** | `HERO-01` – `HERO-05` | Full-bleed image + live text · Split 50/50 editorial · Typography-first (no-image-safe) · Dark launch hero · Back-in-stock alert hero |
| **Text & Editorial** | `TEXT-01` – `TEXT-04` | Single-column editorial · Founder letter card · Numbered 3-step routine · Ingredient / material anatomy breakdown |
| **Product Blocks** | `PROD-01` – `PROD-05` | Single spotlight · 2-column grid · 3-column best sellers · Alternating Z-pattern feature · Bundle & Save tiered card |
| **Dynamic Products** | `DYN-01` – `DYN-03` | Abandoned Cart / Checkout line-items loop · Browse Abandonment viewed item · Back-in-Stock / Price Drop dynamic card |
| **Klaviyo Feeds** | `KPF-01` – `KPF-02` | 2-column & 3-column Klaviyo catalog recommendation feeds |
| **Categories** | `CAT-01` – `CAT-03` | 2×2 visual category grid · Horizontal 3-tile strip · Category pill/button nav |
| **Coupons & Offers** | `CPN-01` – `CPN-03` | Dynamic `{% coupon_code %}` dashed box · Tiered savings breakdown · Secondary dark promo banner |
| **CTA & Conversion** | `CTA-01` – `CTA-03` | High-contrast centered CTA · Dual-path Stay vs. Opt-Down · Risk-reversal 30-day guarantee seal |
| **Brand & Comparison** | `BRND-01` – `BRND-03` | 3-column USP bar · **Us vs. Them** comparison table · Brand manifesto callout |
| **Reviews & UGC** | `REV-01` – `REV-04` | 5-star featured quote · 2-column verified reviews · Before & After visual proof · UGC 3-photo strip |
| **Social Proof & Retention** | `RET-01` – `RET-08` (`+RET-05B`) | "As Seen In" press bar · 3-metric proof-stat bar · **SMS tap-to-text (`sms://`)** · **Give \$20 / Get \$20 Referral** · **Subscribe & Save perks** · **Loyalty / Store Credit balance** · **1-Click Zero-Party Poll** (`{% update_property_link %}`) · Video thumbnail + play overlay · Order milestone progress bar |
| **Support & FAQ** | `SUP-01` – `SUP-02` | Customer care concierge · Compact FAQ Q&A block |
| **Footers & Plain-Text** | `PLAIN-01`, `FTR-01` – `FTR-03` | 1:1 plain-text founder note · Full DTC footer · Minimal editorial footer · Plain-text compliance sign-off (all with `{% unsubscribe %}` & `{{ organization.full_address }}`) |

---

## Retention Flow Blueprints

All **16 ready-to-compile blueprints** live in [`skills/email-design-system/blueprints/`](skills/email-design-system/blueprints/) (documented in [`references/flow-blueprints.md`](skills/email-design-system/references/flow-blueprints.md)):

- **Pre-Purchase:** `welcome-01` · `active-on-site` · `browse-abandon` · `abandon-cart` · `abandon-checkout`
- **Post-Purchase & LTV:** `post-purchase` · `cross-sell` · `replenishment` · `subscription-upsell` · `quiz-routine-finder`
- **Lifecycle & Campaigns:** `price-drop` · `back-in-stock` · `loyalty-credits-referral` · `winback-sunset` · `campaign-launch` · `plain-text-founder`

---

## Bring Your Own Brand

This repo ships a **neutral, high-craft base system** — not 50 generic themes — so your emails look like *your* brand.

Follow the 2-minute **[Bring Your Own Brand SOP](skills/email-design-system/references/brand-rules-and-dna.md)** (mapped to FlowCandy's **8 Brand Rules**: Web vs. Custom Fonts, Fallbacks, Text Hierarchy, Layout/Mobile/Dark Mode, Buttons/CTAs, Logo, Color, and Footer):

1. Copy [`tokens/brand-dna.template.md`](skills/email-design-system/tokens/brand-dna.template.md) and [`tokens/default-tokens.json`](skills/email-design-system/tokens/default-tokens.json).
2. Point your AI agent at your store URL, brand book/Figma, Brand DNA card, or favorite ad/email screenshots.
3. Compile any block or flow with `--tokens ./tokens.json`.

*(For deeper creative direction playbooks, moodboarding SOPs, and Klaviyo growth trainings, explore the free [FlowCandy Systems Library](https://flowcandy.com/systems-library).)*

---

## Klaviyo Drag-and-Drop Export

Every generated email is built to be **edited visually inside Klaviyo** without returning to AI:

- **Hybrid Email Templates (`editor_type: USER_DRAGGABLE`):** Uses `data-klaviyo-region="true"` drop zones and `.klaviyo-text-block` / `.klaviyo-image-block` slots so marketers click-edit text, swap photos, and drag in saved blocks directly in Klaviyo.
- **Universal Content Blocks:** Export individual 1:1 named blocks (`HDR-01.html`, `PROD-02.html`, `FTR-01.html`) to populate your Klaviyo Universal Content library.
- **Zero-setup import:** Upload any compiled `.html` file via *Klaviyo → Content → Templates → Import*.
- **Optional API push:** Set `KLAVIYO_API_KEY` (or test with `--dry-run`) and run:

```bash
node skills/email-design-system/scripts/push-klaviyo.mjs ./output/welcome-01.html --mode hybrid --name "Welcome #1"
node skills/email-design-system/scripts/push-klaviyo.mjs ./output/universal-blocks/ --mode universal
```

*(Core tokens and blocks are CRM-agnostic under the hood — Klaviyo is first-class in v1, with adapter hooks ready for Omnisend, Mailchimp, and HubSpot.)*

---

## Quality Gates

Inspired by [Hallmark](https://github.com/nutlope/hallmark)'s tiered gates and FlowCandy's **Design Quality Control Checklist** ([`references/visual-hierarchy-and-qc.md`](skills/email-design-system/references/visual-hierarchy-and-qc.md)):

- **Floor (Hard Fail — Never Ships):** Invalid `data-klaviyo-region` nesting · Missing `{% unsubscribe %}` · HTML > 95KB (Gmail clips at 102KB; warns at 80KB) · Forbidden flexbox/grid/`<script>` · Broken or hallucinated image URLs · Missing `alt` or `role="presentation"` · Token contrast < 4.5:1.
- **Reflex (AI-Slop & Deliverability Warnings):** HTML > 80KB · Low live-text ratio (< 40 words) · Multi-column block missing `<!--[if mso]>` ghost table · Missing dark-mode `color-scheme` / `[data-ogsc]` guards.
- **Finish (Craft Advisories):** Zero-width preheader padding (`&zwnj;&nbsp;`) · Unswapped placeholder image slot reminder.

---

## It's Working If…

- `npm test` compiles all 16 flow blueprints and passes all 56 blocks + 16 flows with **0 Floor errors** and largest email **~30 KB** (well under the 80 KB target).
- Importing any compiled `.html` into Klaviyo opens cleanly in the **drag-and-drop editor** where headlines, body copy, buttons, and images are clickable and editable.
- Opening `docs/index.html` lets you toggle Desktop (600px) / Mobile (375px) and Light / Dark mode across every block and flow and copy valid Klaviyo HTML in one click.

## When *Not* to Use This Skill

- **Pure 1:1 personal outreach with zero layout chrome** → use `PLAIN-01` or Klaviyo's native text-only editor.
- **Heavy interactive AMP / CSS-checkbox carousels** → most inboxes strip them; use our universal 1-click poll block (`RET-06`) powered by `{% update_property_link %}` instead.
- **Non-Klaviyo native drag-and-drop editors (Omnisend, HubSpot)** → compiled HTML works anywhere as custom HTML; native adapters for other CRMs are slated for v2 / community PRs.

---

## Contributing & License

Contributions are welcome — new blocks, CRM export adapters (Omnisend, Mailchimp, HubSpot), linter checks, and flow blueprints. See [CONTRIBUTING.md](CONTRIBUTING.md).

**MIT License** — use it, fork it, ship it for your own brand or your agency's clients.

---

## About

Maintained by **[FlowCandy](https://flowcandy.com)** — we've built hundreds of Email Design Systems and retention programs for DTC brands.

- Explore our free SOPs, playbooks, and trainings in the **[FlowCandy Systems Library](https://flowcandy.com/systems-library)**
- Inspired by the open-source Agent Skill craftsmanship of **[diagram-design](https://github.com/cathrynlavery/diagram-design)** (Cathryn Lavery) and **[Hallmark](https://github.com/nutlope/hallmark)** (Together AI / Nutlope)

If this saves your team hours every week, **star the repo** so other brands and marketers can find it.
