#!/usr/bin/env bash
# Round 10: rebuild the staged image into assets/work/, verify, and remove _incoming/.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
cat _incoming/r10-binaries.tar.gz.b64.part* | base64 -d > /tmp/r10-binaries.tar.gz
want=$(awk '$2=="r10-binaries.tar.gz"{print $1}' _incoming/SHA256SUMS)
have=$(sha256sum /tmp/r10-binaries.tar.gz | awk '{print $1}')
[ "$want" = "$have" ] || { echo "archive hash mismatch" >&2; exit 1; }
mkdir -p assets/work
tar -xzf /tmp/r10-binaries.tar.gz -C assets/work
awk '$2 ~ /^assets\/work\//{print $1"  "$2}' _incoming/SHA256SUMS | sha256sum -c -
git rm -r -q -f --ignore-unmatch _incoming
rm -rf _incoming
git add assets/work
echo "decoded 1 image"
