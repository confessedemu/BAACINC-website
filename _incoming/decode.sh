#!/bin/sh
# Decodes each _incoming/<name>.b64 into assets/work/<name>, then removes _incoming/.
set -e
cd "$(git rev-parse --show-toplevel)"
for f in _incoming/*.b64; do
  n=$(basename "$f" .b64)
  base64 -d "$f" > "assets/work/$n"
done
git rm -r -q _incoming
