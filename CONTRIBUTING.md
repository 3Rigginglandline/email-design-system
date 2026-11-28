# Contributing to Email Design System

Thank you for contributing to FlowCandy's open-source Email Design System!

## What Makes a Great Contribution
- **New modular blocks** that solve real DTC retention or newsletter use cases without breaking Outlook, dark mode, or Klaviyo Hybrid editability.
- **CRM export adapters** (e.g., Omnisend modular HTML snippets, Mailchimp `mc:edit`, HubSpot HubL `dnd_area`).
- **Additional flow blueprints** or improved **linter / accessibility checks**.

## Block Engineering Contract
Every block in `skills/email-design-system/blocks/` must:
1. Use a unique 1:1 ID (`CATEGORY-NN`, e.g., `HERO-06`, `RET-09`) matching its entry in `blocks/manifest.json`.
2. Use table-based, 600px max-width markup with `role="presentation"` on every layout table and MSO ghost tables (`<!--[if mso]>`) for multi-column layouts.
3. Wrap marketer-editable zones inside valid Klaviyo Hybrid attributes:
   - `<td data-klaviyo-region="true" data-klaviyo-region-width-pixels="600">`
   - `<div class="klaviyo-block klaviyo-text-block">...</div>` or `klaviyo-image-block`
4. Use token placeholders (`{{tokens.*}}`) instead of hardcoded brand colors or fonts.
5. Stay lightweight (typically 2KB–8KB per block) so assembled 8–10 block emails remain under 80KB.
6. Pass `npm test` with **0 Floor failures**.

## Local Development
```bash
# Rebuild all gallery data & compiled blueprints
npm run build:all

# Lint every block and compiled flow blueprint
npm run lint:all

# Run full CI check locally
npm test
```
