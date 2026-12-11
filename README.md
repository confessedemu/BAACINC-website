# BAACINC website

Static website for BAACINC, Michael Brown's planning practice in Calgary and Edmonton.

The page is one file of HTML, a stylesheet, and a small script. There is no server, no database, and no third-party form service. The project brief opens the visitor's own email app. A draft of that brief stays in the visitor's browser until they clear it.

Photographs and the words on the page are © BAACINC, all rights reserved. The code is MIT. See `LICENSE`.

## Preview on your computer

From this folder:

```bash
npm install
npm run preview
```

Then open <http://127.0.0.1:8080/>.

`npm install` is only for the HTML check. The site itself does not need it. If you do not want Node, this is enough:

```bash
python3 -m http.server 8080
```

Open the site through that address. Opening the HTML file directly (`file://`) will not load the stylesheet, because the links start at the site root.

What to try:

- **Send a project brief** and **Book a call**.
- Submit an empty brief and confirm the form names the missing fields. Fill it and choose **Send the brief**. Your email app should open a message to michael.brown@baacinc.com. If it does not, use **Copy brief**.
- Reload the page before sending. The draft should still be there. **Clear draft** removes it.
- Narrow the window, or use a phone. The menu becomes a button beside the BAACINC wordmark, **Send a project brief** and **Book a call** stay available. The number is not printed on the page.

Check the markup with:

```bash
npm run validate
```

## What is in this repository

| Path | Purpose |
| --- | --- |
| `index.html` | The site |
| `404.html` | Missing-page message |
| `css/styles.css`, `js/site.js` | Layout and behaviour |
| `assets/` | Portrait, engagement image, Site Lines wordmark, share card |
| `projects/` | Unlisted project pages, reached by a direct link or QR code |
| `robots.txt`, `sitemap.xml` | Search engines |
| `CNAME` | Records the intended domain, `www.baacinc.com` |
| `.github/workflows/` | Checks, and a Pages deploy that is not turned on |
| `docs/HOSTING-AND-DOMAIN.md` | How to publish, when you are ready |
| `docs/MAINTENANCE.md` | What to look at through the year |
| `SECURITY.md` | How the site is locked down, and how to report a problem |

## Unlisted project pages

A page under `projects/<slug>/` is for a direct link or a QR code. It is not in the navigation, the home page, the footer, or `sitemap.xml`. Each page carries `<meta name="robots" content="noindex, nofollow">`. `robots.txt` does not disallow `/projects/`, because a blocked crawler never sees that tag.

To add one, copy `projects/cmcl-rink/` to `projects/<slug>/` and copy `assets/projects/cmcl-rink/` to `assets/projects/<slug>/`. Swap the title, the summary, the images, and the survey link. Keep the robots tag, and do not link the new page from the rest of the site.

## Deploy

Nothing in this repository turns the site on.

GitHub Pages is not enabled. DNS is not changed. The live site at <https://www.baacinc.com/> stays on Wix until you follow `docs/HOSTING-AND-DOMAIN.md`.

Do that only after you have read the page and are happy with it. The steps are written for a person who does not spend the day in GitHub. The short version is: merge this work, turn on GitHub Pages with the Actions workflow, set the custom domain to `www.baacinc.com`, then change only the website DNS records at Wix. Leave the email records alone.
