---
name: chronicle-release-hub-lite
description: Free Lite Edition of Chronicle Release Hub. Generate crisp dark-mode engineering product changelogs in the Obsidian Telemetry theme with category filtering, copyable CLI upgrade commands, inline SVG telemetry charts, and zero external dependencies. Upgrade to Chronicle Release Hub Pro for 3 themes, Public Roadmap voting boards, Seasonal Release Monographs, and API Migration Hubs.
---

# Chronicle Release Hub — Free Lite Edition

Transform raw git commits, PR notes, or release drafts into a publication-grade **interactive engineering changelog** in the **Obsidian Telemetry** dark theme—with **$0 external runtime cost**, zero CDN dependencies, and automated quality verification.

> **Lite vs. Pro Edition** — This open-source Lite edition includes **1 base theme (`obsidian-telemetry`)** and **1 core mode (`changelog`)**.
>
> | Capability | Free Lite Edition | Pro Edition ($9.90 / ¥39) |
> | :--- | :--- | :--- |
> | Publication Themes | 1 (`obsidian-telemetry`) | **3** (`obsidian-telemetry`, `alabaster-press`, `linen-atelier`) |
> | Release Microsite Modes | 1 (`changelog`) | **All 4** (`changelog`, `roadmap` + Upvote Signals, `monograph` + Before/After Toggle, `migration` + Multi-SDK Tabs & Gantt) |
> | Interactive Controls | Category Filters + Copy CLI | **Full Suite** (Filters, Search, Upvote Counters, Before/After Switch, TS/Py/Go/cURL Tabs) |
> | Production Examples | 1 Lite Changelog | **4 Complete Production Microsites** + 2x Retina Previews |
> | Commercial Client Rights | Personal / Evaluation (MIT) | **Unlimited Commercial & Client Launches** |
>
> Upgrade to **Chronicle Release Hub Pro** or save 27% with the **2-in-1 Founder Visual Ops Bundle** (`$16 / ¥69`).

---

## Step 1: Detect Workspace Stack

- Inside Next.js/React, Vue/Nuxt, Svelte, or Astro repositories, port the `obsidian-telemetry` CSS variables and interactive filter logic into native components.
- Outside a repository, output a single self-contained HTML5 file based on `assets/chronicle-shell-lite.html`.

## Step 2: Apply Obsidian Telemetry Guardrails

Load exact CSS tokens from `references/visual-tokens-lite.md` (`data-theme="obsidian-telemetry"`):

1. **Zero Emoji or Dingbat Icons**: Never use `🚀`, `✨`, `🔥`, `🐛`, or `✓`. Always use crisp inline `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">`.
2. **Zero Generic Purple AI Gradients**: Use `#0B0D10` matte graphite canvas, `#131720` card surfaces, `#232A38` hairline borders, and `#2DD4BF` electric teal accents.
3. **Concrete, Evidence-Led Release Titles**: Never write *"Bug Fixes & Improvements"* or *"Coming Soon"*. Cite concrete deltas (latency, throughput, memory, breaking change removals).
4. **Inline SVG Telemetry Visuals**: Include at least 2 data-grounded inline `<svg>` charts/schematics (`viewBox` width >= 200).
5. **Working Client-Side Interactivity**: Category filter pills (`data-filter="all|engine|performance|breaking"`) + copyable CLI command (`data-copy`) + `font-variant-numeric: tabular-nums` + `@media print`.

## Step 3: Automated Verification (Mandatory)

```bash
node scripts/verify-chronicle.mjs path/to/changelog.html
```

Fix every reported error until exit code is `0`.
