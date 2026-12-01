# Klaviyo Native Drag-and-Drop Spec (`SYSTEM_DRAGGABLE` & Section Universal Content)

> **Default Klaviyo API Revision:** `2026-10-15` (required for native `SYSTEM_DRAGGABLE` templates, native `content_type: "section"` Universal Content, and `POST /api/image-upload/`).

## 1. Why Native Drag-and-Drop (`SYSTEM_DRAGGABLE`) Is Preferred Over `USER_DRAGGABLE`

| Editor Type | Where It Opens in *Content → Templates* | Universal Content Experience | When to Use |
| :--- | :--- | :--- | :--- |
| **`SYSTEM_DRAGGABLE`** *(Preferred)* | **Visual Drag-and-Drop Editor directly** | Native `content_type: "section"` with click-editable `text`, `image`, `button`, and multi-column rows | Default for all Klaviyo API pushes and agency client handoffs |
| **`USER_DRAGGABLE`** *(Hybrid HTML)* | Split HTML Code Editor *(drag-and-drop only activates after loading into a Campaign/Flow)* | Raw `type: "html"` block *(must include `display_options: { show_on: "all" }`)* | Manual HTML import or custom Outlook-heavy code layouts |
| **`CODE`** | Raw HTML Code Editor only | N/A | Avoid for modular EDS workflows |

---

## 2. Critical Rules (Preventing Desktop, Mobile & Editor Bugs)

### Rule 1 — Desktop 600px Framing (`content_color_type: "section"`)
**NEVER set `background_color` on individual sections** unless you intentionally want a color band to stretch 100% edge-to-edge across a 1920px desktop monitor.
- Put the outer email canvas color (`bg_canvas`) ONLY on `body.styles.background_color` with `width: 600`:
  ```json
  "body": {
    "properties": { "id": "bodyTable", "css_class": "root-container" },
    "styles": { "background_color": "#F9F5E6", "width": 600 },
    "sections": [ ... ]
  }
  ```
- On every `section`, color ONLY the centered 600px email card using `content_color_type: "section"` + `content_color`:
  ```json
  "styles": {
    "content_color_type": "section",
    "content_color": "#004039",
    "inner_padding_top": 32,
    "inner_padding_bottom": 32,
    "inner_padding_left": 28,
    "inner_padding_right": 28,
    "stack_on_mobile": true
  }
  ```
  *(Valid `content_color_type` enum values: `"section"`, `"template"`, `"none"`. Values like `"color"`, `"custom"`, or `"solid"` return HTTP 400.)*

### Rule 2 — Upload Real Brand Logos & Product Images to Klaviyo First (`asset_id` Required)
Klaviyo's `2026-10-15` API **rejects** static `type: "image"` blocks that set `src` without `asset_id` (`Static image blocks with a src must also have an asset_id`).
1. Convert any brand SVG wordmark to a crisp 2× transparent PNG (`~312px` wide) — never fall back to plain uppercase text when the brand has a real logo.
2. Upload each PNG/JPG via `POST /api/image-upload/` (`node scripts/push-klaviyo.mjs --upload-image ./logo.png --name brand-logo`).
3. Pass BOTH `asset_id` (string ID) and `src` (`cdn.klaviyomail.com/...`) inside `data.properties` on every `image` block.

### Rule 3 — No Nested `<table>` Hacks Inside `text` Blocks
Klaviyo's native drag-and-drop WYSIWYG editor sanitizes/breaks nested `<table><tr><td>` layouts inside `type: "text"` blocks (causing floating images and misaligned columns, especially on `DYN-01` cart cards and `CPN-01` coupon boxes).
- For side-by-side image + copy layouts (`DYN-01`, `PROD-01`, `HDR-03`), ALWAYS use Klaviyo's native multi-column row layouts with native `image` and `text` blocks:
  - Valid `column_layout` values: `"1-column-full-width"`, `"2-columns-equal-width"`, `"2-columns-33%-67%"`, `"2-columns-25%-75%"`, `"3-columns-equal-width"`.
- For dashed coupon cards (`CPN-01`) or comparison cards (`BRND-02`), use fluid `<div>` containers (`width: auto` / `100%`, `border: 2px dashed ...`, `border-radius: 12px`) — never fixed-width tables that shift off-center on mobile.

### Rule 4 — Dynamic Cart / Variable Pill Hygiene (`DYN-01`)
Long raw Django tags inside narrow `text` blocks (e.g., `{{ event.extra.line_items.0.product.title|default:'...' }}`) render as oversized grey rounded variable chips inside Klaviyo's visual editor and blow out column widths.
- Build `DYN-01` as a clean native `2-columns-33%-67%` section with a crisp native product `image` on the left and clean editable placeholder title/price copy on the right, ready for marketers to toggle Klaviyo's native **Dynamic Block / Repeat** setting in the sidebar when attaching to an Abandoned Checkout flow.

### Rule 5 — Mobile-Safe Single-Line Pills & Card Stacking Gaps
- **Pills/Badges:** Keep copy concise (**≤ 26 characters**, e.g. `FLEXIBLE · CANCEL ANYTIME`, `FIRST BOX OFFER`, `MEALTIME MADE EASY`) and apply `font-size: 10px; letter-spacing: 0.8px; padding: 5px 12px; white-space: nowrap;` so pills NEVER wrap a stray orphan word onto line 2 on `320px–390px` mobile screens.
- **Multi-Column Stacked Cards (`REV-02`, `BRND-01`, `RET-02`):** Always add `block_padding_bottom: 10`–`12` (alongside `block_padding_left/right: 5–6`) on each column's card block so cards have a crisp vertical gap when Klaviyo stacks columns vertically on mobile.

### Rule 6 — All 8 Required Template `styles` Entries
When creating a `SYSTEM_DRAGGABLE` template (`POST /api/templates/`), `definition.styles` must include **exact one of each**:
`base-styles`, `text-styles`, `link-styles`, `heading-1-styles`, `heading-2-styles`, `heading-3-styles`, `heading-4-styles`, `mobile-styles`.
- In `BaseStyleStyles`, use `content_background_color`, `border_color`, `border_radius`, `margin_top` (do **not** pass `background_color`, `width`, or `margin_bottom` on `BaseStyleStyles` — `background_color` and `width` live on `body.styles`).

### Rule 7 — Light-Mode Visual Parity & API Key Check
- **Light Mode Parity:** When the approved Figma EDS is Light Mode, do NOT ship aggressive `@media (prefers-color-scheme: dark)` CSS that turns the entire Klaviyo preview black on dark-mode operating systems.
- **Private API Key Required:** Always require a **Private API Key (`pk_...`)** with **Templates: Full Access** + **Images: Full Access**. A 6-character string (e.g. `T9unwS`) is a Public Site ID and cannot create templates or upload images.
- **1:1 Visual QA Gate (Mandatory):** After `POST /api/templates/`, save the server-rendered `data.attributes.html` (`--save-html`) and render BOTH **Desktop (680px)** AND **Mobile (390px)** PNG screenshots via `scripts/render-preview.mjs --mobile` to verify 1:1 visual parity with Figma before finishing!
