<img src="docs/github/banner.png" alt="Ahoj: learn Slovak on a journey across Slovakia">

[![CI](https://github.com/pedrovily1/ahoj/actions/workflows/ci.yml/badge.svg)](https://github.com/pedrovily1/ahoj/actions/workflows/ci.yml)

A web app for learning Slovak from English. Short lessons, a streak to keep alive, and a stork who cheers when you get it right.

<img src="docs/github/screens.png" alt="The stork's journey in Bratislava and the High Tatras, the map, and a unit's phrases and tips">

## Lessons

Build sentences from word tiles or type them, match pairs, and write down what you hear. Everything is read aloud in Slovak, and the snail button slows it down. Tap any word, Slovak or English, to see it in the other language. Each unit has key phrases and grammar tips to look up.

<img src="docs/github/screens-lessons.png" alt="Translating, matching pairs, filling a gap and listening">

## Streaks and rewards

Hit your daily goal, keep your streak going and finish quests to earn gems. Spend them on streak freezes and double XP, and follow your progress on your profile.

<img src="docs/github/screens-rewards.png" alt="Streak, quests, shop and profile">

## Around Slovakia

The stork walks from lesson to lesson, over rivers and mountains, through 12 regions with something new to see in every unit. On the map, every unit you finish lifts a cloud.

<p align="center">
  <img src="public/landmarks/folk/s1u3.svg" width="32%" alt="Most SNP in Bratislava">
  <img src="public/landmarks/folk/s2u21.svg" width="32%" alt="Štrbské pleso">
  <img src="public/landmarks/folk/s2u33.svg" width="32%" alt="Tatra Electric Railway">
  <img src="public/landmarks/folk/s2u39.svg" width="32%" alt="Veľký Rozsutec">
  <img src="public/landmarks/folk/s3u20.svg" width="32%" alt="Gingerbread heart">
  <img src="public/landmarks/folk/s3u31.svg" width="32%" alt="Carved shepherd’s cup">
</p>

## Getting started

You need [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org) 22.12 or newer. Paste this into a terminal:

```bash
git clone https://github.com/pedrovily1/ahoj.git
cd ahoj
npm install
npm start
```

Ahoj opens in your browser at `http://localhost:2465`. Press `Ctrl+C` in the terminal to stop it.

**Without the terminal:** open Profile and choose Install. Ahoj then opens like any other app, even with the terminal closed and no internet.

**On your phone:** open [pedrovily1.github.io/ahoj](https://pedrovily1.github.io/ahoj/) and add it to your home screen.

**To update:** run `git pull`, `npm install` and `npm start` in the same folder.

**Without Git:** click Code, then Download ZIP. Unzip it, open a terminal in that folder and run the last two commands.

There is no account to create. Your progress stays in your browser, separately for each address you use. Save a backup in Profile to keep it safe or move it.

## Status

Still in development. All 88 units are playable. See the [changelog](CHANGELOG.md), the [releases](https://github.com/pedrovily1/ahoj/releases) and [what comes next](TODO.md).

Found a mistake in the Slovak? [Tell us](https://github.com/pedrovily1/ahoj/issues/new/choose).

Built with React, TypeScript, Vite and Tailwind.

## License

Free to use, not open source. You may use Ahoj for free, but not copy, change or republish it. See [LICENSE](LICENSE).

Heights on the journey map: Terrain Tiles on AWS (SRTM and GMTED2010 courtesy of the U.S. Geological Survey, ETOPO1 by NOAA, EU-DEM produced using Copernicus data and information funded by the European Union). Borders and rivers: Natural Earth.
