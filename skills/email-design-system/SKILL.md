---
name: email-design-system
description: Build modular, Klaviyo drag-and-drop (USER_DRAGGABLE) eCommerce emails using FlowCandy's open-source Email Design System — 100 black-and-white foundational email blocks across 16 categories, 10 turnkey flow recipes, 5 WCAG-AA Brand DNA themes, and 1:1 Klaviyo Universal Content export.
---

# Email Design System (by FlowCandy)

Build modular, inbox-safe emails in **Klaviyo's drag-and-drop editor** using **100 modular email blocks across 16 categories**. Out of the box, the blocks are intentionally clean black-and-white foundations — layer your brand on top (or pick one of 5 ready-to-use `themes/*.json` presets), compile any custom stack or turnkey flow recipe (`recipes/*.json`), and export editable `USER_DRAGGABLE` templates + 1:1 Universal Content blocks.

> **Path Note:** All paths below (`scripts/`, `blocks/`, `tokens/`, `themes/`, `recipes/`, `references/`) are **relative to this skill directory** (the folder containing this `SKILL.md`, e.g. `.agents/skills/email-design-system/`, `.claude/skills/email-design-system/`, or `skills/email-design-system/`). Resolve `<SKILL_DIR>` to that folder when running CLI commands from a user's project workspace.

## Core Principles

1. **Modular Lego-Brick Blocks:** Always pick exact block IDs from `blocks/manifest.json` (`HDR-01`, `HERO-01`, `PROD-03`, `DYN-05`, `BRND-02`, `FTR-01`) or start from a pre-built flow recipe in `recipes/*.json` rather than inventing ad-hoc email tables.
2. **Klaviyo Drag-and-Drop Editable:** Every block preserves `data-klaviyo-region="true"` drop zones and `.klaviyo-block` (`klaviyo-text-block`, `klaviyo-image-block`) wrappers so marketers can click-edit copy, swap photos, and drag blocks inside Klaviyo without returning to AI.
3. **Layer On Your Brand:** Start from the neutral black-and-white base (`tokens/default-tokens.json`) or one of the 5 starter themes (`themes/*.json`), then onboard the user's brand into `./tokens.json` + `./brand-dna.md` (or `brands/<client>/tokens.json` for agencies).
4. **Real Assets Only:** Use real product URLs and hosted images provided by the user. Otherwise keep clean swappable `klaviyo-image-block` placeholders (production builds automatically default to hosted GitHub Pages placeholder URLs so pasted HTML never renders broken relative `./` images in Klaviyo).

---

## Workflow 1 — Onboard a Brand (`"Onboard email-design-system to https://yoursite.com"`)

When a user asks to onboard their brand:
1. **Fetch & Inspect:** Read the user's homepage (and key product/about pages), plus any extra references they share (**Meta Ad Library / ad URLs**, **previous winning emails via Klaviyo MCP**, **Figma boards**, or a **Brand DNA card**). See `PROMPTS.md` (in the repo root) for copy-paste onboarding and multi-client agency prompts.
2. **Extract Visual System:** Pull palette (`bg_canvas`, `bg_surface`, `bg_muted`, `bg_dark`, `accent_primary`, `accent_text`, `text_primary`), display & body fonts + email-safe fallbacks, button radius (`0px` / `4px` / `999px`), logo URLs (`logo_light_url`, `logo_dark_url`, `logo_width`), and voice/tone.
3. **Save & Verify Reusable Brand Files:** Write `./tokens.json` (matching `tokens/default-tokens.json`) and `./brand-dna.md` (matching `tokens/brand-dna.template.md`), then verify WCAG AA (>= 4.5:1) contrast:
```bash
node <SKILL_DIR>/scripts/lint-email.mjs --tokens ./tokens.json
```

See `references/brand-rules-and-dna.md` for full details.

---

## Workflow 2 — Build a Modular Email or Full Flow for Klaviyo

1. **Pick Blocks or a Turnkey Flow Recipe:**
   - Browse all 100 blocks across 16 categories in `blocks/manifest.json` (honoring each block's slot word-count limits), **OR**
   - Pick a pre-built flow blueprint from `recipes/*.json` (`welcome-1.json`, `welcome-2.json`, `abandoned-checkout.json`, `browse-abandonment.json`, `post-purchase-confirm.json`, `post-purchase-review.json`, `replenishment-reorder.json`, `subscription-refill.json`, `bfcm-flash-sale.json`, `winback-reactivation.json`). See `references/flow-recipes.md`.
2. **Compile Klaviyo Hybrid HTML + Universal Content Blocks:**
```bash
# Option A — Compile a turnkey flow recipe with a brand theme
node <SKILL_DIR>/scripts/build-email.mjs \
  --config recipes/abandoned-checkout.json \
  --tokens themes/clinical-longevity.json \
  --out ./output/abandoned-checkout.html \
  --universal-dir ./output/universal-blocks/

# Option B — Compile any custom ordered block stack with your brand's ./tokens.json
node <SKILL_DIR>/scripts/build-email.mjs \
  --blocks BAN-01,HDR-01,HERO-01,PROD-03,REV-01,FTR-01 \
  --title "Your Email Subject" \
  --preheader "Short inbox preview snippet" \
  --tokens ./tokens.json \
  --out ./output/email.html \
  --universal-dir ./output/universal-blocks/
```
*(Pass `--preview` to resolve Klaviyo dynamic tags for local browser/screenshot preview; omit `--preview` for production Klaviyo output with hosted placeholder URLs and live Django tags.)*
3. **Verify Inbox, Outlook, Dark-Mode, Contrast & Klaviyo Syntax:**
```bash
node <SKILL_DIR>/scripts/lint-email.mjs ./output/email.html --tokens ./tokens.json
```
4. **Optional — Render Full-Height Desktop, Mobile & Dark-Mode PNG Previews:**
```bash
node <SKILL_DIR>/scripts/render-preview.mjs ./output/email.html --mobile --dark --out-dir ./output/previews/
```
5. **Export to Klaviyo:**
   - Upload `./output/email.html` in *Klaviyo → Content → Templates → Import*, **OR**
   - Push directly via API if `KLAVIYO_API_KEY` is set (uses revision `2025-10-15`, overrideable via `KLAVIYO_API_REVISION`):
```bash
node <SKILL_DIR>/scripts/push-klaviyo.mjs ./output/email.html --mode hybrid --name "My Email"
node <SKILL_DIR>/scripts/push-klaviyo.mjs ./output/universal-blocks/ --mode universal
```

## Reference Files
- `blocks/manifest.json` — All **100 modular blocks across 16 categories**, 5 atomic primitives, slot limits, and preview image paths (`docs/assets/blocks/<ID>.png`).
- `recipes/` & `references/flow-recipes.md` — 10 turnkey Klaviyo flow blueprints ready for `--config`.
- `themes/` — 5 WCAG-AA-verified Brand DNA theme presets ready for `--tokens` (`bw-base`, `clinical-longevity`, `botanical-skincare`, `bold-streetwear`, `luxury-carry`).
- `references/brand-rules-and-dna.md` — How to make it look like your brand (website onboarding, ad URLs, previous emails via MCP, Figma boards).
- `references/klaviyo-hybrid-spec.md` — Klaviyo `USER_DRAGGABLE` regions, Universal Content export (`/api/template-universal-content/`), Outlook & dark-mode guidelines.
- `PROMPTS.md` (repo root) — Copy-paste Prompt Cookbook for URL/Ad/MCP onboarding, full-flow sprints, and multi-client Klaviyo agency setups.
