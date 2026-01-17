# Copilot Instructions for Soc Ops Bingo

## Pre-Commit Checklist

- [ ] `npm run lint` passes without errors
- [ ] `npm run build` succeeds
- [ ] `npm test` passes all tests

## Project Overview

React 19 + TypeScript + Tailwind CSS v4 social bingo game. Players tap squares to match prompts, winning with 5 in a row. Vite + GitHub Pages deployment.

## Architecture

- **State:** `useBingoGame` hook ([src/hooks/useBingoGame.ts](src/hooks/useBingoGame.ts)) — single source of truth
- **Board:** 5×5 grid with 24 shuffled questions + FREE SPACE (center, index 12, always marked)
- **Win:** `checkBingo()` scans rows/columns/diagonals; `getWinningSquareIds()` returns highlighted squares
- **Persistence:** Auto-saves/restores from localStorage

## Key Conventions

- **TypeScript:** No `any` types; all props typed (see [src/types/index.ts](src/types/index.ts))
- **Styling:** Tailwind v4 only; no CSS files
- **Immutability:** Board updates always create new arrays (`.map()`, never mutate)
- **Separation:** `components/` (UI) → `utils/` (pure logic) → `hooks/` (state) → `data/` (questions)

## Common Tasks

- **Add question:** Append to [src/data/questions.ts](src/data/questions.ts)
- **Add component:** Create in `src/components/`, export props interface, use Tailwind classes
- **Debug logic:** Run `npm test` or use `checkBingo(board)` in console
- **Fix UI:** Inspect in DevTools, modify Tailwind classes directly
