---
name: ledger-pricing-studio-lite
description: Free Lite edition of Ledger Pricing Studio—build crisp SaaS tiered pricing pages with an interactive Monthly/Annual toggle and consolidation ROI payback curve in the Foundry Paper editorial theme, using pure HTML/CSS/inline SVG or native React/Vue/Svelte/Astro components ($0 external API cost).
---

# Ledger Pricing Studio (Free Lite Edition)

Build a publication-grade B2B SaaS pricing page and live consolidation ROI calculator locally with **$0 external API cost**, zero emoji icons, and automated quality checks.

> **Lite Edition Scope**: Includes the **`foundry-paper`** editorial theme, **`saas-tiered`** mode, starter HTML shell, zero-dependency verifier (`scripts/verify-pricing.mjs`), and 1 complete verified example (`01-saas-tiered-pricing.html`).
>
> **Upgrade to Ledger Pricing Studio Pro** to unlock all **3 original themes** (`foundry-paper`, `obsidian-ledger`, `swiss-cobalt`), all **4 conversion modes** (`saas-tiered`, `usage-estimator`, `enterprise-roi`, `retainer-configurator`), **4 cross-industry verified examples + 2x PNGs**, **5 dynamic inline SVG chart recipes**, and the **zero-dependency 2x Retina PNG exporter (`scripts/export-pricing.mjs`)**.

## 1. Framework Auto-Detection

Before writing code, check `package.json` in the target workspace:
- **Next.js / React**: Output a typed `.tsx` component with `useState` / `useMemo` and scoped styles matching `references/theme-tokens-lite.md`.
- **Vue / Nuxt**: Output a `.vue` SFC with `<script setup>` reactive state.
- **Svelte / Astro**: Output native `.svelte` or `.astro` files with inline client interactivity.
- **No frontend framework detected**: Output a self-contained single-file HTML page starting from `assets/pricing-shell.html`.

## 2. Core Design & Quality Rules (`foundry-paper` / `saas-tiered`)

1. **Theme**: Use the exact CSS variables in `references/theme-tokens-lite.md` (`#F6F3EC` archival paper, `#151513` deep ink, `#185A44` forest pine, `#A87424` antique brass).
2. **Zero Emoji or Unicode Symbol Icons**: Render every checkmark, dash, arrow, and print glyph with crisp inline `<svg>` (`stroke-width="1.75"`).
3. **Anti-AI-Slop Redlines**: No purple/pink gradients, no glowing blur orbs, no empty filler copy, no placeholder company names or `$XX` prices.
4. **Live Math & Tabular Numerals**: Apply `font-variant-numeric: tabular-nums` on every price, slider output, KPI tile, and SVG label. Wire `[data-billing]` toggles and `<input type="range">` sliders to recalculate figures and update the inline SVG payback curve in real time.
5. **Automated Verification**:
   ```bash
   node scripts/verify-pricing.mjs path/to/pricing.html
   ```
   Fix all issues until the script reports `0 errors`.
