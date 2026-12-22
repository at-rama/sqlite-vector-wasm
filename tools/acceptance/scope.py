#!/usr/bin/env python3
"""Require full acceptance unless a complete PR diff and published subject permit exemption."""
from pathlib import Path
import os
import re
import subprocess
import sys


def git(*args):
    return subprocess.check_output(["git", *args], stderr=subprocess.PIPE)


def classify():
    if os.environ.get("EVENT_NAME") != "pull_request":
        return False, "manual or unknown event"
    base = os.environ.get("BASE_SHA", "")
    head = os.environ.get("HEAD_SHA", "")
    if any(not re.fullmatch(r"[0-9a-f]{40}", ref) or ref == "0" * 40 for ref in (base, head)):
        return False, "missing or invalid comparison revision"
    try:
        for ref in (base, head):
            git("cat-file", "-e", ref + "^{commit}")
        if git("rev-parse", "HEAD").strip().decode() != head or git("status", "--porcelain", "--untracked-files=all"):
            return False, "checkout is not the clean exact PR head"
        git("merge-base", "--is-ancestor", base, head)
        diff = git("diff", "--no-ext-diff", "--no-textconv", "--ignore-submodules=none",
                   "--no-renames", "--raw", "--no-abbrev", "-z", base, head, "--")
    except (OSError, subprocess.CalledProcessError):
        return False, "comparison unavailable or ambiguous"
    entries = diff.split(b"\0")
    if entries[-1] != b"" or len(entries) < 3 or len(entries) % 2 != 1:
        return False, "empty or invalid diff"
    for metadata, path in zip(entries[:-1:2], entries[1:-1:2]):
        if not (path.startswith(b"site/") or path in (b"README.md", b"docs/usage.md", b"tools/site/demo-runtime.json")):
            return False, "changes outside recognized Site inputs"
        match = re.fullmatch(rb":(000000|100644|100755) (000000|100644|100755) [0-9a-f]{40} [0-9a-f]{40} ([ADM])", metadata)
        if not match:
            return False, "non-regular or ambiguous input change"
    return True, "complete diff confined to recognized Site inputs"


def published():
    result = subprocess.run(
        ["node", str(Path(__file__).with_name("published-scope.mjs"))],
        check=True, stdout=subprocess.PIPE, text=True,
    )
    return result.stdout.strip()


def required(resolve=published):
    applicable, reason = classify()
    if not applicable:
        return True, reason
    try:
        subject = resolve()
        if not subject:
            return True, "published eligibility unavailable"
    except (OSError, subprocess.CalledProcessError):
        return True, "published eligibility unavailable"
    return False, "verified published documentation subject: " + subject


if __name__ == "__main__":
    value, reason = required()
    print("required=" + str(value).lower())
    print("Acceptance scope: " + reason, file=sys.stderr)
