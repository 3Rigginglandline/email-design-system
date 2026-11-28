---
name: email-design-system
description: Build production-ready, Klaviyo drag-and-drop (USER_DRAGGABLE) DTC ecommerce and newsletter emails using FlowCandy's open-source modular Email Design System (45+ blocks, 14 retention flow blueprints, Brand DNA token hooks, and automated inbox/Klaviyo QA linting). Use when creating marketing emails, retention flows, Klaviyo templates, Universal Content blocks, or auditing email HTML.
---

# Email Design System (by FlowCandy)

Build modular, inbox-safe, **Klaviyo drag-and-drop (`USER_DRAGGABLE`)** emails that marketers can edit visually without returning to AI.

## Core Principles

1. **Lego-Brick Composition:** Never write raw email layouts from scratch when a battle-tested block exists in `blocks/manifest.json`. Pick exact block IDs (`HDR-01`, `HERO-01`, `PROD-02`, `COMP-01`, `FTR-01`) and assemble them cleanly.
2. **Klaviyo Drag-and-Drop Native:** Every output MUST preserve valid `data-klaviyo-region="true"` drop zones and `.klaviyo-block` (`klaviyo-text-block`, `klaviyo-image-block`) editable wrappers so end users can click-edit headlines, body copy, CTAs, and swap photos inside Klaviyo.
3. **Design-First, Copy-Fits-Layout:** Respect every block's slot word-count contract in `blocks/manifest.json`. Never stuff paragraphs into 2- or 3-column cards.
4. **Zero Invented Assets:** Use real user-supplied product URLs and images. When real URLs aren't provided, emit clean, aspect-ratio-locked swappable `klaviyo-image-block` placeholders — NEVER invent fake CDN URLs or hallucinated product links.
5. **Hard Quality Floor:** Every compiled email MUST pass `scripts/lint-email.mjs` with **0 Floor errors** and stay under **80KB** (hard fail at **95KB** so Klaviyo's tracking overhead never triggers Gmail's 102KB clip limit).

---

## Workflow: Building an Email

### Step 1 — Pre-Flight (Brand DNA & Real Material)
Check the workspace for `brand-dna.md` or `tokens.json` (or `skills/email-design-system/tokens/default-tokens.json` if none exists).
- If the user provides a store URL, brand book, DNA card, or reference screenshots, follow `references/brand-rules-and-dna.md` to populate `tokens.json` mapped to the **8 Brand Rules** (Web vs. Custom font, Fallback font, Text hierarchy, Layout/Mobile/Dark Mode, Button/CTA, Logo, Color, Footer).
- Ask once (if missing and critical) for: brand name, primary offer/goal, real product URLs/images (or confirm swappable Klaviyo image slots), and target Klaviyo flow/campaign.

### Step 2 — Choose Blueprint & Blocks (State Your Plan First)
Consult `blocks/manifest.json` (and `references/flow-blueprints.md` for retention flows). Before generating code, state your brief plan:
- **Email Goal & Flow Type** (e.g., Welcome #1, Abandoned Cart, Product Launch, Plain-Text Founder Note)
- **Ordered Block Stack** (exact 1:1 IDs, e.g., `BAN-01 → HDR-01 → HERO-01 → PROD-03 → BRND-02 → REV-01 → CTA-03 → FTR-01`)
- **Surface Rhythm** (alternating `bg_surface` → `bg_muted` → `bg_accent_dark` so sections breathe)
- **Dynamic Klaviyo Tags Used** (e.g., `{{ first_name|default:'there' }}`, `{{ event.extra.line_items }}`, `{% coupon_code %}`, `{% unsubscribe %}`)

### Step 3 — Compile Klaviyo Hybrid HTML + Universal Content Blocks
Use the included builder script or assemble directly from the canonical block templates in `blocks/`:
```bash
node skills/email-design-system/scripts/build-email.mjs \
  --blueprint skills/email-design-system/blueprints/welcome-01.json \
  --tokens ./tokens.json \
  --out ./output/welcome-01.html \
  --universal-dir ./output/universal-blocks/
```
You can also write a custom blueprint JSON specifying `blocks: [{ id: "HERO-01", overrides: { ... } }, ...]` and compile it with `build-email.mjs`.

### Step 4 — Verify Against Quality Gates (Floor / Reflex / Finish)
Always run the static linter after generating any email:
```bash
node skills/email-design-system/scripts/lint-email.mjs ./output/welcome-01.html
```
- **Floor gates MUST be 0 failures** before handing off.
- **Reflex warnings** should be resolved or explicitly justified to the user.
- If Chromium/Playwright is available, run visual verification at Desktop (600px), Mobile (375px), and Dark Mode:
```bash
node skills/email-design-system/scripts/render-preview.mjs ./output/welcome-01.html --dark --mobile
```

### Step 5 — Deliver & Optionally Push to Klaviyo
Hand off:
1. The compiled Hybrid `.html` file ready for *Klaviyo → Content → Templates → Import*
2. Individual Universal Content block files (1:1 named `HDR-01.html`, `HERO-01.html`, etc.)
3. The lint receipt (byte size vs. 80KB budget, Floor/Reflex/Finish summary, editable region count)
4. If the user has `KLAVIYO_API_KEY` set and asks to push directly:
```bash
node skills/email-design-system/scripts/push-klaviyo.mjs ./output/welcome-01.html --mode hybrid --name "Welcome #1"
node skills/email-design-system/scripts/push-klaviyo.mjs ./output/universal-blocks/ --mode universal
```

---

## Auditing an Existing Email (`/eds audit`)
When asked to audit an existing email HTML file:
1. Run `node skills/email-design-system/scripts/lint-email.mjs <file> --json`
2. Review against `references/visual-hierarchy-and-qc.md` (Floor / Reflex / Finish + FlowCandy Design QC Checklist)
3. Report concrete, prioritized fixes (never rewrite the file unless asked to redesign/fix it).

---

## Reference Index (Read Only What You Need)
- `blocks/manifest.json` — Machine-readable catalog of all atomic primitives & modular blocks, slot word limits, and dynamic tags.
- `references/brand-rules-and-dna.md` — FlowCandy's 8 Brand Rules + "Bring Your Own Brand" SOP.
- `references/visual-hierarchy-and-qc.md` — Visual Hierarchy rules, FlowCandy QC Checklist, and Floor/Reflex/Finish anti-slop gates.
- `references/klaviyo-hybrid-spec.md` — Exact `USER_DRAGGABLE` markup, Universal Content API, dark-mode defense, and Outlook Word-engine rules.
- `references/flow-blueprints.md` — Guide to all 14 DTC retention flow blueprints and recommended block stacks.
