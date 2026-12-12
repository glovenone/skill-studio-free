#!/usr/bin/env node
/**
 * Zero-dependency quality gate for chronicle-release-hub HTML deliverables.
 * Usage: node scripts/verify-chronicle.mjs <path-to-html>
 */
import fs from 'node:fs';
import path from 'node:path';

const ALLOWED_THEMES = ['obsidian-telemetry', 'alabaster-press', 'linen-atelier'];

// Broad emoji & dingbat range check (bans emojis and symbol glyphs used as icons)
const EMOJI_REGEX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;

// Generic AI-slop purple/pink hero gradients
const SLOP_GRADIENT_REGEX = /linear-gradient\([^)]*(#7c3aed|#8b5cf6|#a855f7|#9333ea|#c084fc|#ec4899|rgba\(\s*139\s*,\s*92\s*,\s*246)/i;

// Placeholder filler copy
const PLACEHOLDER_REGEX = /\b(lorem ipsum|coming soon|exciting new updates|replace with|your product here|tbd\b|placeholder text)\b/i;

// External JS CDN libraries (violates zero-dependency rule)
const EXTERNAL_JS_REGEX = /<script[^>]+src=["']https?:\/\//i;

const fileArg = process.argv[2];
if (!fileArg) {
  console.error('Usage: node scripts/verify-chronicle.mjs <file.html>');
  process.exit(1);
}

const fullPath = path.resolve(fileArg);
if (!fs.existsSync(fullPath)) {
  console.error(`FAIL: File not found: ${fullPath}`);
  process.exit(1);
}

const html = fs.readFileSync(fullPath, 'utf8');
const errors = [];
const warnings = [];

// 1. Basic HTML5 & Title
if (!/<!DOCTYPE html>/i.test(html)) {
  errors.push('Missing <!DOCTYPE html> declaration.');
}
if (!/<title>[^<]+<\/title>/i.test(html)) {
  errors.push('Missing non-empty <title> element.');
}

// 2. Theme contract
const themeMatch = html.match(/data-theme=["']([^"']+)["']/);
if (!themeMatch) {
  errors.push('Missing data-theme attribute on root element.');
} else if (!ALLOWED_THEMES.includes(themeMatch[1])) {
  errors.push(`Unsupported data-theme="${themeMatch[1]}". Allowed: ${ALLOWED_THEMES.join(', ')}`);
}

// 3. Zero emojis or dingbat symbol icons
const emojiHit = html.match(EMOJI_REGEX);
if (emojiHit) {
  errors.push(`Forbidden emoji/dingbat symbol detected: "${emojiHit[0]}". Replace with inline SVG stroke icon.`);
}

// 4. Anti-AI-slop gradient & placeholder checks
if (SLOP_GRADIENT_REGEX.test(html)) {
  errors.push('Detected banned generic purple/pink gradient. Use curated theme hairlines and elevation tokens.');
}
const placeholderHit = html.match(PLACEHOLDER_REGEX);
if (placeholderHit) {
  errors.push(`Detected placeholder/filler phrase: "${placeholderHit[0]}". Replace with concrete product copy.`);
}

// 5. Zero external CDN JS dependencies
if (EXTERNAL_JS_REGEX.test(html)) {
  errors.push('Detected external <script src="http..."> dependency. Standalone outputs must have zero external JS dependencies.');
}

// 6. Heading hierarchy
const h1Matches = html.match(/<h1[\s>]/gi) || [];
if (h1Matches.length !== 1) {
  errors.push(`Expected exactly one <h1> element, found ${h1Matches.length}.`);
}
const h2Matches = html.match(/<h2[\s>]/gi) || [];
if (h2Matches.length < 2) {
  errors.push(`Expected at least two <h2> section/entry headings, found ${h2Matches.length}.`);
}

// 7. Inline SVG density & viewBox discipline
const svgMatches = html.match(/<svg[\s\S]*?<\/svg>/gi) || [];
if (svgMatches.length < 4) {
  errors.push(`Expected at least 4 inline <svg> elements (icons + data/architecture visuals), found ${svgMatches.length}.`);
}
const largeDiagrams = svgMatches.filter((s) => {
  const vb = s.match(/viewBox=["']([^"']+)["']/i);
  if (!vb) return false;
  const parts = vb[1].trim().split(/[\s,]+/).map(Number);
  return parts.length === 4 && parts[2] >= 200;
});
if (largeDiagrams.length < 2) {
  errors.push(`Expected at least 2 bespoke inline SVG diagrams/charts (viewBox width >= 200), found ${largeDiagrams.length}.`);
}
const missingViewBox = svgMatches.filter((s) => !/viewBox=/i.test(s)).length;
if (missingViewBox > 0) {
  errors.push(`${missingViewBox} inline <svg> element(s) missing explicit viewBox attribute.`);
}

// 8. Tabular numerals & overflow/print safety
if (!/tabular-nums/.test(html)) {
  errors.push('Missing font-variant-numeric: tabular-nums for aligned versions, dates, and metrics.');
}
if (!/@media\s+print/.test(html)) {
  errors.push('Missing @media print rules for clean browser PDF export.');
}
if (!/min-width:\s*0/.test(html)) {
  warnings.push('No explicit min-width: 0 found; verify grid/flex children do not overflow on narrow viewports.');
}

// 9. Interactive controls check
const hasInteractivity =
  /data-filter=/.test(html) ||
  /data-signal-id=/.test(html) ||
  /data-compare-mode=/.test(html) ||
  /data-lang=/.test(html);
if (!hasInteractivity) {
  errors.push('Missing interactive state hooks (expected at least one of data-filter, data-signal-id, data-compare-mode, or data-lang).');
}
if (!/<script>[\s\S]+<\/script>/i.test(html)) {
  errors.push('Missing inline vanilla JavaScript block to power interactive controls.');
}

// Summary output
const rel = path.relative(process.cwd(), fullPath) || fileArg;
if (errors.length === 0) {
  console.log(`PASS: ${rel} (0 errors, ${warnings.length} warnings | theme=${themeMatch[1]}, svgs=${svgMatches.length}, diagrams=${largeDiagrams.length})`);
  warnings.forEach((w) => console.log(`  WARN: ${w}`));
  process.exit(0);
} else {
  console.error(`FAIL: ${rel} (${errors.length} errors, ${warnings.length} warnings)`);
  errors.forEach((e) => console.error(`  ERROR: ${e}`));
  warnings.forEach((w) => console.error(`  WARN: ${w}`));
  process.exit(1);
}
