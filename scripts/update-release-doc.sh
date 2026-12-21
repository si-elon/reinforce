#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "Usage: $0 VERSION" >&2
  exit 2
fi

version="$1"
if [[ ! "$version" =~ ^[0-9]+(\.[0-9]+){2,3}$ ]]; then
  echo "Invalid release version: $version" >&2
  exit 2
fi

target="docs/redesign/RELEASE.md"
if [[ ! -s "$target" ]]; then
  echo "Current release note is missing: $target" >&2
  exit 2
fi
if [[ "$(head -n 1 "$target")" != "# Rainforce $version - Release notes" ]]; then
  echo "$target must be updated for Rainforce $version before publishing" >&2
  exit 2
fi

while IFS= read -r -d '' old_release_doc; do
  git rm -q -- "$old_release_doc"
done < <(git ls-files -z -- 'docs/redesign/RELEASE-*.md')
