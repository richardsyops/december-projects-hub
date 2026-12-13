# December Product Lab

Independent product showcase and launcher for the December build season.

## Local preview
From the parent folder containing all repositories, run `python3 -m http.server 8000` and open `http://localhost:8000/december-projects-hub/`. Product links resolve to sibling folders automatically on localhost.

## GitHub Pages routing
The launcher detects GitHub Pages and routes products to `https://richardsyops.github.io/<repository>/`. Edit the `LAB_CONFIG` block at the top of `js/app.js` if the owner or Pages domain changes. Set `mode` to `local` or `pages` to override detection.

## Features
- Eight cards, including the Product Lab itself.
- Working category filters, live search and keyboard shortcut (/).
- Persistent light/dark theme toggle.
- CSS-built product preview art and Lucide icons.
- Local build notes saved in browser storage.
- Responsive, keyboard-accessible layouts and reduced-motion support.

## Boundaries
Progress labels describe the current roadmap. Directory notes are browser-local; no remote database or multi-user sync is connected.