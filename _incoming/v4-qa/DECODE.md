# Staged binary assets (QA round, preview branch only)

Three images, staged as base64 because the push tool is text-only:
`assets/og.jpg` (new 1200x630 share image, replaces the old one),
`assets/work/lot-split-plan-sheet.jpg` and `assets/work/basement-suite-plan-sheet.jpg`
(clean-wordmark plan sheets, replacing the current files).

From the repo root, on `cursor/v4-rebrand-preview`:

```
base64 -d _incoming/v4-qa/v4-qa-assets.b64 | tar xz
sha256sum -c _incoming/v4-qa/SHA256SUMS
git rm -r _incoming/v4-qa
git add assets && git commit -m "v4 preview: decode QA images"
```
