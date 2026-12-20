# Gunjan Singh Pawar — Full-Stack Developer, Cybersecurity & SOC Analyst Portfolio

Static HTML5, CSS3, and modular vanilla JavaScript portfolio showcasing Full-Stack Software Engineering, Backend & Multi-Tenant SaaS Architecture, Application Security, and Cybersecurity / SOC Analyst Track work.

Live URL: https://gunjansinghpawar.vercel.com/  
GitHub: https://github.com/gunjansinghpawar

## Architecture

- **Zero Build Step**: Pure HTML/CSS/JS deployed statically on Vercel with `vercel.json` security headers.
- **Stylesheets**: `css/style.css`, `css/mobile.css`, and `css/cyber.css` (supporting dark/light themes, frosted-glass dropdowns, WCAG focus indicators, reduced-motion overrides, and print-friendly styling).
- **Data Layer (`data/`)**:
  - `data/projects.js`: 17 engineering case studies (CommerceX, Trusted HR, Brainstax, Medico AI, Eventlo, Hommies, DJ Tours, ANC Events, Clippet AI, ApnaWebX, Tri Academy, Bill System, Drona HQ, and Learning Archive).
  - `data/security-projects.js`: Verified AppSec implementations separated cleanly from `In Progress` and `Planned Project` entries.
  - `data/labs.js`: 10 controlled educational SOC & AppSec investigation labs.
  - `data/tools.js`: 7-category cybersecurity toolkit with factual proficiency tags.
  - `data/skills.js`: 13-category searchable competency matrix linked to project/lab evidence.
  - `data/soc-simulation.js`: Educational client-side SOC triage simulation dataset using RFC 5737 / RFC 1918 indicators.
  - `data/articles.js`: Engineering & security articles plus the 30 Days of OSINT curriculum.
- **Scripts (`js/`)**: `main.js`, `mobile-nav.js`, `animations.js`, `github.js` (cached public API with fallback), and `command-palette.js` (`Ctrl+K` global search).

## Local Preview

```bash
python -m http.server 8080
```
Open `http://localhost:8080`.
