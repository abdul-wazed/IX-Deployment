#!/usr/bin/env bash
# Creates the GitHub issues from the .md files in this folder, in order (#1 ... #10).
# Requirements: GitHub CLI (https://cli.github.com) and `gh auth login` done.
# Run from the repository root:  bash issues/create-issues.sh
set -euo pipefail
cd "$(dirname "$0")"
for label in "bug" "wontfix" "priority: must" "priority: should/could/won't"; do
  gh label create "$label" --force >/dev/null 2>&1 || true
done
for f in [0-9][0-9]-*.md; do
  title=$(sed -n 's/^Title: //p' "$f")
  labels=$(sed -n 's/^Labels: //p' "$f")
  body=$(sed '1,2d' "$f")
  args=()
  IFS=',' read -ra L <<< "$labels"
  for l in "${L[@]}"; do args+=(--label "$(echo "$l" | xargs)"); done
  echo "Creating: $title"
  gh issue create --title "$title" --body "$body" "${args[@]}"
done
