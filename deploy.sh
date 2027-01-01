#!/usr/bin/env bash
# Publishes www/ to the gh-pages branch, which is the live site.
set -euo pipefail
git push origin "$(git subtree split --prefix www HEAD):refs/heads/gh-pages" --force
echo "https://uv2x.github.io/gym-plan/"
