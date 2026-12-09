#!/usr/bin/env bash
# Decode the round 4 images (energy retrofit case study: photos, drawings, thermal image; WebP and JPG at 640 and 1200).
# Run from anywhere inside the repo. Verifies every file against SHA256SUMS, then removes _incoming/.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
tmp="$(mktemp -d)"
cat _incoming/r4-binaries.tar.gz.b64.part* | base64 -d > "$tmp/r4-binaries.tar.gz"
want="$(grep ' r4-binaries.tar.gz$' _incoming/SHA256SUMS | cut -d' ' -f1)"
echo "$want  $tmp/r4-binaries.tar.gz" | sha256sum -c -
tar -xzf "$tmp/r4-binaries.tar.gz"
grep -v ' r4-binaries.tar.gz$' _incoming/SHA256SUMS | sha256sum -c -
git rm -r -q -f _incoming
git add assets/work/11602-*
echo "Decoded and verified. Commit with: git commit -m 'Preview v11: decode energy retrofit images'"
