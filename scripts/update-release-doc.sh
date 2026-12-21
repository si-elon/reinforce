#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "Usage: $0 VERSION RELEASE_NOTES_FILE" >&2
  exit 2
fi

version="$1"
notes_file="$2"
if [[ ! "$version" =~ ^[0-9]+(\.[0-9]+){2,3}$ ]]; then
  echo "Invalid release version: $version" >&2
  exit 2
fi
if [[ ! -s "$notes_file" ]]; then
  echo "Release notes file is missing or empty: $notes_file" >&2
  exit 2
fi

target="docs/redesign/RELEASE.md"
mkdir -p "$(dirname "$target")"
tmp="$(mktemp "${target}.XXXXXX")"
trap 'rm -f -- "$tmp"' EXIT
{
  printf '# Rainforce %s - Release notes\n\n' "$version"
  cat -- "$notes_file"
  printf '\n'
} > "$tmp"
mv -- "$tmp" "$target"
trap - EXIT

while IFS= read -r -d '' old_release_doc; do
  git rm -q -- "$old_release_doc"
done < <(git ls-files -z -- 'docs/redesign/RELEASE-*.md')
