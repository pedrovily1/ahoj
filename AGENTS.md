# Ahoj — team rules (read before touching anything)

Ahoj is a web app for English speakers learning Slovak: bite-sized lessons, XP, streaks.
Stack: Vite + React 19 + TypeScript + Tailwind v4 + Vitest. No backend; progress lives in localStorage.

## Who owns what
The course outline is `src/content/syllabus.ts` (12 regions, 88 units); only the lead changes it. `docs/course/syllabus.md` gives the reasons for the order. Unit ids such as `s2u19` never change, because files, drawings and saved progress use them.

| Area | Folder | Owner |
|------|--------|-------|
| Shared contract, syllabus, course helpers | `src/types.ts`, `src/content/syllabus.ts`, `src/content/index.ts`, `src/content/unitContent.ts`, `src/course.ts` | Claude (lead) |
| App wiring, merges, releases | `src/App.tsx`, root config | Claude (lead) |
| Unit content | `src/content/units/<unitId>.ts`, one file per unit, and `src/content/words.ts` for new words, assigned per round in `docs/tasks/` | Content writers (Claude workers; Grok when it has credits) |
| Lesson engine (exercises, word bank, lesson builder, TTS) | `src/engine/` | Codex |
| Progress and app mechanics (docs/course/app-mechanics.md) | `src/progress/` | Codex |
| Reminders: messages, plan, stork moods | `src/reminders/` | Claude (lead) |
| UI: screens, flow and look (see HANDOFF.md, Design) | `src/ui/` | Claude (lead) |
| Landmark drawings and facts (docs/landmarks/README.md) | `art/`, `public/landmarks/`, `src/content/landmarks.ts` | Claude (lead); research by Codex and Antigravity |

## Rules
1. Edit only your own folder. Never edit `src/types.ts`, `src/App.tsx`, `package.json` or another agent's folder.
2. Need a contract change or a new dependency? Write it in `docs/requests/<your-name>.md` and work around it with what exists.
3. Code against `src/types.ts` exactly. Your module's public exports (in its `index.ts(x)`) must keep the same names and signatures as the stub.
4. Before you finish: `npm test` and `npm run build` must both pass.
5. Do not run git commit, push, branch or reset. The lead reviews and commits your work.
6. Put tests next to the code as `*.test.ts`. Vitest runs in Node (no DOM), so test pure logic.
7. Slovak text must use correct diacritics (á ä č ď é í ĺ ľ ň ó ô ŕ š ť ú ý ž) and natural, standard Slovak. Every Slovak word needs its meaning in `src/content/words.ts`, because learners can tap any word; `npm test` names the missing ones.
8. Keep it small: no extra libraries, no features outside your brief.
9. End by writing a short report to `docs/reports/<your-name>.md`: what you built, what you skipped, open questions.
