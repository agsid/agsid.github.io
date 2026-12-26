#!/bin/sh
# Downloads the pinned PocketBase binary next to this script and verifies it.
set -eu
VERSION=0.40.6
here=$(cd "$(dirname "$0")" && pwd)
case "$(uname -m)" in
  x86_64) arch=amd64 ;;
  aarch64 | arm64) arch=arm64 ;;
  *) echo "Unsupported architecture: $(uname -m)" >&2; exit 1 ;;
esac
zip="pocketbase_${VERSION}_linux_${arch}.zip"
base="https://github.com/pocketbase/pocketbase/releases/download/v${VERSION}"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
curl -fsSL -o "$tmp/$zip" "$base/$zip"
curl -fsSL -o "$tmp/checksums.txt" "$base/checksums.txt"
(cd "$tmp" && grep " $zip\$" checksums.txt | sha256sum -c -)
unzip -oq "$tmp/$zip" pocketbase -d "$here"
