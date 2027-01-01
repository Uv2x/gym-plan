#!/usr/bin/env bash
# build.sh <folder> [number]: copies www/ there and writes the version number into it.
set -euo pipefail
cd "$(dirname "$0")"; n="${2:-$(git log -1 --format=%ct)}"
mkdir -p "$1"; cp -r www/. "$1/"; sed -i "s/__BUILD__/$n/" "$1/app.js"; echo "$n"
