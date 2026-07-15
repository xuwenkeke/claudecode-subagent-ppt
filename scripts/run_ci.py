#!/usr/bin/env python3
"""
CI script for subagent-ppt.

Runs golden rules plus project-specific checks.
Exit 0 = all pass, exit 1 = failures.
"""
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

from golden_rules import check_all


def main():
    print("Running golden rules...")
    # Source directories to check. Add "deck" once the HTML deck exists.
    src_dirs = ["slides"]
    docs_dir = ".plans/subagent-ppt/docs"
    fails, warns, _infos = check_all(src_dirs, docs_dir=docs_dir)

    if fails > 0 or warns > 0:
        print("\nGolden rules reported issues.")

    # Project-specific checks can be added here.
    # Example: verify deck has 25 slides after implementation.

    sys.exit(1 if fails > 0 else 0)


if __name__ == "__main__":
    main()
