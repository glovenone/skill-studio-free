#!/usr/bin/env node
/**
 * Codex API Reference — Zero-Dependency Quality Gate Linter
 * Usage: node scripts/lint-api-docs.mjs <file.html> [file2.html ...]
 */
import fs from 'node:fs';
import path from 'node:path';

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('Usage: node scripts/lint-api-docs.mjs <file.html> [...]');
  process.exit(1);
}

const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const PLACEHOLDER_RE = /\b(lorem ipsum|TODO|TBD|FIXME)\b/i;
const EXTERNAL_ASSET_RE = /(?:src|href)=["']https?:\/\/[^"']+\.(?:css|js|png|jpg|jpeg|svg|woff2?)["']/i;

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

  if (!html.includes('<!DOCTYPE html>')) errors.push('Missing <!DOCTYPE html> declaration');
  if (EMOJI_RE.test(html)) errors.push('Contains forbidden Emoji or Unicode symbol icons (use inline SVG)');
  if (PLACEHOLDER_RE.test(html)) errors.push('Contains placeholder text (Lorem ipsum / TODO / TBD)');
  if (EXTERNAL_ASSET_RE.test(html)) errors.push('Contains external CDN/image asset URL (must be 100% self-contained)');

  const svgCount = (html.match(/<svg\b/gi) || []).length;
  if (svgCount < 3) errors.push(`Expected at least 3 inline <svg> elements (icons + architecture diagram), found ${svgCount}`);

  if (!/<nav\b/i.test(html)) errors.push('Missing semantic <nav> sidebar or header navigation');
  if (!/<table\b/i.test(html)) errors.push('Missing parameter or rate-limit <table>');
  if (!/\b(GET|POST|PUT|DELETE)\b/.test(html)) errors.push('Missing HTTP method badges');
  if (!/data-lang=/i.test(html)) errors.push('Missing interactive multi-language SDK tabs (data-lang)');
  if (!/data-status=/i.test(html)) errors.push('Missing interactive response status explorer (data-status)');
  if (!/@media print/i.test(html)) errors.push('Missing @media print stylesheet rules');

  if (errors.length === 0) {
    console.log(`[PASS] ${path.basename(file)} — 0 errors (${svgCount} inline SVGs)`);
  } else {
    console.error(`[FAIL] ${path.basename(file)} — ${errors.length} error(s):`);
    for (const err of errors) console.error(`  - ${err}`);
    totalErrors += errors.length;
  }
}

if (totalErrors > 0) {
  console.error(`\nQuality gate failed with ${totalErrors} error(s).`);
  process.exit(1);
}
console.log('\nAll API documentation files passed the Codex quality gate (0 errors).');
