# Brand Rules & "Bring Your Own Brand" SOP

This repository ships a **neutral, high-craft base system** (`tokens/default-tokens.json`). Layer your own brand on top by filling out `brand-dna.md` and `tokens.json` using FlowCandy's **8 Brand Rules**.

---

## How to Bring Your Brand Into AI (2-Minute SOP)

When starting a brand's Email Design System, feed your AI agent 1–3 of the following real sources:
1. **Store URL** (homepage + top product page + about page)
2. **Brand Book / Style Guide / Figma** (hex codes, fonts, logo files, tone)
3. **Brand DNA Card** (copy `tokens/brand-dna.template.md` into your workspace and fill in the blanks)
4. **Top-Performing Ads or Swipe Files** (2–4 screenshots from Meta Ad Library, Milled, or Really Good Emails that nail your desired visual energy)

Ask your agent:
> *"Read these brand references and generate a `tokens.json` + `brand-dna.md` following `references/brand-rules-and-dna.md`."*

---

## FlowCandy's 8 Brand Rules for Email

### 1. Web Font vs. Custom Font Rules
- Email clients do **not** universally support custom fonts. Apple Mail and iOS Mail render `@import` / `@font-face` Google Fonts cleanly; **Gmail and classic Outlook strip them**.
- Define `font_display` (headings) and `font_body` (paragraphs) with clean web-font choices where desired, and design every layout so it still looks intentional in its fallback font.

### 2. Fallback Font Rules
- Always pair every web font with a matched system fallback stack (`Georgia, 'Times New Roman', serif` for editorial serifs; `-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif` for geometric/grotesk sans).
- Keep fallback metrics close in x-height so headlines don't wrap onto an unexpected 3rd line in Gmail/Outlook.

### 3. Text Hierarchy Rules
- Maintain a clear, scannable typographic scale on a 600px canvas:
  - **Eyebrow / Kicker:** 11–12px, uppercase, `+0.10em` tracking, bold
  - **Hero H1:** 30–38px desktop / 26–30px mobile, tight line-height (`1.12–1.20`)
  - **Section H2:** 22–28px, line-height `1.20–1.25`
  - **Card H3:** 16–18px, bold
  - **Body Copy:** **15–16px minimum** (never <14px on mobile), line-height `1.55–1.65`
  - **Micro / Legal Footer:** 12px, muted contrast ≥4.5:1

### 4. Layout Rules (Grid, Mobile & Dark Mode)
- **Desktop width:** `600px` canonical container (`padding: 24px–40px` horizontal).
- **Spacing scale:** Strict `4px / 8px` rhythm (`8, 12, 16, 24, 32, 40, 48px`).
- **Columns:** 1-col, 2-col (50/50), and 3-col (33/33/33) — 2-col and 3-col must stack cleanly on `<600px` screens via responsive classes AND MSO ghost tables.
- **Surface rhythm:** Never stack 4 identical white blocks in a row. Alternate `bg_surface`, `bg_muted`, and `bg_dark` bands to create visual chapters.
- **Dark mode resilience:** Avoid pure `#000000` on `#ffffff` harsh jumps where possible; use explicit container `bgcolor`/`background-color` and dark-mode-safe logos.

### 5. Button & CTA Rules
- **1 primary CTA per section**, clear action verb (`Shop Best Sellers`, `Complete My Order`, `Claim 15% Off` — avoid lazy `"Click Here"` or `"Learn More"`).
- **Minimum mobile tap target:** `44px` height (vertical padding `14px` + `15px` bold text).
- Choose one consistent `radius_button` across the entire system (`0px` sharp luxury, `6px` modern clean, or `999px` pill CPG).

### 6. Logo Rules
- Provide a crisp PNG/retina logo sized to **2× display width** (e.g. `280px–360px` wide PNG displayed at `140px–180px`).
- **Dark mode safety:** Either supply both `logo_light_url` and `logo_dark_url`, OR add a subtle matte/outline/badge so a dark wordmark never disappears on an inverted dark inbox background.

### 7. Color Rules
- Keep palettes disciplined:
  - `bg_canvas` (outer inbox backdrop)
  - `bg_surface` (primary email body)
  - `bg_muted` (alternating tinted band)
  - `bg_dark` (high-impact dark band / footer)
  - `text_primary`, `text_secondary`, `text_inverse`
  - `accent_primary` (primary CTA & key highlights) + `accent_text` (button label, contrast ≥4.5:1)
  - `border_subtle` (1px structural hairlines)
- **Never fail WCAG AA (4.5:1)** for body text or CTA buttons.

### 8. Footer Rules
- Every marketing email MUST include:
  - Klaviyo `{% unsubscribe %}` (and optional `{% manage_preferences %}`)
  - Physical mailing address (`{{ organization.full_address }}`)
  - Clear sender/brand name (`{{ organization.name }}`) and subtle reason-for-receiving note
  - Keep footer markup compact so total email HTML stays comfortably under 80KB.

---

*Want deeper creative direction SOPs, moodboard frameworks, and Klaviyo growth playbooks? Visit the free [FlowCandy Systems Library](https://flowcandy.com/systems-library).*
