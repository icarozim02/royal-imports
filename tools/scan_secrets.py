"""Local, read-only high-confidence secret scan. Never prints matched values.

Usage: python tools/scan_secrets.py
Scans tracked/untracked text, ignored site/.env.local, client bundles, and Git
patch history. A clean result does not replace a full dedicated scanner review.
"""

import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PATTERNS = {
    "private_key": re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"),
    "supabase_secret": re.compile(r"sb_secret_[A-Za-z0-9_-]{16,}"),
    "github_token": re.compile(r"gh[pousr]_[A-Za-z0-9_]{30,}"),
    "aws_access_key": re.compile(r"AKIA[0-9A-Z]{16}"),
    "openai_secret": re.compile(r"sk-(?:proj-)?[A-Za-z0-9_-]{20,}"),
    "database_password_url": re.compile(r"postgres(?:ql)?://[^:/@\s]+:[^@\s]+@"),
    "service_role_assignment": re.compile(r"(?m)^\s*(?:SUPABASE_SERVICE_ROLE_KEY|SUPABASE_SECRET_KEY)\s*=\s*\S+"),
}
TEXT_SUFFIXES = {".ts", ".tsx", ".js", ".mjs", ".cjs", ".py", ".sql", ".json", ".md", ".yml", ".yaml", ".toml", ".txt", ".env"}


def classify(text):
    return sorted(name for name, pattern in PATTERNS.items() if pattern.search(text))


def read_text(path):
    if not path.is_file() or path.stat().st_size > 4_000_000:
        return None
    try:
        return path.read_text(encoding="utf-8")
    except (UnicodeError, OSError):
        return None


def main():
    paths = subprocess.check_output(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"], cwd=ROOT
    ).decode("utf-8", "replace").split("\0")
    selected = []
    for name in paths:
        if not name:
            continue
        path = ROOT / name
        if path.suffix.lower() in TEXT_SUFFIXES or path.name.startswith(".env"):
            selected.append(path)
    selected.append(ROOT / "site" / ".env.local")
    selected.extend((ROOT / "site" / ".next" / "static").rglob("*.js"))
    findings = []
    for path in selected:
        content = read_text(path)
        if content is None:
            continue
        for kind in classify(content):
            findings.append({"scope": "file", "path": str(path.relative_to(ROOT)), "kind": kind})
    history = subprocess.check_output(
        ["git", "log", "--all", "-p", "--text", "--no-ext-diff"], cwd=ROOT
    ).decode("utf-8", "replace")
    for kind in classify(history):
        findings.append({"scope": "git_history", "kind": kind})
    print(json.dumps({"files_checked": len(selected), "findings": findings}, ensure_ascii=False, indent=2))
    if findings:
        raise SystemExit(2)


if __name__ == "__main__":
    main()
