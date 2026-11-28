# Visual Hierarchy, Design QC Checklist & Anti-Slop Gates

Combining FlowCandy's **Visual Hierarchy** and **Design Quality Control Checklist** with a three-tier verification model (**Floor / Reflex / Finish**).

---

## Visual Hierarchy Rules for High-Converting Emails

1. **Above-the-Fold Clarity (First 500px):** A subscriber opening on an iPhone should see (1) Brand logo, (2) Visual focal point or sharp headline, and (3) Primary value prop + CTA without hunting.
2. **One Primary Goal Per Email:** Every email has ONE main job (recover a cart, welcome + deliver code, announce a launch, educate + cross-sell). Supporting blocks serve that job — never fight it.
3. **Inverted Pyramid & Z-Pattern Scanning:**
   - **Hero:** Eyebrow (optional, ≤4 words) → Headline (≤8 words) → 1–2 line subhead (≤22 words) → Single high-contrast CTA.
   - **Multi-column product cards:** Image → Short product title (≤5 words) → Price / 1-line benefit (≤10 words) → Compact CTA.
4. **Live Text Over Image-Only Slop:** Keep headlines, body copy, prices, and CTAs as live HTML text whenever possible. Pure image-sliced emails trigger spam filters, break when images are blocked, and can't be edited inside Klaviyo without re-exporting from Figma.
5. **Visual Pacing (Band Alternation):** Alternate `bg_surface` → `bg_muted` → `bg_surface` → `bg_dark` to give the eye natural section breaks without cluttering the layout with heavy borders or drop shadows.
6. **Zero Fake Social Proof / Zero Hallucinated Assets:** Never fabricate star counts, press logos, or stock image URLs. Use real brand data or clean, labeled Klaviyo swappable placeholders.

---

## Tiered Quality Gates (Enforced by `scripts/lint-email.mjs`)

### Tier 1: FLOOR (Hard Fail — Never Ships)
Every single Floor check must pass with **0 errors**:
- **Valid HTML & Accessibility Shell:** `<!DOCTYPE html>`, `<html lang="en">`, `<meta name="viewport">`, `<title>`, `role="presentation"` on layout tables.
- **Klaviyo Compliance:** Footer contains `{% unsubscribe %}` (or `{% unsubscribe_link %}`) for full emails.
- **Klaviyo Hybrid Validity:** Every `data-klaviyo-region="true"` sits on a `<td>` with explicit `data-klaviyo-region-width-pixels` (typically `600`) and contains valid `.klaviyo-block` children.
- **Gmail 102KB Clipping Ceiling:** Total compiled HTML MUST be **< 95KB** (warning threshold **80KB** to leave headroom for Klaviyo click-tracking & UTM inflation).
- **Zero Forbidden Web CSS:** No `display: flex`, `display: grid`, `position: fixed/absolute`, `<script>`, or external CSS `<link rel="stylesheet">` (except optional Google Fonts).
- **Zero Broken / Hallucinated Image URLs:** No `example.com`, `placeholder.com`, `loremflickr`, `unsplash.com/random`, or empty `src=""`. Either real `https://` URLs or our explicit swappable data-URI / Klaviyo placeholder blocks.
- **Alt Text Required:** Every `<img>` must have an `alt` attribute (descriptive for content images, `alt=""` for purely decorative spacers).
- **WCAG Contrast Floor:** Token pairs (`text_primary` on `bg_surface`, `accent_text` on `accent_primary`, `text_inverse` on `bg_dark`) must meet **≥ 4.5:1** contrast ratio.

### Tier 2: REFLEX (AI-Slop Warnings — Fix or Override on Record)
- **Gmail Safe Target:** Warn if HTML exceeds **80KB** (approaching 102KB after Klaviyo tracking injection).
- **Copy Overflow / Wall of Text:** Flag paragraphs > 65 words in promotional blocks or headlines > 12 words.
- **CTA Clutter:** Flag more than 1 primary solid button in a single hero/editorial band (multi-product grids excluded).
- **Image-Only Deliverability Trap:** Flag full emails with < 40 words of live HTML body text (except intentional minimal lookbooks).
- **Dark-Mode Hygiene:** Flag missing `color-scheme` meta tags or missing `@media (prefers-color-scheme: dark)` / `[data-ogsc]` guards.
- **Outlook Safety:** Flag multi-column layouts missing `<!--[if mso]>` ghost tables.

### Tier 3: FINISH (Craft Details — Advisory)
- Hidden preheader block with `&zwnj;&nbsp;` whitespace padding present.
- Styled `alt` attributes (`font-size`, `color`) on hero/product images so image-blocked inboxes still read cleanly.
- Mobile media query (`@media only screen and (max-width: 600px)`) collapses columns cleanly with comfortable horizontal padding (`16px–20px`).
- Mobile body font size ≥ 15px and button tap target ≥ 44px.

---

## FlowCandy Pre-Send Design QC Checklist
Before launching any compiled email in Klaviyo:
- [ ] Subject line + preheader pair cleanly (no "View in browser" bleed).
- [ ] Click every editable text block and image block in Klaviyo's drag-and-drop editor to verify marketer editability.
- [ ] Test desktop (600px), mobile (375px), and dark mode (Apple Mail, Gmail iOS, Outlook).
- [ ] Verify all Klaviyo dynamic variables (`first_name`, `coupon_code`, `event.*`, `organization.full_address`, `unsubscribe`) using Klaviyo's **Preview & Test** with a real profile/event.
- [ ] Confirm all CTA links resolve and UTM parameters are enabled.
