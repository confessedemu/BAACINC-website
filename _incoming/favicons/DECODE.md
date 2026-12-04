Decode favicon binaries on cursor/v4-rebrand-preview only. Do not touch main.

From the repo root:
base64 -d _incoming/favicons/favicons.b64 | tar xz -C _incoming/favicons
sha256sum -c _incoming/favicons/SHA256SUMS
cp _incoming/favicons/favicon.ico favicon.ico
cp _incoming/favicons/favicon-32.png assets/favicon-32.png
cp _incoming/favicons/apple-touch-icon.png assets/apple-touch-icon.png
git rm -r _incoming/favicons
git add favicon.ico assets/favicon-32.png assets/apple-touch-icon.png
git commit -m "v4 preview: decode BAACINC tab icons"
git push origin cursor/v4-rebrand-preview
