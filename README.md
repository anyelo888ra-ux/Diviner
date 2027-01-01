# DIVINER

A lightweight, browser-based character guessing game.

## Status
Early development. This repository contains the initial static web foundation.

## Stack
- HTML, CSS and vanilla JavaScript ES modules
- SVG interface artwork
- JSON starter catalogue (not a remote database)
- LocalStorage for browser preferences and local submissions
- Service Worker for optional offline caching
- GitHub Pages hosting

## Run locally
JavaScript modules and JSON fetches require an HTTP server. With Python:

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## GitHub Pages
Settings → Pages → Deploy from a branch → `main` → `/(root)`.

## Planned
Five answer choices, candidate ranking, adaptive Lite mode, local custom entries, accessible themes, offline support and moderated submissions in a future server-backed version.

There is no online account system, backend, or remote database in this release.

## License
MIT — see [LICENSE](LICENSE).
