#!/usr/bin/env node
/**
 * Folio Pitch Deck — Static Hygiene & Quality Validator
 * Zero-dependency Node.js (>=18) verifier for generated HTML slide decks.
 */

import fs from 'node:fs';
import path from 'node:path';

const targetPath = process.argv[2];
if (!targetPath) {
  console.error('Usage: node scripts/verify-deck.mjs <path-to-deck.html>');
  process.exit(1);
}

const absPath = path.resolve(targetPath);
if (!fs.existsSync(absPath)) {
  console.error(`FAIL: File not found -> ${absPath}`);
  process.exit(1);
}

const html = fs.readFileSync(absPath, 'utf8');
const errors = [];
const warnings = [];

// 1. Check curated editorial theme
const themeMatch = html.match(/data-theme="(ivory-monograph|obsidian-ledger|stone-terracotta)"/);
if (!themeMatch) {
  errors.push('Missing or invalid data-theme attribute (expected ivory-monograph, obsidian-ledger, or stone-terracotta).');
}

// 2. Check zero external JS libraries
const forbiddenScripts = /<script[^>]+src=["'][^"']*(chart\.js|echarts|plotly|highcharts|d3|tailwindcss|cdn\.jsdelivr|unpkg\.com|cdnjs\.cloudflare)[^"']*["']/i;
if (forbiddenScripts.test(html)) {
  errors.push('Detected external CDN JavaScript library; all charts and runtime controls must be zero-dependency inline code.');
}

// 3. Check for emoji or Unicode dingbat icon abuse inside slide bodies
const slideRegex = /<section\b[^>]*class="[^"]*\bslide\b[^"]*"[^>]*>([\s\S]*?)<\/section>/gi;
const slides = [];
let m;
while ((m = slideRegex.exec(html)) !== null) {
  slides.push({ full: m[0], inner: m[1] });
}

if (slides.length < 2) {
  errors.push(`Expected at least 2 slides (<section class="slide">), found ${slides.length}.`);
}

const emojiDingbatRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
slides.forEach((s, idx) => {
  const textOnly = s.inner.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ');
  const hit = textOnly.match(emojiDingbatRe);
  if (hit) {
    errors.push(`Slide ${idx + 1}: Contains disallowed emoji or Unicode dingbat icon ("${hit[0]}"). Replace with inline Lucide-style SVG.`);
  }
  if (!/data-notes="[^"]+"/i.test(s.full)) {
    warnings.push(`Slide ${idx + 1}: Missing speaker notes (data-notes="...").`);
  }
  const headingMatch = s.inner.match(/<(h1|h2)\b[^>]*>([\s\S]*?)<\/\1>/i);
  if (!headingMatch) {
    errors.push(`Slide ${idx + 1}: Missing primary heading (<h1> or <h2>).`);
  } else {
    const cleanHeading = headingMatch[2].replace(/<[^>]+>/g, '').trim();
    const genericLabels = /^(traction|market|product|problem|solution|overview|agenda|summary|team|ask|financials)$/i;
    if (genericLabels.test(cleanHeading)) {
      errors.push(`Slide ${idx + 1}: Generic label headline "${cleanHeading}". Rewrite as an assertion takeaway.`);
    }
  }
});

// 4. Verify inline SVG visualization ratio across content slides
const contentSlides = slides.slice(1);
let slidesWithDataSvg = 0;
contentSlides.forEach((s) => {
  const svgs = s.inner.match(/<svg\b[^>]*viewBox="[^"]+"[^>]*>/gi) || [];
  const hasChartOrDiagram = svgs.some((tag) => {
    const vb = tag.match(/viewBox="0 0 (\d+)\s+(\d+)"/i);
    return vb && (Number(vb[1]) >= 200 || Number(vb[2]) >= 120);
  });
  if (hasChartOrDiagram) slidesWithDataSvg += 1;
});

if (contentSlides.length > 0 && slidesWithDataSvg / contentSlides.length < 0.5) {
  errors.push(`Data visualization ratio too low: ${slidesWithDataSvg}/${contentSlides.length} content slides include a bespoke inline SVG chart/diagram (minimum 50%).`);
}

// 5. Verify tabular numerals and print pagination
if (!/tabular-nums/.test(html)) {
  errors.push('Missing font-variant-numeric: tabular-nums styling for financial figures.');
}
if (!/@media\s+print/.test(html) || !/@page\s*\{/.test(html)) {
  errors.push('Missing @media print and @page 16:9 PDF export rules.');
}

// 6. Report
console.log(`Deck verified: ${path.basename(absPath)}`);
console.log(`- Theme: ${themeMatch ? themeMatch[1] : 'UNKNOWN'}`);
console.log(`- Slides: ${slides.length} total (${slidesWithDataSvg}/${contentSlides.length} content slides with bespoke inline SVG visuals)`);
console.log(`- Warnings: ${warnings.length}`);
warnings.forEach((w) => console.log(`  [WARN] ${w}`));

if (errors.length > 0) {
  console.error(`- Errors: ${errors.length}`);
  errors.forEach((e) => console.error(`  [FAIL] ${e}`));
  process.exit(1);
}

console.log('PASS: Deck satisfies all Folio Pitch Deck editorial & structural standards.');
process.exit(0);
