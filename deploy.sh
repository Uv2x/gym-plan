#!/usr/bin/env bash
# Publishes the last commit to the live site (gh-pages branch). Phones with the app update themselves from there.
set -euo pipefail
cd "$(dirname "$0")"; [ -z "$(git status --porcelain www)" ] || { echo "Commit your changes in www/ first."; exit 1; }
out=$(mktemp -d); n=$(bash build.sh "$out"); url=$(git remote get-url origin)
(cd "$out" && zip -qr "/tmp/app-$n.zip" . -x '.nojekyll' && mv "/tmp/app-$n.zip" . && echo "{\"build\":$n}" > version.json)
GIT_INDEX_FILE=$(mktemp -u) ; export GIT_INDEX_FILE
git --work-tree="$out" add -A -f
commit=$(git commit-tree "$(git write-tree)" -m "Site $n"); unset GIT_INDEX_FILE
git push -q --force "$url" "$commit:refs/heads/gh-pages"; echo "Published $n: https://uv2x.github.io/gym-plan/"
