# Figma Email Design System (EDS) Build Spec

When building a client's Email Design System in Figma before Klaviyo handoff, follow these rules so the Figma file is agency-ready on the first pass and translates 1:1 into Klaviyo native drag-and-drop.

## 1. Preflight Plan & Seat Check
Always call Figma MCP `whoami` first:
- Confirm which team/plan has a **`Full` seat** (a `View` seat cannot create or edit files via MCP even for team admins).
- Note plan tier limits: **Starter** plans cap files at **3 pages**, **1 variable mode**, and low MCP rate limits; **Pro** plans unlock **4+ pages**, **Light + Dark variable modes**, and higher MCP quotas.

## 2. Canonical 4-Page Pro File Structure
1. **`00 · Cover & Brand DNA`** — Executive client cover (brand dark surface + real vector wordmark), system metrics, Brand DNA voice/proof guidelines, and Klaviyo readiness summary.
2. **`01 · Foundations (Tokens & Atoms)`** — Figma Variables (`Primitives`, semantic `Color` with Light/Dark modes, `Spacing & Radii` with `var(--eds-...)` code syntax), Text Styles, Effect Styles, Color & Typography specimens, and reusable Atomic Component Sets (`ATOM-LOGO`, `ATOM-BTN`, `ATOM-BADGE`).
3. **`02 · Modular Email Blocks (EDS)`** — Reusable `600px` Figma Components named 1:1 with EDS block IDs (`EDS | BAN-01`, `EDS | HDR-03`, `EDS | HERO-03`, `EDS | DYN-01`, etc.), populated with real brand photography uploaded via `upload_assets`.
4. **`03 · Sample Emails (For Approval)`** — Full-height `600px` email mockups assembled strictly from live Component Instances (e.g. Welcome Series #1, Launch Campaign, Abandoned Cart Recovery) + an optional live Dark Mode preview frame using Figma's `Dark` variable mode.

## 3. Critical Figma Plugin API Gotchas (Avoid Misalignment & White Boxes)

### Gotcha 1 — Multi-Line Text Auto-Height Ordering
**ALWAYS call `resize(width, 20)` BEFORE setting `textAutoResize = 'HEIGHT'`.**
Calling `resize()` *after* `textAutoResize = 'HEIGHT'` resets `textAutoResize` to `'NONE'` and locks every multi-line text node to `20px` tall, causing overlapping/clipped headlines and body copy!
```js
// CORRECT
t.resize(width, 20);
t.textAutoResize = 'HEIGHT';
parent.appendChild(t);
t.layoutSizingHorizontal = 'FILL';
```

### Gotcha 2 — `figma.createAutoLayout()` Default White Fill Trap
Every frame created by `figma.createAutoLayout()` starts with a default **`#FFFFFF` solid fill**.
- Explicitly clear `node.fills = []` on ALL structural/layout helper containers (`Nav Links`, `Hero Copy`, `USP Row`, `3-Col Products`, `2-Col Reviews`, `Cover Top Bar`, `System Metrics`, etc.).
- Leaving default white fills creates white rectangles over dark covers, colored sections, and Dark Mode frames.

### Gotcha 3 — Transparent Product Cutout PNGs
When uploading transparent PNG cutouts via `upload_assets` (`scaleMode: "FIT"`), layer a crisp solid brand fill (`#FFFFFF`, `#F9F5E6`, or `#B8F7F1`) underneath the `IMAGE` fill so product shots never look murky or grey.

### Gotcha 4 — Mandatory Visual QA & 1:1 Klaviyo Parity
1. Capture `get_screenshot` across Cover, Foundations, and Sample Emails after composition; fix any fill, clipping, or alignment defects and take one post-fix verification screenshot.
2. When pushing to Klaviyo, every visual detail approved in Figma (real script/vector logo uploaded as 2× PNG, exact pill colors, review card colors, white vs. dark footer, cream/white section rhythm) MUST match **1:1** in Klaviyo's native drag-and-drop editor.
