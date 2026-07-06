# XLChess — Hero Section

A recreation-and-improvement of the [xlchess.com](https://xlchess.com) homepage
hero section, built for the Full-Stack Web Developer technical assessment.

**Live demo:** _add your Vercel URL here after deploying_
**Repository:** _add your GitHub URL here_

## Approach

I chose **Option 2 — Improve**. The layout, copy, and palette closely follow
the original hero (logo, headline, subheading, description, CTA, and the
animated chessboard demo on the right), but the chessboard itself is upgraded
from a static-looking mock into an actually-correct chess engine replay:

- The demo autoplays a real, verified historical game — **the Evergreen Game**
  (Anderssen vs. Dufresne, Berlin 1852) — using [`chess.js`](https://github.com/jhlywe/chess.js)
  to validate every move as it's played, rather than just animating hardcoded
  piece positions.
- The board highlights the from/to squares of the last move and flags the
  king when in check, then loops back to the start after checkmate.

## Tech stack

- **React 19 + Vite** — component-driven UI, fast dev/build.
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — utility styling, with a small
  `@theme` token layer in `src/index.css` for the brand's colors, fonts, and
  focus/reduced-motion behavior, so those choices live in one place instead of
  being repeated across components.
- **chess.js** — legal move validation and board-state representation for the
  live demo, instead of hand-rolled/fake animation logic.

## Project structure

```
src/
  components/
    Hero/
      Hero.jsx        # Section layout: copy, CTA, composes ChessDemo
      Logo.jsx        # Brand mark
    ChessDemo/
      ChessDemo.jsx   # Wires the autoplay hook to board + panel
      ChessBoard.jsx  # 8x8 grid, purely presentational
      Square.jsx      # Single square (shade, highlight, coordinates)
      Piece.jsx       # Single piece glyph, color/type aware
      GamePanel.jsx   # Label, moves-left counter, autoplay status
  hooks/
    useAutoplayGame.js # Steps chess.js through a move list on a timer
  data/
    evergreenGame.js   # SAN move list + game metadata (data, not logic)
```

Board/game logic (`useAutoplayGame`) is separated from rendering
(`ChessBoard`/`Square`/`Piece`), and the game data itself lives in its own
file — so swapping in a different historical game, or wiring the board up to
a live backend later, only touches one file each.

## Design decisions

- **Faithful palette, not a reinvention.** Since this is an existing brand
  with an established visual identity (deep navy/indigo, a specific violet
  accent, a knight wordmark), the improvement budget was spent on interaction
  quality rather than redesigning the brand.
- **Unicode glyphs for pieces** instead of image sprites: crisp at any size,
  zero extra asset requests, and trivially recolorable — a reasonable
  trade-off given the piece set never needs custom art direction here.
- **`prefers-reduced-motion` respected globally** (see `src/index.css`), and
  all interactive elements have a visible focus ring.

## Assumptions

- The original site's hero background pattern (faint watermark shapes) is
  approximated rather than pixel-matched, since the exact asset wasn't
  extractable from a screenshot.
- The "Play" CTA links to `#play` as a placeholder, since there's no real
  destination route in scope for this task.
- Exact brand hex values were estimated from screenshots rather than a design
  file; documented as CSS variables in `src/index.css` so they're a one-line
  fix if the real brand tokens differ.

## Trade-offs

- The board replays a fixed, scripted game rather than being fully
  interactive (drag-to-move). Real move validation via `chess.js` was
  prioritized over interactivity, since the original hero's board is also a
  passive showcase, not a play area.
- No test suite included, given the scope and time-box of the assessment;
  see "What I'd improve" below.

## What I'd improve with more time

- Unit tests for `useAutoplayGame` (verifying move sequencing, check/mate
  detection, and loop/reset behavior) and a visual regression test for the
  board.
- Let the visitor pause/step through the game manually (the `chess.js`
  instance already supports `undo()`, so this is mostly a UI addition).
- Preload/self-host the display font instead of a Google Fonts request, to
  remove a render-blocking network dependency.
- Add a second, faster "reduced" board rendering for very small screens
  (< 340px) where the current scaling gets tight.

## Setup & installation

```bash
git clone <your-repo-url>
cd xlchess-hero
npm install
npm run dev       # starts a local dev server (Vite)
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

No environment variables or backend services are required — this is a
static front-end deliverable.
