---
name: folio-pitch-deck-lite
description: Free Lite Edition of Folio Pitch Deck. Create clean 16:9 Swiss editorial Seed/Series A investor pitch decks in the Ivory Monograph light theme with inline SVG traction charts, keyboard navigation, and PDF export. Upgrade to Folio Pitch Deck Pro for all 3 themes, 8 slide archetypes, board reviews, and enterprise ROI proposals.
---

# Folio Pitch Deck — Free Lite Edition

Build crisp, zero-API-cost **Seed / Series A investor pitch decks** in our signature **Ivory Monograph** light editorial theme: disciplined 12-column grids, optical serif headlines (`Newsreader`), tabular financial figures (`tabular-nums`), zero-dependency inline SVG bar/area charts, keyboard navigation, Overview Grid (`G`), Speaker Notes (`N`), and exact 16:9 `@media print` PDF export.

> **Lite vs. Pro Edition** — This open-source Lite edition includes **1 base theme (`ivory-monograph`)** and **1 core scenario (Seed / Series A Pitch Deck)**.
>
> | Capability | Free Lite Edition | Pro Edition ($12 / ¥49) |
> | :--- | :--- | :--- |
> | Editorial Themes | 1 (`ivory-monograph`) | **3** (`ivory-monograph`, `obsidian-ledger`, `stone-terracotta`) |
> | Scenarios & Blueprints | Seed / Series A Pitch (4–6 slides) | **All 3** (Series A Pitch, Q4 Board QBR, Enterprise B2B ROI Proposal) |
> | Slide Archetypes | 4 core layouts | **All 8 archetypes** (incl. Waterfall Bridge, 2x2 Quadrant, Payback Curve, Architecture Schematic) |
> | Inline SVG Chart Engine | Basic Bar/Line Growth Chart | **Full Financial Suite** (Combo ARR+NRR, Waterfall Bridge, Payback Break-Even, 2x2 Quadrant, Architecture) |
> | Reference HTML Decks | 1 Lite sample | **3 Complete Production Decks** + 2x Retina Previews |
> | Commercial Client Use | Personal / Evaluation (MIT) | **Unlimited Commercial & Client Deliverables** |
>
> Unlock the full Pro edition (or the 2-in-1 Founder Visual Ops Bundle with Chronicle Release Hub Pro at 27% off) via our Skill Studio storefront.

---

## Scope, Dependencies & Cost

- **Produces**: A self-contained single-file 16:9 HTML investor pitch deck (or framework component inside an existing React/Vue/Astro/Svelte repo).
- **External API / Credit Cost**: `$0` — zero paid APIs, zero external JS chart libraries, zero stock photos.
- **Optional Verification**: Run `node scripts/verify-deck.mjs <deck.html>` (Node.js >= 18).

---

## Step 1: Detect Workspace Target

- If inside an existing Next.js/React/Vue/Svelte/Astro repo and the user asks for an app route, port the `ivory-monograph` tokens and inline SVG markup into idiomatic framework components.
- Otherwise, output a standalone single-file `.html` deck using `assets/deck-shell-lite.html`.

## Step 2: Structure a 4–6 Slide Seed / Series A Arc

Extract concrete facts from the user's prompt or docs. Keep every content slide scannable in under 8 seconds (max 65–85 words outside chart labels):

1. **Slide 1 — Cover Monograph**: Eyebrow pill, serif thesis headline, concise 2-line subtitle, presenter metadata, and 3-row key traction ledger.
2. **Slide 2 — Market Tension & Thesis**: 3–4 KPI boxes + asymmetric comparison table showing why status quo breaks.
3. **Slide 3 — Traction & Growth Trajectory**: Mandatory inline `<svg>` quarterly ARR / user growth bar chart (`viewBox="0 0 680 340"`) with direct bar value labels paired with an efficiency ledger (`tabular-nums`).
4. **Slide 4 — Financing Ask & 18-Month Milestones**: Round ask amount, capital allocation split bar, and 2–4 concrete milestones.

## Step 3: Enforce Editorial Anti-AI-Slop Rules

Load exact tokens from `references/design-tokens-lite.md` (`data-theme="ivory-monograph"`):

- **NO emoji or Unicode dingbat icons** (`🚀`, `✅`, `🔥`, `⚡`, `📊`). Use crisp inline `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">`.
- **NO purple/magenta gradients**, neon shadows, or glassmorphic floating blobs.
- **Assertion headlines only**: Never write *"Traction"* or *"Market"*. Write *"ARR scaled 4.4x in five quarters with 142% net dollar retention."*
- **Strict 16:9 viewport lock**: Every slide sits in a fixed `1440x810` stage auto-scaled via CSS transform with zero vertical scrolling.
- **Mandatory `font-variant-numeric: tabular-nums`** on all numbers, KPIs, tables, and axis ticks.

## Step 4: Verify Before Delivery

Run the bundled linter on standalone HTML outputs and resolve every error:

```bash
node scripts/verify-deck.mjs path/to/deck.html
```
