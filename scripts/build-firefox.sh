#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd -- "$SCRIPT_DIR/.." && pwd)"
GECKO_DIR="${NEXTBROWSER_GECKO_DIR:-/c/mozilla-source/firefox}"
MOZCONFIG_SOURCE="$REPO_ROOT/bootstrap/mozconfig"

echo "NextBrowser — Firefox/Gecko build"
echo "Source: $GECKO_DIR"

if [[ ! -f "$GECKO_DIR/mach" ]]; then
  echo "Firefox source not found at: $GECKO_DIR" >&2
  echo "Run ./scripts/bootstrap-firefox.sh from the MozillaBuild shell first." >&2
  exit 2
fi

if [[ ! -d "$GECKO_DIR/.git" && ! -d "$GECKO_DIR/.hg" ]]; then
  echo "The source directory is not a Git or Mercurial checkout." >&2
  exit 2
fi

if [[ ! -f "$MOZCONFIG_SOURCE" ]]; then
  echo "Missing project mozconfig: $MOZCONFIG_SOURCE" >&2
  exit 2
fi

cp "$MOZCONFIG_SOURCE" "$GECKO_DIR/mozconfig"
cd "$GECKO_DIR"

echo "Building Firefox with the NextBrowser configuration..."
./mach build

echo
echo "Build completed successfully."
echo "To launch it, run: cd '$GECKO_DIR' && ./mach run"
