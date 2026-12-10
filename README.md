# Abhishek Yadav GR — Portfolio

Personal portfolio of **Abhishek Yadav GR** (Software · Data · Systems),
built from his resume. Dependency-free static site — plain HTML, CSS and JavaScript, no build step.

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

## Deploy (pick one)

- **GitHub Pages** — push this folder to a repo, then *Settings → Pages → Deploy from branch*.
  `index.html` and `networking-resume.pdf` are served as-is.
- **Vercel / Netlify** — import the repo (or drag this folder in). Framework preset: *Other*,
  no build command, publish directory: `.` (root).

## Contents

| File | Purpose |
|---|---|
| `index.html` | All content: hero, about, skills (tabbed), experience, filterable projects, education/research, contact |
| `styles.css` | Dark/light themes, responsive layout, capability and project cards |
| `script.js` | Theme toggle (persisted), mobile nav, scroll reveal, skill tabs, project filters, copy-email |
| `networking-resume.pdf` | One-page resume used by the “Download resume” buttons |

## Customise

- **Content** — edit the text/sections directly in `index.html`; project cards use
  `data-category="data ai tools"` to appear under the filter buttons.
- **Colours** — CSS variables at the top of `styles.css` (`:root` = dark, `[data-theme="light"]` = light).
- **Resume** — replace `networking-resume.pdf` with a newer copy; no code change needed.

## Notes

- Works fully offline (system fonts only, no CDNs, no frameworks).
- Theme respects `prefers-color-scheme` on first visit, then remembers the choice.
- Accessible: skip link, focus-visible outlines, ARIA on tabs/navigation, `prefers-reduced-motion` support.
