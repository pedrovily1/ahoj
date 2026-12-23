# Engine v2

Translations default to shuffled tiles. The keyboard preference lasts for the lesson, and switching modes preserves both drafts. Trophy lessons reject typos. The finish screen shows XP, accuracy including retries, and elapsed time through the last Continue.

Added tile, trophy grading, and lesson sampling tests. All 58 tests passed and the production build passed. Engine lint reported five existing warnings. Browser and 375px device checks were skipped.

Choice exercises lack language tags, so the bank skips them. If fewer than three unique same-language distractors exist, it uses all available words. No open questions.
