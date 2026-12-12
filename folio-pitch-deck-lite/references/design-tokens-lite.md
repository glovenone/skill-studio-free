# Design Tokens — Ivory Monograph (Lite Edition)

Lite edition includes the signature `ivory-monograph` light editorial theme.
Upgrade to **Folio Pitch Deck Pro** to unlock `obsidian-ledger` (dark executive board review) and `stone-terracotta` (warm enterprise proposal).

```css
:root,
[data-theme="ivory-monograph"] {
  --bg-stage: #E6E1D6;
  --bg-canvas: #F6F3EC;
  --bg-surface: #FDFBF7;
  --bg-subtle: #EFECE3;
  --ink-primary: #141518;
  --ink-secondary: #535863;
  --ink-muted: #7C808A;
  --rule: rgba(20, 21, 24, 0.13);
  --rule-strong: rgba(20, 21, 24, 0.28);
  --accent-primary: #125B47;
  --accent-primary-soft: rgba(18, 91, 71, 0.10);
  --accent-secondary: #B67422;
  --accent-secondary-soft: rgba(182, 116, 34, 0.11);
  --chart-grid: rgba(20, 21, 24, 0.10);
  --font-serif: 'Newsreader', 'Iowan Old Style', Georgia, serif;
  --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', ui-monospace, Menlo, monospace;
}
```

## Grid & Typography Floor

- Fixed `1440 x 810` (`16:9`) logical stage with `44px 58px` outer safe margins.
- Display cover title: `64px` `--font-serif`, weight `500`, tracking `-0.03em`.
- Content slide assertion headline: `36px` `--font-serif`, weight `500`, tracking `-0.025em`.
- All metrics, tables, and axis ticks: `font-variant-numeric: tabular-nums`.
