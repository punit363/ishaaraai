# Landing Board Implementation Plan

**Goal:** Match the approved reference composition while retaining the peach theme.
**Architecture:** A dedicated LandingHero component owns the header and square-tile board; CSS controls its responsive composition. Remove viewport-fitting JavaScript and filler tiles.
**Tech stack:** Existing Next.js, React, CSS, lucide-react; no dependencies.

Approved constraints: square tiles, minimal seams, one board shadow, width-driven sizing, natural scrolling, header above board, no voice bar. Keep existing colors, greeting and language interactions, and all lower-page sections.

- [x] Capture existing studio portraits for the small avatar tiles.
- [x] Build desktop six-column/four-row board and three-column mobile layout.
- [x] Replace old hero and remove the unused viewport grid helper/component/tests.
- [x] Verify navigation, language flip, readable responsive layouts, square geometry, and absence of per-tile shadows in the browser. Run existing tests, type checking, lint and production build.
