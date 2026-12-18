# Skill Studio Free — Editorial-Grade AI Agent Skills (Lite Edition)

[![License: MIT](https://img.shields.io/badge/License-MIT-125B47.svg)](#license)
[![Works With](https://img.shields.io/badge/Agents-Claude%20Code%20%7C%20Cursor%20%7C%20Codex%20%7C%20Antigravity-141518.svg)](#quick-install)
[![Runtime Cost](https://img.shields.io/badge/External%20API%20Cost-%240-047857.svg)](#why-zero-api-cost)

> **Stop shipping generic purple-gradient AI slides and raw Markdown changelogs.**
> Drop-in `SKILL.md` packs that turn Claude Code, Cursor, OpenAI Codex, and Antigravity into a Swiss editorial design studio — with **$0 external API cost**, pure HTML/CSS + bespoke inline SVG charts, zero emoji slop, and automated Node.js quality gates.

[中文文档 (Chinese README)](./README.zh-CN.md) · [Interactive Live Demo](https://glovenone.github.io/skill-studio/) · [Pro Bundle (Save 27%)](#lite-vs-pro-comparison)

![Skill Studio — Editorial Agent Skills Preview](./assets/founder-visual-ops-bundle-cover.png)

---

## Visual Previews (Pure HTML + Inline SVG, $0 API Cost)

### 1. `folio-pitch-deck-lite` — Ivory Monograph (16:9 Investor Deck)

![Folio Pitch Deck Lite — Ivory Monograph Series A Slide](./assets/folio-pitch-deck-preview.png)

### 2. `chronicle-release-hub-lite` — Obsidian Telemetry (Interactive Engineering Changelog)

![Chronicle Release Hub Lite — Obsidian Telemetry Changelog](./assets/chronicle-release-hub-preview.png)

### 3. `briefing-audit-report-lite` — Editorial Slate (Consulting Audit & QBR Report)

![Briefing Audit Report Lite — Editorial Slate Consulting QBR](./assets/briefing-audit-report-preview.png)

### 4. `atelier-drop-page-lite` — Gallery Ivory (Product Launch Drop & Competitor Comparison)

![Atelier Drop Page Lite — Gallery Ivory Launch & Comparison Microsite](./assets/atelier-drop-page-preview.png)

### 5. `sentinel-trust-center-lite` — Swiss Ledger (Enterprise Trust Center & Security Whitepaper)

![Sentinel Trust Center Lite — Swiss Ledger Compliance & Security Whitepaper](./assets/sentinel-trust-center-preview.png)

### 6. `ledger-pricing-studio-lite` — Editorial Ivory (Interactive SaaS Pricing & ROI Calculator)

![Ledger Pricing Studio Lite — Interactive SaaS Pricing & ROI Calculator](./assets/ledger-pricing-studio-preview.png)

### 7. `codex-api-reference-lite` — Swiss Editorial (Interactive API / SDK Developer Portal)

![Codex API Reference Lite — Interactive API & SDK Developer Portal](./assets/codex-api-reference-preview.png)

---

## Included Free Skills (All 7 Packs · MIT Open Source)

| Skill Folder | What It Builds | Included Theme | Core Scenario | Automated Linter |
| :--- | :--- | :--- | :--- | :--- |
| [`folio-pitch-deck-lite/`](./folio-pitch-deck-lite/) | 16:9 Swiss Editorial Pitch Decks with inline SVG growth charts, speaker notes & PDF print | `ivory-monograph` (Warm Light) | Seed / Series A Investor Pitch | `scripts/verify-deck.mjs` |
| [`chronicle-release-hub-lite/`](./chronicle-release-hub-lite/) | Interactive Dark Engineering Changelogs with tag filters, copyable CLI & SVG telemetry | `obsidian-telemetry` (Matte Dark) | Product Engineering Changelog | `scripts/verify-chronicle.mjs` |
| [`ledger-pricing-studio-lite/`](./ledger-pricing-studio-lite/) | Interactive SaaS Pricing Pages & Live ROI Calculators with billing toggles & SVG payback charts | `editorial-ivory` (Warm Light) | SaaS Pricing / ROI Calculator | `scripts/verify-pricing.mjs` |
| [`briefing-audit-report-lite/`](./briefing-audit-report-lite/) | Management Consulting Client Audits & QBRs with inline SVG gauge, radar, trend & 2x2 matrix | `editorial-slate` (Warm Alabaster) | Client Health Check / QBR | `scripts/validate_report.py` |
| [`atelier-drop-page-lite/`](./atelier-drop-page-lite/) | High-Converting Product Launch Drop & Competitor Comparison Microsites with inline SVG benchmarks & TCO calculator | `gallery-ivory` (Warm Alabaster) | Product Launch / `/vs-competitor` | `scripts/validate_drop.py` |
| [`sentinel-trust-center-lite/`](./sentinel-trust-center-lite/) | Enterprise Security Whitepapers & Trust Center Microsites (SOC 2 / ISO 27001 / GDPR / PCI-DSS) with inline SVG architecture & subprocessor filter | `swiss-ledger` (Editorial White) | Enterprise Security / Trust Center | `scripts/audit_trust_center.py` |
| [`codex-api-reference-lite/`](./codex-api-reference-lite/) | Editorial API/SDK Developer Portals with multi-language code tabs, interactive schema explorer & inline SVG latency telemetry | `editorial-paper` (Warm Paper) | API Docs / Developer Portal | `scripts/verify-docs.mjs` |

---

## Quick Install (10 Seconds)

Clone this repository or download the release ZIP, then copy either (or both) skill folders into your coding agent's skills directory:

```bash
# Claude Code (global)
cp -r folio-pitch-deck-lite chronicle-release-hub-lite ~/.claude/skills/

# Cursor (project-level)
mkdir -p .cursor/skills
cp -r folio-pitch-deck-lite chronicle-release-hub-lite .cursor/skills/

# OpenAI Codex / Antigravity / Standard .agents
mkdir -p ~/.agents/skills
cp -r folio-pitch-deck-lite chronicle-release-hub-lite ~/.agents/skills/
```

No `npm install`, no API keys, no paid plugins.

---

## Try These Prompts Immediately

### 1. Generate a Swiss Editorial Investor Deck
```text
Use folio-pitch-deck-lite in the ivory-monograph theme to create a 4-slide Seed pitch deck for Northstar Robotics raising $4.5M at $1.24M ARR (3.2x YoY), 82% gross margin, and 14 live warehouses. Include an inline SVG quarterly ARR growth chart.
```

### 2. Generate an Interactive Engineering Changelog
```text
Use chronicle-release-hub-lite in the obsidian-telemetry theme to turn our v2.4.0 and v2.3.2 release notes into an interactive changelog with Engine / Performance / Breaking filters, copyable CLI upgrade commands, and 2 inline SVG benchmark charts.
```

Verify any generated HTML file locally:
```bash
node folio-pitch-deck-lite/scripts/verify-deck.mjs your-deck.html
node chronicle-release-hub-lite/scripts/verify-chronicle.mjs your-changelog.html
```

---

## Why Zero API Cost?

Many presentation and web-design skills silently require paid image APIs, chart SaaS credits, or fragile external CDN scripts. Every Skill Studio pack is engineered around **pure HTML5, CSS custom properties, and data-accurate inline `<svg>` visuals**:
- Opens instantly offline in any browser
- Auto-adapts to **Next.js / React, Vue / Nuxt, Svelte, or Astro** when run inside an existing repo
- Enforces anti-AI-slop rules (zero emoji bullets, zero purple neon gradients, mandatory `tabular-nums`, crisp `@media print` PDF export)

---

## Lite vs. Pro Comparison

Love the Lite output? Upgrade to **Pro** (one-time payment, lifetime commercial use) to unlock the full multi-theme, multi-mode studio:

| Feature | Free Lite (This Repo) | Pro Single Packs | **2-in-1 Founder Bundle (Best Value)** |
| :--- | :--- | :--- | :--- |
| **Folio Pitch Deck Themes** | 1 (`ivory-monograph`) | **3** (+ `obsidian-ledger`, `stone-terracotta`) | **All 3** |
| **Pitch Deck Archetypes** | 4 core layouts | **All 8** (ARR Waterfall, 2x2 Quadrant, ROI Payback, Architecture) | **All 8** |
| **Chronicle Release Themes** | 1 (`obsidian-telemetry`) | **3** (+ `alabaster-press`, `linen-atelier`) | **All 3** |
| **Chronicle Release Modes** | 1 (`changelog`) | **All 4** (+ Public Roadmap Voting, Seasonal Monograph Before/After, API Migration Gantt & Multi-SDK Tabs) | **All 4** |
| **Production HTML Examples** | 2 Lite samples | 3–4 full examples per pack | **All 7 Full Examples + Bilingual Quickstart** |
| **Commercial Client Rights** | Evaluation / MIT | Unlimited Commercial Use | **Unlimited Commercial Use** |
| **Price** | **$0 (Free)** | `$12` / `$9.90` (`¥49` / `¥39`) | **`$16` / `¥69` (Save 27%)** |

---

## Live Demo & Pro Upgrade

<!-- CHECKOUT_LINKS_START -->
- **Interactive Live Storefront & Playable Demos**: [https://glovenone.github.io/skill-studio/](https://glovenone.github.io/skill-studio/)
- **Card / PayPal Instant Checkout (Gumroad)**:
  - 2-in-1 Founder Visual Ops Bundle ($16, Save 27%): [https://glovenone.gumroad.com/l/founder-visual-ops-bundle](https://glovenone.gumroad.com/l/founder-visual-ops-bundle)
  - Folio Pitch Deck Pro ($12): [https://glovenone.gumroad.com/l/folio-pitch-deck-pro](https://glovenone.gumroad.com/l/folio-pitch-deck-pro)
  - Chronicle Release Hub Pro ($9.90): [https://glovenone.gumroad.com/l/chronicle-release-hub-pro](https://glovenone.gumroad.com/l/chronicle-release-hub-pro)
- **USDT / Crypto Checkout (NOWPayments)**:
  - 2-in-1 Bundle ($16): [https://nowpayments.io/payment/?iid=4804772261](https://nowpayments.io/payment/?iid=4804772261)
  - Folio Pitch Deck Pro ($12): [https://nowpayments.io/payment/?iid=4714676578](https://nowpayments.io/payment/?iid=4714676578)
  - Chronicle Release Hub Pro ($9.90): [https://nowpayments.io/payment/?iid=5273510543](https://nowpayments.io/payment/?iid=5273510543)
<!-- CHECKOUT_LINKS_END -->

---

## License

The Lite editions in this repository are released under the [MIT License](./LICENSE).
