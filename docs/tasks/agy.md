# Antigravity — UI and design (`src/ui/`)
Replace the stub. Keep the exports `Shell` and `Home` with the same props.

- Design: bright and friendly, original look (do not copy any existing app's branding or mascot). Tokens: primary `emerald-500`, accent `sky-500`, danger `rose-500`, warning `amber-400`, background white / `slate-50`, rounded-2xl, chunky buttons with a 4px bottom border (`border-b-4`). Font: system UI stack. Add a small original mascot drawn as inline SVG (e.g. a friendly stork, a Slovak national symbol of spring).
- `Shell`: sticky top bar with the app name "Ahoj", streak (🔥 n) and XP; content centred, max width ~ 32rem, mobile first (375px).
- `Home`: a vertical winding path of round lesson nodes grouped under unit banners (unit title + description). States: completed (filled, check), current (next unlocked lesson, pulsing, "Start" bubble), locked (grey, not clickable). A lesson is unlocked when it is the first lesson overall or the previous lesson (in path order) is completed; implement that check locally in `src/ui` (the progress module will also export one; keep yours private).
- Accessibility: nodes are real buttons with aria-labels ("Lesson 2: Čísla, locked"), visible focus rings, sufficient contrast.
- Respect prefers-reduced-motion for the pulse animation.
