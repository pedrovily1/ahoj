# Codex — lesson engine (`src/engine/`)
Replace the stub. Keep the exports `checkAnswer`, `speak`, `LessonPlayer` with the same signatures.

- `checkAnswer(input, answers)`: ignore case, surrounding/duplicate whitespace and punctuation (.,!?¿¡"'). Exact match → 'correct'. Match only after stripping diacritics, or within Levenshtein distance 1 on strings ≥5 chars → 'typo' (counts as right, but the UI shows the correct spelling). Otherwise 'wrong'. Put the pure logic in `check.ts` with thorough tests in `check.test.ts`.
- `speak(sk)`: browser TTS, lang sk-SK, prefer an installed Slovak voice, rate ~0.9; safe no-op if speechSynthesis is missing.
- `LessonPlayer`: one exercise at a time with a progress bar; components for each exercise kind (choice, translate with a text input, match as tap-to-pair two columns, listen with a replay button). Check button → feedback bar (green correct / amber typo showing the right spelling / red wrong showing the answer) → Continue. Wrong exercises are re-queued once at the end. Finish screen shows correct/total, then calls `onFinish`. An ✕ button calls `onExit`. Enter key submits/continues.
- Style with Tailwind utility classes only, using these tokens so it matches the UI owner: primary `emerald-500`, danger `rose-500`, warning `amber-400`, rounded-2xl, chunky buttons with a 4px bottom border (`border-b-4`).
- Mobile first: works at 375px wide.
