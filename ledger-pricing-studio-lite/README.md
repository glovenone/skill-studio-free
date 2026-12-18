# Ledger Pricing Studio — Free Lite Edition

A free, zero-external-cost starter skill for **Claude Code**, **Cursor**, **Codex**, and **Antigravity** that builds editorial-grade SaaS pricing pages with live `Monthly / Annual` math and an interactive inline SVG payback curve.

## What's Included in Free Lite

- `SKILL.md` — Framework-aware agent workflow (React/Next.js, Vue/Nuxt, Svelte, Astro, or standalone HTML)
- `references/theme-tokens-lite.md` — Complete `foundry-paper` editorial palette & typography scale
- `assets/pricing-shell.html` — Clean single-file starter shell
- `scripts/verify-pricing.mjs` — Zero-dependency automated quality verifier
- `examples/html/01-saas-tiered-pricing.html` + `examples/previews/01-saas-tiered-pricing.png` — Complete verified B2B SaaS example

## Quick Start

1. Copy `ledger-pricing-studio-lite/` into `~/.claude/skills/` or `~/.agents/skills/`.
2. Prompt your coding agent:
   > *"Use ledger-pricing-studio-lite to build a 3-tier B2B SaaS pricing page ($39 / $89 / Enterprise) with an interactive Annual/Monthly toggle, a live tool-consolidation ROI slider with an inline SVG 12-month payback curve, and a filterable feature matrix."*
3. Verify locally:
   ```bash
   node ledger-pricing-studio-lite/scripts/verify-pricing.mjs output.html
   ```

## Lite vs. Pro Comparison

| Capability | Free Lite | Pro Edition |
| --- | --- | --- |
| Original Editorial Themes | 1 (`foundry-paper`) | **3** (`foundry-paper`, `obsidian-ledger`, `swiss-cobalt`) |
| Interactive Pricing & Calculator Modes | 1 (`saas-tiered`) | **4** (`saas-tiered`, `usage-estimator`, `enterprise-roi`, `retainer-configurator`) |
| Dynamic Inline SVG Chart Recipes | 1 (Payback Curve) | **5** (Payback Curve, Stacked Usage Bar, 4-Provider Benchmark, 3-Year TCO Waterfall, Sprint Capacity Gauge) |
| Complete Cross-Industry Examples + 2x PNGs | 1 Example | **4 Complete Examples + 4 Retina PNGs** |
| Zero-Dependency Quality Verifier | Included | Included |
| Zero-Dependency Local 2x Retina PNG Exporter | — | **Included (`scripts/export-pricing.mjs`)** |
| Architecture & Calculator Reference Library | Lite Tokens Only | **3 Full Reference Playbooks** |

Want all 3 themes, AI API Usage Estimators, Enterprise CFO TCO Calculators, Agency Retainer Configurators, and the 2x Retina exporter? **Upgrade to Ledger Pricing Studio Pro** from the Skill Studio storefront.
