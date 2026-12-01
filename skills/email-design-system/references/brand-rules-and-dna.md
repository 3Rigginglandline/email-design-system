# How to Bring Your Own Brand

This repository gives you a **clean, neutral base system** of **100 modular email blocks across 16 categories**. Your brand's look and feel layers right on top through **two simple files**: `brand-dna.md` (your brand's voice, rules, and references) and `tokens.json` (your exact colors, fonts, spacing, and radii).

You can also start immediately from any of the **5 WCAG-AA-verified starter themes** in `themes/` (`bw-base.json`, `clinical-longevity.json`, `botanical-skincare.json`, `bold-streetwear.json`, `luxury-carry.json`) and pair them with any turnkey flow in `recipes/`.

---

## Step-by-Step: Layering Your Brand in 2 Minutes

### 1. Gather 1–3 Brand Inputs
You don't need a formal agency brand book. Any of these work:
- **Your Store URL** (homepage + 1–2 product pages)
- **A Brand Book or Figma Style Guide** (hex codes, fonts, logo PNGs)
- **A Brand DNA Card** (copy [`tokens/brand-dna.template.md`](../tokens/brand-dna.template.md) and fill in the blanks)
- **Visual Inspiration** (Meta Ad Library links, previous winning emails via Klaviyo MCP, or emails you love from Milled / Really Good Emails)

*(See `PROMPTS.md` in the repository root for copy-paste onboarding prompts and multi-client agency `brands/<client>/tokens.json` workflows.)*

### 2. Ask Your AI Agent to Generate Your `tokens.json`
Paste your inputs into Antigravity, Claude Code, Cursor, or Codex and say:
> *"Use these brand references and the skill's `tokens/default-tokens.json` schema to create `./tokens.json` and `./brand-dna.md` for our brand, then verify WCAG AA contrast with the skill's `scripts/lint-email.mjs --tokens ./tokens.json`."*

### 3. Build Any Email or Flow Recipe With Your Brand Tokens
Pass `--tokens ./tokens.json` (or `--tokens themes/<preset>.json`) when running the skill's `scripts/build-email.mjs` with either `--blocks ...` or `--config recipes/<flow>.json`. Every header, hero, product grid, comparison table, button, and footer automatically inherits your brand's colors, typography, logo swap, button shape, and spacing.

---

## What Your `tokens.json` Controls (FlowCandy's 8 Brand Rules)

| Rule | Token Keys | Email Best Practice |
| :--- | :--- | :--- |
| **1. Web vs. Custom Fonts** | `typography.font_display`, `font_body`, `google_fonts_url` | Apple Mail renders Google Fonts; Gmail & Outlook use fallbacks — always design for both. |
| **2. Fallback Fonts** | `font_display`, `font_body` stack | Pair display serifs with `Georgia, serif` and modern sans with `-apple-system, Helvetica Neue, Arial, sans-serif`. |
| **3. Text Hierarchy** | `size_h1`, `size_h2`, `size_body` | Keep mobile body copy ≥ 15–16px and H1 crisp at 28–34px. |
| **4. Layout & Rhythm** | `container_width`, `radius_card` | 600px desktop width; alternate `bg_surface`, `bg_muted`, and `bg_dark` bands so sections breathe. |
| **5. Buttons & CTAs** | `accent_primary`, `accent_text`, `radius_button` | Pick one consistent style (`0px` sharp, `6px` clean, or `999px` pill) with ≥ 44px mobile tap height. |
| **6. Logo Rules** | `brand.logo_light_url`, `logo_dark_url`, `logo_width` | Export at 2× display width (`300px` PNG shown at `150px`); protect dark logos for dark mode. |
| **7. Color Palette** | `bg_canvas`, `bg_surface`, `bg_muted`, `bg_dark`, `text_primary`, `accent_highlight` | Keep body copy and buttons at ≥ 4.5:1 contrast (verified automatically by `scripts/lint-email.mjs --tokens`). |
| **8. Compliance Footer** | `footer.reason_text`, `nav_links`, `social_links` | Always keep Klaviyo's `<a href="{% unsubscribe_link %}">Unsubscribe</a>` (never nested inside another `<a>`) and `{{ organization.full_address }}`. |

---

*Want deeper creative direction SOPs, moodboard frameworks, and Klaviyo mastery trainings? Explore the free [FlowCandy Systems Library](https://flowcandy.com/systems-library).*
