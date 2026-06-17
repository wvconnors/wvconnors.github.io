# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for Will, a software engineer based in New York. Deployed as a GitHub Pages site at **wvconnors.com** (via the `CNAME` file). No build step — all files are served directly as static assets.

## Local Development

No package manager or build tool is required. Preview the site with any static file server:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

Or open `index.html` directly in a browser. There are no tests or linters configured.

## Architecture

This is a **single-page site** — all content lives in `index.html` with one CSS file and one JS file.

**`index.html`** — Full page structure with these named anchor sections (in order):
- `#home` — Hero with typewriter headline and CTA
- `#about` — Bio paragraph
- `#skills` — Four-column skills grid (Languages, Frameworks, Databases, Tools)
- `#projects` — Three project cards (currently placeholder content)
- `#resume` — Download link for `assets/resume.pdf`
- `#contact` — Email, GitHub, LinkedIn links (currently placeholder hrefs)
- Footer with auto-populated year

**`css/style.css`** — All styles in one file. CSS custom properties define the palette at `:root`:
- `--primary-color: #6f4ed6` (purple — used for headings, navbar logo, footer bg)
- `--secondary-color: #805ad5` (darker purple — hover states, bullet points)
- `--accent-color: #00c8ff` (cyan — name highlight in hero)
- Single responsive breakpoint at `768px`

**`js/script.js`** — Three behaviors, all inside a single `DOMContentLoaded` listener:
1. Typewriter effect cycling through four phrases on `.typed-text`
2. Auto-fills `#year` span with `new Date().getFullYear()`
3. Smooth scroll for `.nav-links a` clicks, with a 60px offset for the fixed navbar

**`assets/`** — `hero.png` (hero illustration) and `resume.pdf` (downloadable resume).

## Key Conventions

- External dependencies loaded via CDN only: Google Fonts (Poppins) and Font Awesome 6.4.2
- No JavaScript framework — vanilla JS only
- Navbar is `position: fixed`, so smooth-scroll offset (`offsetTop - 60`) must stay in sync with actual navbar height if padding changes
- Adding a new section requires: an `<section id="…">` in `index.html`, a matching `<li><a href="#…">` in `.nav-links`, and corresponding CSS following the alternating background pattern (`--background-color` / `--light-color`)
- Project cards live in `.projects-grid` — duplicate an existing `.project-card` block to add more; the grid is `auto-fit minmax(280px, 1fr)` so it reflows automatically

## Deployment

Pushing to the `master` branch triggers automatic GitHub Pages deployment. The `CNAME` file must remain at the repo root to keep the custom domain `wvconnors.com` active.
