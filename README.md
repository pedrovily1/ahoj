<p align="center">
  <img src="docs/github/banner.png" alt="Ahoj: learn Slovak on a journey across Slovakia">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-1c8ee8?style=flat-square&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-7-0f69b4?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 7">
  <img src="https://img.shields.io/badge/Vite-8-7c4fe0?style=flat-square&logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-079a5c?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/status-in_development-e8620f?style=flat-square" alt="Status: in development">
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#the-journey">The journey</a> •
  <a href="#getting-started">Getting started</a> •
  <a href="#project-structure">Structure</a> •
  <a href="#roadmap">Roadmap</a>
</p>

**Ahoj** teaches Slovak to English speakers in lessons of a few minutes each. The course is a trip across the country: every unit has its own castle, mountain, village or tradition, from Bratislava Castle to a bowl of *bryndzové halušky*.

<p align="center">
  <img src="docs/github/screens.png" alt="The learning path, a unit guidebook, a lesson and the lesson complete screen">
</p>

## Features

- **Short, varied lessons.** Pick the answer, build a translation, match pairs, or write what you hear.
- **Guidebooks.** Key phrases, grammar tips with tables, and the story of the unit's landmark.
- **Spoken Slovak.** Words and sentences are read aloud, at normal or slow speed.
- **Reasons to come back.** XP, daily goals, streaks, quests, gems and achievements.
- **A Slovak look of its own.** An original stork mascot, folk patterns and 88 hand-coded illustrations.
- **No account needed.** Progress is saved in your browser.

## The journey

88 units, 88 places and symbols, none repeated. Here are twelve of them:

<table>
<tr>
<td align="center" width="25%"><img src="public/landmarks/s1u3.svg" width="190" alt="Most SNP"><br><b>Most SNP</b></td>
<td align="center" width="25%"><img src="public/landmarks/s1u12.svg" width="190" alt="Bojnický zámok"><br><b>Bojnický zámok</b></td>
<td align="center" width="25%"><img src="public/landmarks/s2u4.svg" width="190" alt="Slovenský betlehem"><br><b>Slovenský betlehem</b></td>
<td align="center" width="25%"><img src="public/landmarks/s2u11.svg" width="190" alt="Čičmany"><br><b>Čičmany</b></td>
</tr>
<tr>
<td align="center" width="25%"><img src="public/landmarks/s2u21.svg" width="190" alt="Štrbské pleso"><br><b>Štrbské pleso</b></td>
<td align="center" width="25%"><img src="public/landmarks/s2u30.svg" width="190" alt="Čiernohronská železnica"><br><b>Čiernohronská železnica</b></td>
<td align="center" width="25%"><img src="public/landmarks/s2u37.svg" width="190" alt="Bača na salaši"><br><b>Bača na salaši</b></td>
<td align="center" width="25%"><img src="public/landmarks/s3u2.svg" width="190" alt="Tmavá obloha Poloniny"><br><b>Tmavá obloha Poloniny</b></td>
</tr>
<tr>
<td align="center" width="25%"><img src="public/landmarks/s3u11.svg" width="190" alt="Chrám v Bodružali"><br><b>Chrám v Bodružali</b></td>
<td align="center" width="25%"><img src="public/landmarks/s3u17.svg" width="190" alt="Bryndzové halušky"><br><b>Bryndzové halušky</b></td>
<td align="center" width="25%"><img src="public/landmarks/s3u20.svg" width="190" alt="Medovníkové srdce"><br><b>Medovníkové srdce</b></td>
<td align="center" width="25%"><img src="public/landmarks/s3u29.svg" width="190" alt="Slovenský rozhlas"><br><b>Slovenský rozhlas</b></td>
</tr>
</table>

See [all 88 landmarks](docs/landmarks/README.md), with the reason for each choice and the sources.

## Getting started

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/pedrovily1/ahoj.git
cd ahoj
npm install
npm start
```

The app opens at http://localhost:5173. To try it on your phone, use the network address shown in the terminal while on the same Wi-Fi.

| Command | What it does |
|---|---|
| `npm start` | Runs the app and opens it in your browser |
| `npm test` | Checks the course content and the app logic |
| `npm run build` | Builds the production version into `dist/` |
| `npm run art` | Redraws the landmark illustrations |

## Project structure

```text
art/                 source of the landmark drawings
docs/                course plan, landmark research, screenshots
public/landmarks/    one SVG per unit
src/content/         syllabus, lessons and landmark facts
src/engine/          exercises, speech and lesson sessions
src/progress/        XP, streaks, quests and saved progress
src/ui/              screens, mascot, icons and scenery
```

[HANDOFF.md](HANDOFF.md) explains the design decisions and known issues.

## Roadmap

| Section | Region | Units | Status |
|---|---|---|---|
| 1 | Bratislava and the west | 16 | Playable |
| 2 | Orava, Liptov and the Tatras | 40 | Written, waiting for a Slovak proofread |
| 3 | Spiš, Košice and the east | 32 | Illustrated, lessons to be written |

Next come the proofread, a public website and a mobile app. The full list is in [TODO.md](TODO.md).

## How it is made

Ahoj is built by a team of AI coding agents (Claude, Codex, Antigravity and Grok), directed by a human. The rules they follow are in [AGENTS.md](AGENTS.md).

Ahoj is an independent project and is not affiliated with any other language app.
