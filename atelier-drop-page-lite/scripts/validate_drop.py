#!/usr/bin/env python3
"""
Zero-dependency automated quality gate for Atelier Drop Page HTML files.
Usage: python3 scripts/validate_drop.py path/to/page.html [more.html ...]
"""
import re
import sys
from pathlib import Path

EMOJI_RE = re.compile(
    "["
    "\U0001F300-\U0001FAFF"
    "\u2600-\u26FF"
    "\u2700-\u27BF"
    "]+"
)

EXTERNAL_ASSET_RE = re.compile(
    r"""<(?:script|link|img)[^>]+(?:src|href)\s*=\s*["']https?://""",
    re.IGNORECASE,
)

BANNED_AI_SLOP_RE = re.compile(
    r"""linear-gradient\([^)]*(?:#6366f1|#8b5cf6|#a855f7|#ec4899|purple|magenta)""",
    re.IGNORECASE,
)


def validate_file(path: Path) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []
    if not path.exists():
        return [f"File not found: {path}"], warnings

    html = path.read_text(encoding="utf-8")
    lower = html.lower()

    if "<!doctype html>" not in lower:
        errors.append("Missing <!DOCTYPE html> declaration.")
    if "<title>" not in lower or "</title>" not in lower:
        errors.append("Missing <title> tag.")
    if 'name="viewport"' not in lower and "name='viewport'" not in lower:
        errors.append("Missing responsive viewport <meta> tag.")

    for tag in ("<header", "<main", "<footer"):
        if tag not in lower:
            errors.append(f"Missing semantic landmark: {tag}>")

    if EXTERNAL_ASSET_RE.search(html):
        errors.append("External CDN/network asset detected (violates $0 offline-first rule).")

    emojis = EMOJI_RE.findall(html)
    if emojis:
        errors.append(f"Emoji/Unicode symbol icon detected ({len(emojis)} occurrences). Use inline <svg> instead.")

    if BANNED_AI_SLOP_RE.search(html):
        errors.append("Banned generic purple/magenta AI gradient detected.")

    if "tabular-nums" not in lower:
        errors.append("Missing font-variant-numeric: tabular-nums for aligned metrics/pricing.")

    svgs = re.findall(r"<svg\b[^>]*>", html, re.IGNORECASE)
    if len(svgs) < 2:
        errors.append(f"Expected at least 2 inline <svg> visuals/icons, found {len(svgs)}.")
    else:
        missing_vb = [s for s in svgs if "viewbox" not in s.lower()]
        if missing_vb:
            errors.append(f"{len(missing_vb)} inline <svg> element(s) missing viewBox attribute.")

    if "<table" not in lower or "<thead" not in lower or "<tbody" not in lower:
        errors.append("Missing structured competitor comparison <table> with <thead> and <tbody>.")

    if "@media" not in lower:
        warnings.append("No @media responsive or print rules found.")

    return errors, warnings


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python3 validate_drop.py <file1.html> [file2.html ...]")
        return 1

    total_errors = 0
    for arg in sys.argv[1:]:
        p = Path(arg)
        errs, warns = validate_file(p)
        status = "PASS" if not errs else "FAIL"
        print(f"[{status}] {p.name} — {len(errs)} Errors, {len(warns)} Warnings")
        for e in errs:
            print(f"  ERROR: {e}")
        for w in warns:
            print(f"  WARN:  {w}")
        total_errors += len(errs)

    return 0 if total_errors == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
