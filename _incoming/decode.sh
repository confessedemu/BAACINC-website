#!/bin/sh
# Decodes each _incoming/<name>.b64 into assets/community/<name>, then removes _incoming/.
set -e
cd "$(git rev-parse --show-toplevel)"
for f in _incoming/*.b64; do
  n=$(basename "$f" .b64)
  base64 -d "$f" > "assets/community/$n"
done
git rm -r -q _incoming
