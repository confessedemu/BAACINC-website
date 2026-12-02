# Prairie Sky (Direction A) — website implementation spec

For the coding agent restyling `confessedemu/BAACINC-website` on branch `cursor/prairie-sky-restyle` (cut from `cursor/calm-redesign-a9c7`). Michael approved palette Direction A, **Prairie Sky**, on 1 December 2026.

This spec covers **Direction A only**. Do not apply Lakeshore (B) or Sandstone & Cobalt (C). Do not merge to `main` or open a PR unless Michael asks.

Sources: `/workspace/baacinc-brand/palette-v2/BAACINC-Palette-v2.pdf` (pages 3–6 and 15), `previews/page-03.png`–`page-06.png`, and `build/palettes.py`, `build/style.css`, `build/gen.py`. Preview snapshots for the logo and website hero are in `_incoming/previews/`.

Self-hosted `woff2` fonts and their SIL OFL licences are in `_incoming/fonts/`. The site’s Content Security Policy requires all assets, including fonts, to be self-hosted.

---

## 1. Colour tokens

Use these CSS custom properties (hex from the boards and `palettes.py`). Ratio of use, from the “How much of each” bar: **neutrals about 70%, Sky Blue about 20%, Marigold a small accent, Civic Blue (and rust, if used at all) under 5%**.

| Token | Name | Hex | Role |
|---|---|---|---|
| `--pri` / `--sky-blue` | Sky Blue | `#1769B8` | Primary. Logo letters on light, headings that need colour, buttons, links. |
| `--acc` / `--marigold` | Marigold | `#F6B02B` | Accent. Highlights and tags only. **Fill colour:** always with dark (Ink) text on it. Never used as text on white or Cloud. Also the four ticks on the Site Lines mark. |
| `--tint` / `--sky-tint` | Sky Tint | `#DCEBFA` | Soft panels and chips (location pill, process-step pills). |
| `--page` / `--cloud` | Cloud | `#F5F8FB` | Page background. |
| `--line` / `--mist` | Mist | `#DCE4EC` | Lines, dividers, table rules. |
| `--ink` | Ink | `#16212C` | Body text and headlines (default text colour). |
| `--slate` | Slate | `#53606D` | Captions, navigation, secondary text. |
| `--night` / `--night-sky` | Night Sky | `#12304A` | Dark band, used rarely (footer or a thin dark strip — not a default page fill). |
| `--glow` / `--sky-glow` | Sky Glow | `#A9D2FF` | Logo letters (and short text) on the dark band only. A tint of Sky Blue, not white. |
| `--keep` / `--civic-blue` | Civic Blue (kept, tiny) | `#24425C` | Old navy, kept as a **tiny accent under 5%**: thin lines and the odd rule only. Not a large field, not the wordmark, not a button fill. |
| `--rust` | Rust (kept, tiny) | `#A04A22` | Old business-card rust. The boards also say “keep dark blue and copper small” and “the old heavy Civic Deep and rust are not used as large fields.” Direction A’s official keep swatch is Civic Blue, not rust. If a warm leftover is needed, use rust at **under 5%** (a hairline or a tiny rule). Do not use it for the website wordmark. See §3. |
| `--civic-deep` | Civic Deep (do not fill) | `#1A3248` | The old heavy navy fill. **Do not use as a large field.** Night Sky `#12304A` is the new dark band if a dark surface is needed. |
| `--white` | White | `#FFFFFF` | Card surfaces, the desktop hero’s bottom process bar, button text on Sky Blue. |

Copper `#9C5527` from the later Site Lines guide is the same “old warm accent” family as rust. Do not use both. Prefer rust only if a tiny warm rule is required; otherwise omit it.

### Contrast (WCAG AA, 4.5:1 for text)

Every pair listed on the Direction A board **passes**. Figures below are from the PDF (one decimal) and checked against `palettes.py`.

| Use | Foreground on background | Ratio | AA |
|---|---|---|---|
| Body text | `#16212C` on `#F5F8FB` (Cloud) | 15.3:1 | Pass |
| Body text | `#16212C` on `#FFFFFF` | 16.3:1 | Pass |
| Secondary text | `#53606D` on `#F5F8FB` | 6.0:1 | Pass |
| Secondary text | `#53606D` on `#FFFFFF` | 6.4:1 | Pass |
| Button text | `#FFFFFF` on `#1769B8` | 5.6:1 | Pass |
| Link / heading colour | `#1769B8` on `#F5F8FB` | 5.3:1 | Pass |
| Link / heading colour | `#1769B8` on `#FFFFFF` | 5.6:1 | Pass |
| Text on accent | `#16212C` on `#F6B02B` | 8.7:1 | Pass |
| Text on tint | `#16212C` on `#DCEBFA` | 13.4:1 | Pass |
| Primary on tint | `#1769B8` on `#DCEBFA` | 4.6:1 | Pass (tight — fine for the location and step chips) |
| White on dark band | `#FFFFFF` on `#12304A` | 13.6:1 | Pass |
| Glow on dark band (logo) | `#A9D2FF` on `#12304A` | 8.6:1 | Pass |

