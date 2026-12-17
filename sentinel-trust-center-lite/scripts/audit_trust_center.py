#!/usr/bin/env python3
"""
Sentinel Trust Center — Zero-Dependency Quality Audit Script.
Checks generated Trust Center HTML files for:
  - Zero emoji / Unicode symbol icons
  - Zero external CDN / paid API runtime dependencies
  - Required enterprise security sections & inline SVG architecture
  - Print whitepaper (@media print) & responsive layout support
"""

import re
import sys
from pathlib import Path

EMOJI_RE = re.compile(
    "["
    "\U0001F300-\U0001FAFF"
    "\U00002600-\U000027BF"
    "\U0001F1E0-\U0001F1FF"
    "]+",
    flags=re.UNICODE,
)

EXTERNAL_ASSET_RE = re.compile(
    r"""(?:src|href)\s*=\s*["']https?://(?!example\.com|trust\.|security\.)[^"']+\.(?:js|css|woff2?|ttf)(?:\?[^"']*)?["']""",
    re.IGNORECASE,
)

FONT_CDN_RE = re.compile(
    r"""fonts\.googleapis\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com""",
    re.IGNORECASE,
)


def audit_file(path: Path) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []

    if not path.exists():
        return [f"File not found: {path}"], []

    html = path.read_text(encoding="utf-8")
    lower = html.lower()

    # 1. Basic HTML structure
    if "<!doctype html>" not in lower:
        errors.append("Missing <!DOCTYPE html> declaration.")
    if "<title>" not in lower or "</title>" not in lower:
        errors.append("Missing <title> tag.")
    if 'name="viewport"' not in lower:
        errors.append("Missing responsive viewport meta tag.")

    # 2. Zero Emoji / Unicode symbol icons
    emojis = EMOJI_RE.findall(html)
    if emojis:
        sample = ", ".join(sorted(set(emojis))[:5])
        errors.append(f"Found forbidden Emoji/Unicode icons ({len(emojis)} occurrences): {sample}")

    # 3. Zero external runtime CDN dependencies
    if EXTERNAL_ASSET_RE.search(html) or FONT_CDN_RE.search(html):
        errors.append("Found external CDN script/stylesheet/font dependency. Must be 100% offline ($0).")

    # 4. Inline SVG presence (architecture diagram + icons/charts)
    svg_count = len(re.findall(r"<svg\b", lower))
    if svg_count < 3:
        errors.append(f"Expected at least 3 inline <svg> elements (icons + architecture/charts), found {svg_count}.")

    # 5. Required Trust Center modules
    required_keywords = [
        ("Compliance framework", r"soc\s*2|iso\s*27001|gdpr|hipaa|pci-dss"),
        ("Subprocessor directory", r"subprocessor"),
        ("Security questionnaire / FAQ", r"<details|faq|questionnaire|disclosure"),
        ("Encryption / Architecture", r"aes-256|tls\s*1\.3|encryption"),
    ]
    for label, pattern in required_keywords:
        if not re.search(pattern, lower):
            errors.append(f"Missing required Trust Center section or content: {label}")

    # 6. Print whitepaper mode & responsive media queries
    if "@media print" not in lower:
        errors.append("Missing @media print rules for Whitepaper PDF export.")
    if "@media (max-width" not in lower and "@media(max-width" not in lower:
        warnings.append("No responsive max-width media query detected.")

    # 7. Tabular numerals check
    if "tabular-nums" not in lower:
        warnings.append("Consider adding font-variant-numeric: tabular-nums for aligned metrics.")

    return errors, warnings


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python3 audit_trust_center.py <file1.html> [file2.html ...]")
        return 2

    total_errors = 0
    for arg in sys.argv[1:]:
        p = Path(arg)
        errors, warnings = audit_file(p)
        status = "PASS" if not errors else "FAIL"
        print(f"[{status}] {p.name} — {len(errors)} Errors, {len(warnings)} Warnings")
        for e in errors:
            print(f"  ERROR: {e}")
        for w in warnings:
            print(f"  WARN:  {w}")
        total_errors += len(errors)

    return 0 if total_errors == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
