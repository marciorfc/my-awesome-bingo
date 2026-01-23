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

## Design Guide

### Visual Hierarchy & Cyberpunk Neon Aesthetic

- **Primary CTA:** Use `bg-gradient-to-r from-cyan-500 to-cyan-400` with neon glow for main actions
- **Secondary CTA:** Use `border-2 border-cyan-500 hover:bg-slate-800/60` for alternative actions
- **Disabled state:** `opacity-50 cursor-not-allowed` with no hover effects
- **Text:** `text-cyan-300` for primary, `text-cyan-400` for secondary, `text-slate-400` for tertiary
- **Accent:** Use vibrant neon glows and neon-glow animations throughout

### Color Palette (Cyberpunk Neon)

- **Neon Cyan:** `cyan-500` (primary accent, glows), `cyan-400` (hover), `cyan-300` (text)
- **Neon Magenta:** `magenta-500` (win states), `magenta-600` (highlights), glowing pulses
- **Dark Backgrounds:** `slate-950` (darkest), `slate-900` (sections), `slate-800` (cards)
- **Glow Effects:** Use `shadow-lg` with cyan/magenta box-shadows; `textShadow` for neon text
- **Borders:** `border-cyan-500` (primary), `border-magenta-500` (win/highlight)

### Typography & Effects

- **Font Family:** Use `fontFamily: 'Courier Prime, monospace'` for that retro-cyberpunk feel
- **Letter Spacing:** `tracking-wider` or `letterSpacing: '0.1em'` for emphasis
- **Text Effects:** Apply `textShadow: '0 0 8px rgba(0, 255, 136, 0.5)'` for neon glow
- **Animations:** Use `animate-pulse` and custom `neon-glow` animations for movement

### Grid & Spacing

- **Padding:** Use `p-4` as standard unit; `p-6` for premium sections
- **Gaps:** `gap-2` for compact layouts, `gap-4` for breathing room
- **Backdrop:** Use `backdrop-blur` on overlays for glassmorphism effect
- **Responsive:** Mobile-first; use `sm:`, `md:`, `lg:` prefixes for breakpoints

### Component Patterns

- **All components:** Accept TypeScript-typed props, no prop defaults that hide logic
- **Event handlers:** Prefixed `on*` (e.g., `onClick`, `onMarkSquare`)
- **Conditional rendering:** Use `&&` operator or ternary for clarity
- **States:**
  - Unmarked: `bg-slate-800/40 border-slate-600 text-cyan-300`
  - Marked: `bg-gradient-to-br from-cyan-600 to-cyan-700 border-cyan-400 text-slate-900`
  - Winning: `bg-gradient-to-br from-magenta-600 to-magenta-700 border-magenta-400 animate-pulse`
- **Shadows:** Apply inline `boxShadow` with neon color rgba values for consistent glows
- **Icons/SVG:** Use arrow symbols (`▸`) and checkmarks (`✓`); minimal emoji use

### Accessibility

- **Keyboard navigation:** All interactive elements must be focusable with Tab
- **ARIA labels:** Use `aria-label` for icon buttons; `aria-pressed` for toggles
- **Focus rings:** Use `focus:ring-2 focus:ring-cyan-500` for neon focus states
- **Color contrast:** Maintain WCAG AA compliance (4.5:1 text/background ratio)
- **Screen readers:** Test with DevTools accessibility panel; describe neon/cyberpunk UI appropriately

### Responsive Design

- **Mobile:** Default layout for small screens (< 640px); scaled grid
- **Tablet:** `sm:` prefix for tablets (640px+)
- **Desktop:** `md:`, `lg:` for larger screens
- **Example:** `grid-cols-3 sm:grid-cols-4 md:grid-cols-5` for 5×5 board

### Neon Glow Utilities

Use custom CSS for enhanced neon effects:

- `neon-cyan`: Cyan text with glow
- `neon-magenta`: Magenta text with glow
- `neon-glow`: Pulsing animation for active/winning states
- `glow-button`: Button with hover glow effect

## Common Tasks

- **Add question:** Append to [src/data/questions.ts](src/data/questions.ts)
- **Add component:** Create in `src/components/`, export props interface, use Tailwind classes
- **Debug logic:** Run `npm test` or use `checkBingo(board)` in console
- **Fix UI:** Inspect in DevTools, modify Tailwind classes directly
