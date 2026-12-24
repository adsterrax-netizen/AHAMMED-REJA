# Open Reel Studio

A free, local-first short-video planner for independent creators. Turn a brief into a timed shot list, edit each shot, and export matching video and storyboard prompts and Facebook-style upload text.

## Quick start
1. Download and extract the project, or clone your repository.
2. Open `index.html` in a modern browser. Alternatively use `python -m http.server 8000` in this directory and open http://localhost:8000.
3. Click **Load example** or enter your own idea. Choose a duration (6–60s), aspect ratio, and 2–12 scenes.
4. Edit actions, camera and dialogue. Durations must sum to the target before generating.
5. Generate the pack, review each draft, copy or export. Save/import a JSON project to work on another machine.

## Features
- Editable chronological timeline, integer allocation, validation, and consistent prompt and storyboard timings.
- Genre starters for drama, DIY, action and general storytelling.
- Consistent characters, setting, audio, style and negative constraints.
- Four-section upload pack and customizable keywords; not a live trend or SEO scoring service.
- Local browser persistence; portable JSON; invalidates export approval on edits and reloads.
- An AI handoff brief for optional refinement in a separate assistant.
- No accounts, external network requests, API keys, paid credits, analytics, video generation, or social posting.

## Architecture
`src/engine.js` is the pure planning and validation engine, usable from browsers or Node. `src/app.js` handles local state and the UI. `src/style.css` is responsive styling. The app uses no dependencies.

## Tests
Use Node.js 18 or newer: `npm test`. CI runs the same suite on pull requests. Tests cover every permitted duration/scene count combination, boundaries, timing, prompt continuity, invalid input, JSON round trips and UI state transitions using a lightweight DOM harness. The latter does not replace a real browser or visual test.

## Roadmap
- Accessible keyboard reordering and optional subtitle timing import.
- More genre templates, richer export formats, translations.
- Optional provider integrations only with secure authorization and explicit cost controls.
- Never claim AI rendering or posting without a real integration. No guaranteed social reach.

## Contribute
See CONTRIBUTING.md. Report reproducible issues with project duration, format, expected behavior, actual behavior, and non-sensitive sample input. Avoid uploading private drafts or credentials. Feedback and code contributions are welcome.

## Publishing
Create a public GitHub repository only after reviewing all files and license. Upload this folder's files (including .github/workflows/test.yml). Add a description, topics such as `reels`, `storyboard`, `video-planning`, `javascript`, and optional GitHub Pages deployment. Never fabricate usage, stars or maintainer activity. Build genuine usefulness and maintain the project before applying for any open-source support program.

MIT license; see LICENSE.
