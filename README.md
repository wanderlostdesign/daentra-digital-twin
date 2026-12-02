# Daentra Digital Twin — hackathon site

Static site for GitHub Pages. No build step.

- `index.html`: overview (the idea, the dental-camera foundation, test anything, AI agents)
- `demo.html`: demo page. Mount the product into `#app` and its controls into `#controls`
- `scenarios.js`: the "Infinite applications" explorer. All figures are illustrative
- `assets/`: hero loop (MP4, GIF fallback) rendered from `../or-digital-twin`

Publish: push to GitHub, then Settings → Pages → Deploy from branch → `main` / root.
Preview locally: `python3 -m http.server 4190` and open http://localhost:4190
