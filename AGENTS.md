# Project agent memory

This file is the project's committed home for project-intrinsic agent knowledge: build, test, release, architecture, and sharp-edge notes that should travel with the code.

- MVP app setup, run, test, smoke, and validation commands are documented in `README.md`.
- The React app is web-first and frontend-only for now. Lesson data lives in `src/data/lesson.js`; score and tally rules live in `src/game/scoring.js`.
- Design-system tokens, components, and selected app icons were copied from the Agora design system zip into `src/design-system/` and `public/assets/app-icons/`. That copy now carries local fixes (token rename, added Badge tones, responsive TeamRow, self-hosted webfonts in `src/design-system/tokens/fonts.css`, full ARIA tab pattern in `Tabs.jsx`), so re-copying a file from the zip reverts them; diff against the current file instead.

## Maintaining this file

Keep this file for knowledge useful to almost every future agent session in this project.
Do not repeat what the codebase already shows; point to the authoritative file or command instead.
Prefer rewriting or pruning existing entries over appending new ones.
When updating this file, preserve this bar for all agents and keep entries concise.
