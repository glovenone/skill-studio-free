---
name: sentinel-trust-center-lite
description: Free Lite edition of Sentinel Trust Center. Build a clean, zero-dependency Enterprise Trust Center & Security Whitepaper microsite (Swiss Ledger theme) with inline SVG architecture, compliance cards, subprocessor directory, and PDF print export. Zero external API cost ($0).
---

# Sentinel Trust Center (Free Lite Edition)

Build a publication-grade, offline-first **Enterprise Trust Center & Security Whitepaper** microsite in pure HTML/CSS/inline SVG (`$0` external API cost, zero emojis, zero CDN dependencies).

## Included in Free Lite Edition
- **1 Editorial Theme**: `themes/swiss-ledger.css` (High-contrast Swiss typographic whitepaper theme)
- **1 Complete Production Example**: `examples/02-meridian-pay-api.html` (FinTech PCI-DSS 4.0 + SOC 1/2 Trust Center)
- **Zero-Dependency Audit Script**: `scripts/audit_trust_center.py` (verifies zero emojis, zero external CDNs, inline SVG presence, and `@media print` readiness)

## Upgrade to Sentinel Trust Center Pro
Need dark-mode AI security or healthcare/GDPR themes and multi-industry templates? Upgrade to **Sentinel Trust Center Pro** ($12 one-time) to unlock:
- **3 Original Themes**: `obsidian-vault` (Dark AI/Cybersecurity), `swiss-ledger` (FinTech/SaaS), and `forest-council` (Healthcare HIPAA/GDPR)
- **3 Full Cross-Industry Examples + 2x Retina Previews**: AI Inference Gateway (`Aegis AI Cloud`), Cross-Border Settlement API (`Meridian Pay`), and Clinical EHR/HIPAA Platform (`Veritas Health`)
- **Full Framework Auto-Detection**: Drop-in guidance for React/Next.js, Vue/Nuxt, Svelte, Astro, or standalone HTML.

## Quick Usage
1. Inspect the target workspace for existing frameworks or generate a standalone `trust-center.html`.
2. Follow the 6-module structure in `examples/02-meridian-pay-api.html` (Hero, Certifications, Inline SVG Data-Flow Architecture, Controls & 90-Day Uptime, Filterable Subprocessors, SIG Lite / CAIQ FAQ).
3. Run quality verification before shipping:
```bash
python3 scripts/audit_trust_center.py path/to/trust-center.html
```
