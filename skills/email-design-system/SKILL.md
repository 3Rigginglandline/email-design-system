---
name: email-design-system
description: Build modular, Klaviyo drag-and-drop (USER_DRAGGABLE) eCommerce emails tailored exactly to your brand — 100 black-and-white foundational email blocks across 16 categories you style to your own brand, with 1:1 Klaviyo Universal Content export.
---

# Email Design System (by Will Evans / FlowCandy)

Build modular, inbox-safe emails in **Klaviyo's drag-and-drop editor** tailored exactly to your brand using **100 modular email blocks across 16 categories**. Out of the box, the blocks are intentionally clean black-and-white foundations — style them to your own brand (`tokens.json` + `brand-dna.md`) and export editable `USER_DRAGGABLE` templates + 1:1 Universal Content blocks.

> **Path Note:** All paths below (`scripts/`, `blocks/`, `tokens/`, `references/`) are **relative to this skill directory** (the folder containing this `SKILL.md`, e.g. `.agents/skills/email-design-system/`, `.claude/skills/email-design-system/`, or `skills/email-design-system/`). Resolve `<SKILL_DIR>` to that folder when running CLI commands from a user's project workspace.

## Core Principles

1. **Modular Lego-Brick Blocks:** Always pick exact block IDs from `blocks/manifest.json` (`HDR-01`, `HERO-01`, `PROD-03`, `DYN-05`, `BRND-02`, `FTR-01`) rather than inventing ad-hoc email tables.
2. **Klaviyo Drag-and-Drop Editable:** Every block preserves `data-klaviyo-region="true"` drop zones and `.klaviyo-block` (`klaviyo-text-block`, `klaviyo-image-block`) wrappers so marketers can click-edit copy, swap photos, and drag blocks inside Klaviyo without returning to AI.
3. **Style to Your Own Brand:** Start from the neutral black-and-white base (`tokens/default-tokens.json`), then layer the user's brand on top via `./tokens.json` + `./brand-dna.md` (or `brands/<client>/tokens.json` for agencies).
4. **Real Assets Only:** Use real product URLs and hosted images provided by the user. Otherwise keep clean swappable `klaviyo-image-block` placeholders (production builds automatically default to hosted GitHub Pages placeholder URLs so pasted HTML never renders broken relative `./` images in Klaviyo).

---

## Workflow 1 — Style to Your Own Brand (`"Style email-design-system to https://yoursite.com"`)

When a user asks to style the Email Design System to their brand:
1. **Fetch & Inspect:** Read the user's homepage (and key product/about pages), plus any extra references they share (**Meta Ad Library / ad URLs**, **previous winning emails via Klaviyo MCP**, **Figma boards via Figma MCP**, or a **Brand DNA card**). See `PROMPTS.md` (in the repo root) for copy-paste brand-styling and multi-client agency prompts.
2. **Extract Visual System:** Pull palette (`bg_canvas`, `bg_surface`, `bg_muted`, `bg_dark`, `accent_primary`, `accent_text`, `text_primary`), display & body fonts + email-safe fallbacks, button radius (`0px` / `4px` / `999px`), logo URLs (`logo_light_url`, `logo_dark_url`, `logo_width`), and voice/tone.
3. **Save & Verify Reusable Brand Files:** Write `./tokens.json` (matching `tokens/default-tokens.json`) and `./brand-dna.md` (matching `tokens/brand-dna.template.md`), then verify color contrast:
```bash
node <SKILL_DIR>/scripts/lint-email.mjs --tokens ./tokens.json
```

See `references/brand-rules-and-dna.md` for full details.

---

## Workflow 2 — Build a Modular Email for Klaviyo

1. **Pick Blocks:** Consult `blocks/manifest.json` and choose the exact ordered block IDs from the 100 modular blocks across 16 categories that match the user's request, honoring each block's slot word-count limits.
2. **Compile Klaviyo Hybrid HTML + Universal Content Blocks:**
```bash
node <SKILL_DIR>/scripts/build-email.mjs \
  --blocks BAN-01,HDR-01,HERO-01,PROD-03,REV-01,FTR-01 \
  --title "Your Email Subject" \
  --preheader "Short inbox preview snippet" \
  --tokens ./tokens.json \
  --out ./output/email.html \
  --universal-dir ./output/universal-blocks/
```
*(Or pass `--config ./email.json` with per-block copy/image overrides. Pass `--preview` to resolve Klaviyo dynamic tags for local browser/screenshot preview; omit `--preview` for production Klaviyo output with hosted placeholder URLs and live Django tags.)*
3. **Verify Inbox, Outlook, Dark-Mode & Klaviyo Syntax:**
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
- `references/brand-rules-and-dna.md` — How to style to your own brand (website URL, ad URLs, Klaviyo MCP, Figma MCP).
- `references/klaviyo-hybrid-spec.md` — Klaviyo `USER_DRAGGABLE` regions, Universal Content export (`/api/template-universal-content/`), Outlook & dark-mode guidelines.
- `PROMPTS.md` (repo root) — Copy-paste Prompt Cookbook for styling from URL/Ads/Klaviyo MCP/Figma MCP, composing from the 100 blocks, and multi-client Klaviyo agency setups.
