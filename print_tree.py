#!/usr/bin/env python3
import fnmatch
from pathlib import Path

# Otomatik hariç tutulacak dosya & klasör desenleri
DEFAULT_EXCLUDES = [
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    "*.pyc",
    "*.pyo",
    "*.gif",
    "*.log",
    "*.sqlite",
    "*.db",
    "*.mp4",
    "*.mov",
    "node_modules",
    "objects",
    "dist",
    "build",
    "env",
    "venv",
    ".venv",
    ".DS_Store",
]


def is_excluded(path: Path):
    name = path.name
    for pat in DEFAULT_EXCLUDES:
        if fnmatch.fnmatch(name, pat) or fnmatch.fnmatch(str(path), pat):
            return True
    return False


def print_tree(root: Path, prefix: str = "", is_last: bool = True):
    connector = "└── " if is_last else "├── "
    print(prefix + connector + root.name)

    if not root.is_dir():
        return

    # Tarih sırası & dosya/dizin ayrımı
    entries = sorted(root.iterdir(), key=lambda p: (p.is_file(), p.name.lower()))

    # Filtre
    entries = [e for e in entries if not is_excluded(e)]

    for i, entry in enumerate(entries):
        last = i == len(entries) - 1
        new_prefix = prefix + ("    " if is_last else "│   ")
        print_tree(entry, new_prefix, last)


if __name__ == "__main__":
    print_tree(Path(".").resolve(), "", True)
