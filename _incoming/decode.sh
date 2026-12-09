#!/usr/bin/env bash
# Decode the v7 binaries (favicons, apple-touch icon, Open Graph image, WebP carousel images).
# Run from anywhere inside the repo. Verifies every file against SHA256SUMS, then removes _incoming/.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
tmp="$(mktemp -d)"
cat _incoming/v7-binaries.tar.gz.b64.part* | base64 -d > "$tmp/v7-binaries.tar.gz"
want="$(grep ' v7-binaries.tar.gz$' _incoming/SHA256SUMS | cut -d' ' -f1)"
echo "$want  $tmp/v7-binaries.tar.gz" | sha256sum -c -
tar -xzf "$tmp/v7-binaries.tar.gz"
grep -v ' v7-binaries.tar.gz$' _incoming/SHA256SUMS | sha256sum -c -
git rm -r -q -f _incoming
git add favicon.ico apple-touch-icon.png assets/apple-touch-icon.png assets/favicon-32.png assets/favicon-48.png assets/favicon-96.png assets/favicon-192.png assets/favicon-512.png assets/og.jpg assets/og-baacinc-1200x627.jpg assets/work/*-800.webp
echo "Decoded and verified. Commit with: git commit -m 'Preview v7: decode favicons, og image and WebP carousel images'"
