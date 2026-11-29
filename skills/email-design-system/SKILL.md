---
name: email-design-system
description: Build modular, Klaviyo drag-and-drop (USER_DRAGGABLE) eCommerce emails using FlowCandy's open-source Email Design System — 56 black-and-white foundational email blocks you layer your Brand DNA onto, with 1:1 Klaviyo Universal Content export.
---

# Email Design System (by FlowCandy)

Build modular, inbox-safe emails in **Klaviyo's drag-and-drop editor** using **56 modular email blocks**. Out of the box, the blocks are intentionally clean black-and-white foundations — layer your brand on top and export editable `USER_DRAGGABLE` templates + 1:1 Universal Content blocks.

## Core Principles

1. **Modular Lego-Brick Blocks:** Always pick exact block IDs from `blocks/manifest.json` (`HDR-01`, `HERO-01`, `PROD-03`, `BRND-02`, `FTR-01`) rather than inventing ad-hoc email tables.
2. **Klaviyo Drag-and-Drop Editable:** Every block preserves `data-klaviyo-region="true"` drop zones and `.klaviyo-block` (`klaviyo-text-block`, `klaviyo-image-block`) wrappers so marketers can click-edit copy, swap photos, and drag blocks inside Klaviyo without returning to AI.
3. **Layer On Your Brand:** Start from the neutral black-and-white base (`tokens/default-tokens.json`), then onboard the user's brand into `tokens.json` + `brand-dna.md`.
4. **Real Assets Only:** Use real product URLs and hosted images provided by the user. Otherwise keep clean swappable `klaviyo-image-block` placeholders so the user drops photos in inside Klaviyo.

---

## Workflow 1 — Onboard a Brand (`"Onboard email-design-system to https://yoursite.com"`)

When a user asks to onboard their brand:
1. **Fetch & Inspect:** Read the user's homepage (and key product/about pages), plus any extra references they share (**ad URLs**, **previous emails via MCP**, **Figma boards**, or a **Brand DNA card**).
2. **Extract Visual System:** Pull palette (`bg_canvas`, `bg_surface`, `bg_muted`, `bg_dark`, `accent_primary`, `accent_text`, `text_primary`), display & body fonts + email-safe fallbacks, button radius (`0px` / `4px` / `999px`), logo URLs, and voice/tone.
3. **Save Reusable Brand Files:** Write `./tokens.json` (matching `tokens/default-tokens.json`) and `./brand-dna.md` (matching `tokens/brand-dna.template.md`). Every email built afterward automatically uses these brand files.

See `references/brand-rules-and-dna.md` for full details.

---

## Workflow 2 — Build a Modular Email for Klaviyo

1. **Pick Blocks:** Consult `blocks/manifest.json` and choose the exact ordered block IDs that match the user's request, honoring each block's slot word-count limits.
2. **Compile Klaviyo Hybrid HTML + Universal Content Blocks:**
```bash
node skills/email-design-system/scripts/build-email.mjs \
  --blocks BAN-01,HDR-01,HERO-01,PROD-03,REV-01,FTR-01 \
  --title "Your Email Subject" \
  --preheader "Short inbox preview snippet" \
  --tokens ./tokens.json \
  --out ./output/email.html \
  --universal-dir ./output/universal-blocks/
```
*(Or pass `--config ./email.json` with per-block copy/image overrides.)*
3. **Verify Inbox & Klaviyo Syntax:**
```bash
node skills/email-design-system/scripts/lint-email.mjs ./output/email.html
```
4. **Export to Klaviyo:**
   - Upload `./output/email.html` in *Klaviyo → Content → Templates → Import*, OR
   - Push directly via API if `KLAVIYO_API_KEY` is set:
```bash
node skills/email-design-system/scripts/push-klaviyo.mjs ./output/email.html --mode hybrid --name "My Email"
node skills/email-design-system/scripts/push-klaviyo.mjs ./output/universal-blocks/ --mode universal
```

## Reference Files
- `blocks/manifest.json` — All 56 modular blocks, 5 atomic primitives, slot limits, and preview image paths (`docs/assets/blocks/<ID>.png`).
- `references/brand-rules-and-dna.md` — How to make it look like your brand (website onboarding, ad URLs, previous emails via MCP, Figma boards).
- `references/klaviyo-hybrid-spec.md` — Klaviyo `USER_DRAGGABLE` regions, Universal Content export, Outlook & dark-mode guidelines.
