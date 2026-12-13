#!/usr/bin/env python3
"""Zero-dependency quality validator for Briefing Audit Report HTML deliverables."""
import re
import sys
from pathlib import Path

EMOJI_PATTERN = re.compile(
    "["
    "\U0001F300-\U0001FAFF"
    "\U00002600-\U000027BF"
    "\U00002B50-\U00002B55"
    "]+",
    flags=re.UNICODE,
)

PLACEHOLDER_PATTERNS = [
    r"\bLorem ipsum\b",
    r"\bTODO\b",
    r"\bTBD\b",
    r"\bFIXME\b",
    r"\[INSERT\b",
]

EXTERNAL_ASSET_PATTERNS = [
    r"https?://fonts\.googleapis\.com",
    r"https?://cdn\.jsdelivr\.net",
    r"https?://unpkg\.com",
    r"https?://cdnjs\.cloudflare\.com",
]


def validate(file_path: Path) -> int:
    if not file_path.exists():
        print(f"ERROR: File not found: {file_path}")
        return 1

    html = file_path.read_text(encoding="utf-8")
    errors: list[str] = []
    warnings: list[str] = []

    # 1. Check banned Emoji / Unicode symbol icons
    emoji_hits = EMOJI_PATTERN.findall(html)
    if emoji_hits:
        errors.append(f"Banned Emoji/Unicode icon(s) detected: {set(emoji_hits)}")

    # 2. Check external CDN / font dependencies
    for pat in EXTERNAL_ASSET_PATTERNS:
        if re.search(pat, html, re.IGNORECASE):
            errors.append(f"External CDN/font dependency detected matching: {pat}")

    # 3. Check placeholder text
    for pat in PLACEHOLDER_PATTERNS:
        if re.search(pat, html, re.IGNORECASE):
            errors.append(f"Placeholder text detected matching: {pat}")

    # 4. Check inline SVG presence & accessibility
    svgs = re.findall(r"<svg\b[^>]*>", html, re.IGNORECASE)
    if len(svgs) < 3:
        errors.append(f"Expected at least 3 inline SVG visualizations, found {len(svgs)}")
    missing_viewbox = [s for s in svgs if "viewBox" not in s]
    if missing_viewbox:
        errors.append(f"{len(missing_viewbox)} inline <svg> element(s) missing viewBox")

    # 5. Check print stylesheet
    if "@media print" not in html:
        errors.append("Missing @media print rules for clean PDF export")

    # 6. Check tabular-nums for financial/metric alignment
    if "tabular-nums" not in html:
        warnings.append("Consider adding font-variant-numeric: tabular-nums for metric alignment")

    # 7. Check balanced svg tags
    open_svg = len(re.findall(r"<svg\b", html, re.IGNORECASE))
    close_svg = len(re.findall(r"</svg>", html, re.IGNORECASE))
    if open_svg != close_svg:
        errors.append(f"Unbalanced <svg> tags: {open_svg} open vs {close_svg} close")

    print(f"=== Briefing Audit Report Validator: {file_path.name} ===")
    print(f"Inline SVGs: {len(svgs)} | Errors: {len(errors)} | Warnings: {len(warnings)}")
    for e in errors:
        print(f"  [ERROR] {e}")
    for w in warnings:
        print(f"  [WARN]  {w}")

    if not errors:
        print("RESULT: PASS (0 Errors)")
        return 0
    print("RESULT: FAIL")
    return 1


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 validate_report.py <report.html> [more_reports.html ...]")
        sys.exit(2)
    exit_code = 0
    for arg in sys.argv[1:]:
        rc = validate(Path(arg))
        if rc != 0:
            exit_code = 1
    sys.exit(exit_code)
