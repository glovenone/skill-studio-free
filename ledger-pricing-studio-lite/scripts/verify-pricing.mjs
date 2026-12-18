#!/usr/bin/env node
/**
 * Zero-dependency quality verifier for Ledger Pricing Studio HTML deliverables.
 * Usage: node scripts/verify-pricing.mjs <file1.html> [file2.html ...]
 */
import fs from 'node:fs';
import path from 'node:path';

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('Usage: node scripts/verify-pricing.mjs <file.html> [...]');
  process.exit(2);
}

const VALID_THEMES = new Set(['foundry-paper', 'obsidian-ledger', 'swiss-cobalt']);

const EMOJI_AND_SYMBOL_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u2713\u2714\u2715\u2716\u2717\u2718\u2605\u2606\u26A1\u2728\u2705\u274C]/u;

const SLOP_PHRASES = [
  /lorem ipsum/i,
  /\bacme\s+corp\b/i,
  /\bcompany\s+name\b/i,
  /\$XX\b/,
  /\bsupercharge your\b/i,
  /\bunlock the power of\b/i,
  /\brevolutionize your\b/i,
  /\bseamless synergy\b/i,
];

const PURPLE_GRADIENT_RE = /linear-gradient\([^)]*(#7c3aed|#8b5cf6|#a855f7|#6366f1|#9333ea|purple|violet)[^)]*(#ec4899|#f472b6|#06b6d4|#3b82f6|pink|magenta|cyan)/i;

let totalErrors = 0;

for (const file of files) {
  const abs = path.resolve(file);
  if (!fs.existsSync(abs)) {
    console.error(`[FAIL] File not found: ${file}`);
    totalErrors++;
    continue;
  }

  const html = fs.readFileSync(abs, 'utf8');
  const errors = [];
  const warnings = [];

  // 1. Doctype & valid theme
  if (!/<!doctype html>/i.test(html)) {
    errors.push('Missing <!doctype html> declaration.');
  }
  const themeMatch = html.match(/data-theme=["']([^"']+)["']/);
  if (!themeMatch) {
    errors.push('Missing data-theme attribute on root element.');
  } else if (!VALID_THEMES.has(themeMatch[1])) {
    errors.push(`Unknown data-theme "${themeMatch[1]}". Expected one of: ${[...VALID_THEMES].join(', ')}`);
  }

  // 2. Exactly one <h1>
  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`Expected exactly 1 <h1> element, found ${h1Matches.length}.`);
  } else {
    const h1Text = h1Matches[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const wordCount = h1Text.split(/\s+/).filter(Boolean).length;
    if (wordCount > 18) {
      warnings.push(`<h1> has ${wordCount} words; aim for <= 14 words for punchy editorial framing.`);
    }
  }

  // 3. Zero emojis or Unicode symbol icons
  const textWithoutScripts = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  if (EMOJI_AND_SYMBOL_RE.test(textWithoutScripts)) {
    const m = textWithoutScripts.match(EMOJI_AND_SYMBOL_RE);
    errors.push(`Forbidden emoji or Unicode symbol icon detected ("${m[0]}"). Use inline SVG icons instead.`);
  }

  // 4. Anti-AI-slop & placeholder checks
  for (const re of SLOP_PHRASES) {
    if (re.test(textWithoutScripts)) {
      errors.push(`AI-slop or placeholder phrase detected matching ${re}.`);
    }
  }
  if (PURPLE_GRADIENT_RE.test(html)) {
    errors.push('Forbidden generic purple-to-pink/cyan AI gradient detected.');
  }
  if (/filter:\s*blur\(\s*(4\d|[5-9]\d|\d{3})px\s*\)/i.test(html)) {
    errors.push('Forbidden decorative heavy blur orb detected.');
  }

  // 5. External CDN / external runtime dependency check ($0 offline integrity)
  if (/<script[^>]+src=["']https?:\/\//i.test(html) || /<link[^>]+href=["']https?:\/\/[^"']*fonts\.googleapis/i.test(html)) {
    errors.push('External CDN script or remote stylesheet detected. Deliverables must render offline with $0 external dependencies.');
  }

  // 6. Tabular numerals enforcement
  if (!/font-variant-numeric:\s*tabular-nums/i.test(html)) {
    errors.push('Missing font-variant-numeric: tabular-nums CSS rule for numeric figures.');
  }

  // 7. Inline SVG charts & icons
  const svgMatches = html.match(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi) || [];
  if (svgMatches.length < 3) {
    errors.push(`Expected inline SVG icons and at least one data chart (<svg> count: ${svgMatches.length}).`);
  }
  const hasDataChartSvg = svgMatches.some((s) => /role=["']img["']/.test(s) && /viewBox=["']0 0 \d{3,} \d{2,}["']/.test(s));
  if (!hasDataChartSvg) {
    errors.push('Missing accessible data visualization <svg role="img" viewBox="0 0 W H"> chart.');
  }

  // 8. Live interactivity & math wiring
  const hasInteractiveControl =
    /<input[^>]+type=["']range["']/i.test(html) ||
    /data-billing=/i.test(html) ||
    /data-addon=/i.test(html) ||
    /data-preset=/i.test(html);
  if (!hasInteractiveControl) {
    errors.push('Missing interactive pricing/calculator controls (range slider, billing toggle, preset, or add-on toggle).');
  }
  const hasScript = /<script\b[^>]*>[\s\S]*addEventListener\(/i.test(html);
  if (!hasScript) {
    errors.push('Missing live vanilla JS event listeners for interactive pricing/ROI calculations.');
  }

  // 9. Print stylesheet & focus accessibility
  if (!/@media\s+print/i.test(html)) {
    warnings.push('No @media print rule found; consider adding print-friendly quote styling.');
  }
  if (!/:focus-visible/i.test(html)) {
    errors.push('Missing :focus-visible keyboard accessibility styles.');
  }
  if (!/@media\s*\(max-width:/i.test(html)) {
    errors.push('Missing responsive @media (max-width: ...) breakpoints.');
  }

  if (errors.length === 0) {
    console.log(`[PASS] ${file} (0 errors${warnings.length ? `, ${warnings.length} warnings` : ''})`);
    for (const w of warnings) console.log(`  WARN: ${w}`);
  } else {
    console.error(`[FAIL] ${file} (${errors.length} errors)`);
    for (const e of errors) console.error(`  ERROR: ${e}`);
    for (const w of warnings) console.log(`  WARN: ${w}`);
    totalErrors += errors.length;
  }
}

process.exit(totalErrors === 0 ? 0 : 1);