**Do not use:**

- Marigold (`#F6B02B`) as text on white (1.9:1) or on Cloud (1.8:1). Fail.
- Sky Glow as text on white or Cloud (fails). Glow is for Night Sky only.
- Ink (`#16212C`) as text on rust (`#A04A22`) (2.7:1). If rust appears as a tiny fill, use white text (6.0:1).

White on rust, and rust as text on white or Cloud, both pass (~6:1), but rust is not a text colour in this direction.

---

## 2. Type

Two free Google Fonts (SIL OFL), self-hosted. Do not call fonts.googleapis.com.

| Role | Face | Weight | Notes |
|---|---|---|---|
| Headings | **Plus Jakarta Sans** | **800 (ExtraBold)** | The boards use only this weight for the face. Letter-spacing on the hero headline is `-0.025em`. Line-height about `1.03` (desktop) / `1.05` (phone). |
| Body, UI, navigation | **Inter** | **400, 500, 600, 700** | Regular 400: body. Medium 500: nav links. SemiBold 600: chips, buttons, the location pill. Bold 700: the marigold “Lead service” tag. |
| Wordmark | **Raleway SemiBold (600)** | 600 | Existing Site Lines mark. Tracking **0**. Already self-hosted on the redesign branch — reuse those files; a new Raleway cut is not in `_incoming/fonts/`. |

### Sizes used on the Direction A hero mock (desktop artboard 1440×760, phone 390×844)

Desktop:

- Nav and in-header CTA: Inter 17px / 500 (links), 17px / 600 (button)
- Location chip: Inter 16px / 600
- Headline: Plus Jakarta Sans 82px / 800, line-height 1.03, tracking `-0.025em`. The phrase **“passion for places.”** is Sky Blue; the rest is Ink.
- Lead paragraph: Inter 19px / 400, line-height 1.5, Slate, about 620px wide
- Hero CTAs: Inter 18px / 600
- Bottom bar “From policy to permit.”: Plus Jakarta Sans 22px / 800, Ink
- Step pills: Inter 17px / 600, Sky Blue on Sky Tint
- Marigold tag: Inter 16px / 700, Ink on Marigold

Phone:

- Wordmark smaller (about 17px in the mock)
- Location chip: Inter 13px / 600
- Headline: Plus Jakarta Sans 42px / 800, line-height 1.05, tracking `-0.025em`, same colour split
- CTAs: Inter 16px / 600, full width, stacked

### Font files

```
_incoming/fonts/PlusJakartaSans-ExtraBold.woff2.b64
_incoming/fonts/Inter-wght-400-700.woff2.b64
_incoming/fonts/OFL-PlusJakartaSans.txt
_incoming/fonts/OFL-Inter.txt
```

Decode the `.b64` files into the site’s font folder. Suggested `@font-face`:

```css
@font-face {
  font-family: "Plus Jakarta Sans";
  src: url("…/PlusJakartaSans-ExtraBold.woff2") format("woff2");
  font-weight: 800;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Inter";
  src: url("…/Inter-wght-400-700.woff2") format("woff2-variations"),
       url("…/Inter-wght-400-700.woff2") format("woff2");
  font-weight: 400 700;
  font-style: normal;
  font-display: swap;
}
```

Latin, Latin-1, Latin Extended-A, and general punctuation (including `·`) are subsetted in. Both files come from the official OFL sources already in `palette-v2/fonts/`.

---

## 3. Wordmark (Site Lines)

Keep the **existing Site Lines mark**. The shape does not change; only the colours do.

Construction (from `style.css`): Raleway SemiBold, `letter-spacing: 0`, the letters `BAACINC` between two thin property lines (`.035em` top and bottom) with **four small ticks** (`.035em` × `.22em`) at `.2em` from each end of the lines. Padding around the letters: `.3em .55em .26em`. Never shorten the mark to “BA” or “B&A”.

### On light (white, Cloud, Sky Tint)

| Part | Colour |
|---|---|
| Letters | Sky Blue `#1769B8` (`--mwm`) |
| Property lines | `#A9BBCC` (`--mln` — a mid blue-grey, not Ink and not Mist) |
| Ticks | Marigold `#F6B02B` |

### On the dark band (Night Sky `#12304A`)

| Part | Colour |
|---|---|
| Letters | Sky Glow `#A9D2FF` (8.6:1 on Night Sky) |
| Property lines | `#5E83A6` (`--mlnd`) |
| Ticks | Marigold `#F6B02B` (unchanged) |

Use Sky Glow, not white, so the mark never reads as black-and-white like B&A Studios.

### On Marigold (only if the mark sits on a marigold chip)

Letters, lines, and ticks all go to **Ink `#16212C`**. This is shown on the logo board; it is not the default header treatment.

### Conflict with the business card, and what to do

The printed business card and earlier brand guide set the wordmark in **Raleway SemiBold, tracking 0**, often in **Rust `#A04A22`** (and, in the later Site Lines card, Civic Blue with a copper/rust tick).

The Prairie Sky PDF **keeps that typeface and tracking** and **changes the colours** for this direction: Sky Blue letters, Marigold ticks, Sky Glow on dark. It does not put rust in the website mark.

