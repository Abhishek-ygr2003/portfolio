# Abhishek Yadav GR — Portfolio

Personal portfolio of **Abhishek Yadav GR** (Data & Software Engineer).
Dependency-free static site: plain HTML, CSS, and JavaScript, no build step.

Live at **https://abhishekyadav.app**

## Run it locally

Any of these work:

```powershell
# 1. Just open it
start index.html

# 2. Serve it (recommended, so downloads and relative paths behave)
# Run this from the portfolio folder
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Hosted on Vercel with the custom domain `abhishekyadav.app`.
The repository is connected to the Vercel project, so a push to `main` deploys.
Framework preset: *Other*, no build command, publish directory: `.` (root).

## Contents

| File | Purpose |
|---|---|
| `index.html` | All content: hero, about, skills (tabbed), experience, filterable projects, education/research, contact |
| `styles.css` | Dark/light themes, responsive layout, print styles |
| `script.js` | Theme toggle (persisted), mobile nav, scroll reveal, skill tabs, project filters, copy-email |
| `Abhishek_Yadav_Resume.pdf` | One-page data-engineering resume linked by the resume buttons |
| `og-image.png` | 1200×630 social preview image |
| `robots.txt`, `sitemap.xml` | Search engine metadata |

## Customise

- **Content** — edit the text/sections directly in `index.html`; project cards use
  `data-category="data ai tools"` to appear under the filter buttons.
- **Colours** — CSS variables at the top of `styles.css` (`:root` = dark, `[data-theme="light"]` = light).
- **Resume** — replace `Abhishek_Yadav_Resume.pdf` with a newer copy; no code change needed.
- **Social preview** — replace `og-image.png` (keep it 1200×630) and update the `og:image` tags.

## Notes

- Works fully offline (system fonts only, no CDNs, no frameworks).
- Theme respects `prefers-color-scheme` on first visit, then remembers the choice.
- Accessible: skip link, focus-visible outlines, ARIA on tabs/navigation, keyboard support,
  `prefers-reduced-motion` support.
- Content is revealed without JavaScript and in print/PDF output.
