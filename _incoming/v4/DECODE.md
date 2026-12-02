# Staged binary assets (preview branch only)

The 26 images for this preview were staged as base64 because the push tool is text-only.
Decode them into place, then delete this `_incoming/v4/` folder in the same commit:

```
cat _incoming/v4/v4-assets.b64.part* | base64 -d | tar xz
sha256sum -c _incoming/v4/SHA256SUMS
git rm -r _incoming/v4
```
