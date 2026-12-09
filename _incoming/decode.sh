#!/usr/bin/env bash
# Decode the round 7 images (garden suite case study: cleaned site plan, floor plan and elevations; WebP and JPG at 640 and 1200).
# Also removes the old uncropped garden suite drawings and the two plan sheets that carried a former firm name.
# Run from anywhere inside the repo. Verifies every file against SHA256SUMS, then removes _incoming/.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
tmp="$(mktemp -d)"
cat _incoming/r7-binaries.tar.gz.b64.part* | base64 -d > "$tmp/r7-binaries.tar.gz"
want="$(grep ' r7-binaries.tar.gz$' _incoming/SHA256SUMS | cut -d' ' -f1)"
echo "$want  $tmp/r7-binaries.tar.gz" | sha256sum -c -
tar -xzf "$tmp/r7-binaries.tar.gz"
grep -v ' r7-binaries.tar.gz$' _incoming/SHA256SUMS | sha256sum -c -
for f in garden-suite-site-plan.jpg garden-suite-site-plan-800.webp garden-suite-elevations.jpg garden-suite-elevations-800.webp garden-suite-accessible-plan.jpg garden-suite-accessible-plan-800.webp lot-split-plan-sheet.jpg basement-suite-plan-sheet.jpg; do
  git rm -q -f --ignore-unmatch "assets/work/$f"
done
git rm -r -q -f --ignore-unmatch _incoming
rm -rf _incoming
git add assets/work
echo "Decoded and verified. Commit with: git commit -m 'Preview v8: decode round 7 images'"
