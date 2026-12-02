# Staged binary assets (round 3, preview branch only)

Eleven images, staged as base64 because the push tool is text-only:
- `assets/community/` (new): garden-sign and garden-planting-day, each as 640 and 1200 wide, WebP and JPG (8 files)
- `assets/work/garden-suite-accessible-plan.jpg` (new, garden suite floor plan with numbered accessible features)
- `assets/work/basement-suite-floor-plan-key.jpg` (new, basement suite floor plan and key, used on the card)
- `assets/work/basement-suite-plan-sheet.jpg` (replaces the current file: the bath photo is gone, the bedroom photo is wider)

From the repo root, on `cursor/v4-rebrand-preview`:

```
cat _incoming/v4-r3/v4-r3-assets.b64.part* | base64 -d | tar xz
sha256sum -c _incoming/v4-r3/SHA256SUMS
git rm -r _incoming/v4-r3
# files the new index.html no longer uses
git rm assets/work/basement-suite-bathroom.jpg assets/work/garden-suite-floor-plan.jpg assets/photos/michael-brown-about-256.jpg assets/photos/michael-brown-about-256.webp assets/photos/michael-brown-about-512.jpg assets/photos/michael-brown-about-512.webp assets/photos/michael-brown-about-678.jpg assets/photos/michael-brown-about-678.webp
git add assets && git commit -m "v4 preview: decode round 3 images, remove unused ones"
```
