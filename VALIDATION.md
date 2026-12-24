# Validation
- Node.js v24.24.0: 21 automated tests passed (17 pure engine and 4 DOM-event harness tests).
- Duration/count test exhaustively checks all valid supported combinations (6–60 seconds, 2–12 scenes).
- UI state tests cover example loading, output generation, review gate, edits, persist/reload, timeline errors, changed brief, and JSON import.
- JavaScript syntax checks passed.
- Full browser/visual checks could not be completed in the build environment: Chromium binary unavailable and independent browser could not reach the local preview server. The downloadable HTML is supplied for hands-on verification.
