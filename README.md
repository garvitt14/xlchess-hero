# XLChess Hero Section

This is my submission for the Stage 2 assessment — a rebuild of the hero
section from xlchess.com.

**Live demo:** https://xlchess-hero-seven.vercel.app
**Repo:** https://github.com/garvitt14/xlchess-hero

## What I did

I went with the "improve" option instead of a pixel-for-pixel clone. I kept
the layout and branding basically the same (logo, headline, the purple/navy
color scheme, the CTA button, chessboard on the right) but I wanted the
chessboard to actually be doing something real instead of just looking like
an animation.

So instead of hardcoding piece positions and moving them around, I used
`chess.js` to actually play through a real game move by move — the
Evergreen Game (Anderssen vs Dufresne, 1852), which is one of the more
famous games in chess history. Every move gets validated as it plays, the
last move gets highlighted, and it flags check/checkmate properly. When it
reaches mate it pauses for a bit then resets and loops.

## Stack

- React + Vite
- Tailwind v4
- chess.js for the actual game logic

Didn't see a need for anything heavier than this for a single hero section.

## How it's organized

```
src/
  components/
    Hero/           -> headline, copy, CTA, layout
    ChessDemo/       -> board, squares, pieces, the info panel under the board
  hooks/
    useAutoplayGame.js  -> steps through the move list on a timer
  data/
    evergreenGame.js    -> just the move list + game name, kept separate from logic
```

I split it this way mainly so the board rendering doesn't know anything
about game logic, and the game logic doesn't know anything about rendering.
If I wanted to swap in a different game or make the board interactive later,
I'd only be touching one or two files.

## A few notes / things I assumed

- I couldn't extract the exact background watermark graphic from the
  original site, so I approximated it instead of trying to match pixel by
  pixel.
- The "Play" button doesn't go anywhere real (`#play`) since there's no
  actual destination for it in this task.
- I eyeballed the exact hex colors from screenshots rather than having
  access to a real design file, so they might be slightly off from the
  actual brand colors.

## Trade-offs

The board isn't interactive (you can't move pieces yourself) — it's a
scripted replay, same as the original site's demo seemed to be. I chose to
put my time into making the replay logic actually correct rather than
building out interactivity that wasn't really the point of this task.

Also didn't write tests for this, just given the time box on the
assessment.

## If I had more time

- Would add tests around the autoplay hook (move sequencing, checkmate
  detection, the reset/loop behavior)
- Would let people pause/step through moves manually instead of just
  watching it autoplay
- Self-host the font instead of pulling from Google Fonts
- Tighten up the board sizing on very small phone screens

## Running it locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`. No env vars or backend needed,
it's just a static frontend.
