#!/bin/bash
# Release main to production. Vercel deploys only pushes to the `production` branch (see vercel.json).
# Usage: npm run release            build, list what will go live, ask, then push
#        npm run release -- --check the same without pushing
set -euo pipefail
cd "$(dirname "$0")/.."

fail() { echo "Not released: $1" >&2; exit 1; }

[ "$(git branch --show-current)" = main ] || fail "switch to main first."
[ -z "$(git status --porcelain --untracked-files=no)" ] || fail "commit your changes first."
# Name both branches: a clone that tracks only main would never see origin/production.
git fetch --quiet origin +refs/heads/main:refs/remotes/origin/main || fail "could not fetch main."
git fetch --quiet origin +refs/heads/production:refs/remotes/origin/production || fail "origin has no production branch yet. See Releases in PRODUCTION.md."
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || fail "main and origin/main differ. Pull or push first."
git merge-base --is-ancestor origin/production HEAD || fail "production has commits that main does not. Merge them into main first."
[ "$(git rev-parse origin/production)" != "$(git rev-parse HEAD)" ] || fail "production already has everything on main."

npm run build

echo
echo "This will go live as one production deployment:"
git --no-pager log --oneline origin/production..HEAD
git --no-pager diff --shortstat origin/production HEAD
[ "${1:-}" != --check ] || { echo "Check only. Nothing was pushed."; exit 0; }
read -r -p "Type release to deploy: " answer || fail "no confirmation."
[ "$answer" = release ] || fail "cancelled."
git push origin HEAD:refs/heads/production