**Recommendation:** Follow the PDF on the website. Do not restyle printed cards in this pass. Tell Michael the site and the card will briefly disagree on wordmark colour (blue + marigold vs rust or civic/copper) until he decides whether to reprint the card in Prairie Sky. Typeface stays Raleway SemiBold on both, so the shape still matches.

---

## 4. Website hero — desktop and phone

Match `_incoming/previews/direction-a-website-hero.png.b64` (PDF page 5). Layout mockup only; nothing in the PDF is live. Page background is Cloud, not a photograph.

### Desktop

- **Header**, full width, mark on the left (Site Lines, light treatment). Right: text links **Work, Services, About, Contact** in Slate, then a **pill** primary button **Book a permitting consult** (white on Sky Blue, fully rounded).
- **Left column:** a Sky Tint pill, Sky Blue text: **Edmonton · Calgary · Alberta**. Then the large ExtraBold headline, Ink except **“passion for places.”** in Sky Blue (including the period). Then the lead paragraph in Slate. Then two pill CTAs side by side: solid **Book a permitting consult** (white on Sky Blue) and an outlined **Call 1.587.501.9612** (Sky Blue type and 2px Sky Blue border, Cloud/transparent fill).
- **Right column:** Michael’s **portrait** in a soft rounded rectangle (~30px radius). A **Sky Blue offset** sits behind and slightly to the right of the photo (same radius, peeking as a hard-colour frame). A small **Marigold tag** overlaps the lower-left of the portrait, Ink text: **Lead service · Development Permitting**.
- **Bottom bar** on white, Mist hairline above: ExtraBold **From policy to permit.** then four Sky Tint pills, Sky Blue text: **1 Policy and zoning**, **2 Complete application**, **3 Questions answered**, **4 Permit**.

### Phone

- Same words and the same two CTAs. No process-step bar and no marigold service tag in the phone mock.
- Header: Site Lines mark on the left, a simple **hamburger** (three Ink lines) on the right.
- Location chip, then the same headline treatment at 42px, then the two CTAs **stacked full width** (solid, then outlined, both pills).
- Portrait **below** the CTAs, rounded (~22px), edge to edge within the side padding. **No blue offset** behind the phone photo.

### Do’s

- One main blue, one small marigold tag (desktop only in the mock).
- Lots of Cloud / white. Neutrals stay in the majority.
- A clear call to action on every viewport: book a consult, or call.
- Spell the firm **BAACINC** in the header. Keep the tagline **From policy to permit.**
- Keep the look crisp and uncluttered (the board cites Stantec’s white space, not its orange).

### Don’ts

- Do not use forest green, sage, or teal. Direction A has no green.
- Do not fill large areas with Civic Deep, rust, or copper.
- Do not use marigold as text, or Sky Glow on a light field.
- Do not copy B&A Studios’ black-and-lime mark, or shorten BAACINC to “BA” or “B&A”. Those names must not appear on the public site.
- Do not mention a street office, or that there are no walk-ins.
- Do not add a third floating CTA bar.
- Do not put the portrait in both the hero and another section (Michael already rejected a double portrait). The t21u request was to use the portrait at the top; this mock does that.
- Pill radii are fully rounded (`border-radius: 999px`) in Direction A. Do not borrow Direction B’s 14px boxes or Direction C’s sharp 4px corners.

### Copy caution

The mock’s headline and paragraph are labelled “the live-site words,” and the CTAs are **Book a permitting consult** / **Call 1.587.501.9612**. The redesign preview has also used **Book a 20-minute project call**. Use the mock’s CTA only if it matches current approved copy or Michael confirms the change. Do not introduce grant or “if funded” language. Do not paste the sample letter’s “123 Example Street NW” anywhere on the site.

---

## 5. Standing rules that still apply

- **No forest green.** Prairie Sky is compatible. Do not pull sage or teal in from Direction B.
- **Keep a subtle, minimalist look.** The approved hero is brighter and bolder than the previous calm redesign, but still a lot of Cloud and one accent. Do not add more colour fields than the mock shows.
- **No mention of a street office or walk-ins.**
- **BAACINC**, never BA or B&A, on the public site. “B&A Studios” appears only in this internal deck as a firm we are *not* copying.
- Do not change MX/TXT email records.
- Do not publish or merge to `main` until Michael says to.

---

## 6. What the coding agent should do

1. Decode the fonts and previews from `_incoming/` into the working tree (do not commit the huge `.b64` files into the public site root if a decoded `fonts/` / private preview folder is cleaner — but keep licences next to the `woff2` files).
2. Swap the redesign palette and type to the tokens and faces above. Leave content structure in place except where the hero layout must change to match page 5.
3. Recolour the Site Lines wordmark as in §3. Do not replace it with a boxed monogram or a “BA” mark.
4. Keep the rest of the page fresh and conversion-focused (existing primary phone CTA pattern, unless copy is confirmed otherwise).
5. Stay on `cursor/prairie-sky-restyle`. Do not merge, and do not touch `main`.
