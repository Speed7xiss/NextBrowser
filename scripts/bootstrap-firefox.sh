#!/usr/bin/env bash
set -euo pipefail

# Follow Mozilla's supported Windows bootstrap flow from the MozillaBuild shell.
BOOTSTRAP_DIR="/c/mozilla-source"
BOOTSTRAP_URL="https://raw.githubusercontent.com/mozilla-firefox/firefox/main/python/mozboot/bin/bootstrap.py"

mkdir -p "$BOOTSTRAP_DIR"
cd "$BOOTSTRAP_DIR"

if ! command -v python3 >/dev/null 2>&1; then
  echo "python3 was not found. Open the MozillaBuild shell and try again." >&2
  exit 2
fi

if command -v wget >/dev/null 2>&1; then
  wget -q "$BOOTSTRAP_URL" -O bootstrap.py
elif command -v curl >/dev/null 2>&1; then
  curl -fsSL "$BOOTSTRAP_URL" -o bootstrap.py
else
  echo "Neither wget nor curl is available in this shell." >&2
  exit 2
fi

echo "Starting Mozilla's official interactive bootstrap."
echo "When asked for a source directory, use: C:/mozilla-source/firefox"
python3 bootstrap.py
