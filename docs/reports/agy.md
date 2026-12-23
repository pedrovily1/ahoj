# Antigravity (`src/ui/`) Report

## What I built
- **`src/ui/index.tsx`**: Replaced the stub while keeping the exact exported `Shell` and `Home` signatures.
  - `Shell`: Sticky top bar with the inline SVG stork mascot, "Ahoj" brand name, streak badge (`🔥 n`), and XP badge; centred mobile-first layout (`max-w-lg`, `bg-slate-50`, system UI font stack).
  - `Home`: Unit banners (`rounded-2xl`, `border-b-4`, alternating `emerald-600` / `sky-600` for contrast) with unit title and description, followed by a vertical winding path of round chunky lesson buttons (`border-b-4`).
  - Lesson node states: `completed` (emerald filled with checkmark, clickable for review), `current` (emerald with pulsing halo respecting `prefers-reduced-motion` via `motion-safe:animate-pulse`, plus "Start" bubble), and `locked` (grey, `disabled`, lock icon).
  - Accessibility: Real `<button>` elements with descriptive `aria-label`s (`"Lesson N: <title>, <state>"`), visible focus rings (`focus-visible:ring-4 focus-visible:ring-sky-500`), and high-contrast text/badge colors.
- **`src/ui/StorkMascot.tsx`**: Original inline SVG mascot — a friendly Slovak spring stork using the design tokens (`emerald-500`, `sky-100`, `amber-400`, `rose-500`).
- **`src/ui/path.ts` & `src/ui/path.test.ts`**: Private path-state, winding-offset, and aria-label helpers with 6 Vitest unit tests covering fresh progress, cross-unit unlocking, full completion, empty units, winding offsets, and Slovak diacritics in labels.

## What I skipped
- No extra features outside the brief (no settings drawer, no dark mode toggle, no third-party icon libraries).
- No contract changes were needed, so `docs/requests/agy.md` was not created.

## Open questions
- None. Both `npm test` and `npm run build` pass cleanly.
