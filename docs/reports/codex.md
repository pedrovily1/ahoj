# Codex lesson engine

Implemented all four exercise kinds, Slovak speech and replay, answer grading, keyboard controls, feedback, one retry per missed exercise, and the finish screen. Kept the shared API unchanged.

Retries count toward total attempts. A successful retry earns credit while preserving the original miss. One-edit tolerance requires both normalized strings to contain at least five characters.

All 22 tests and the production build passed. Oxlint reported three Fast Refresh warnings for mixed exports. Browser layout at 375px and device speech playback remain unverified.

No open contract questions.
