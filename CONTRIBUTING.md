# Contributing

Spotted a mistake in the Slovak? That's the most useful help there is. Open an issue with the "Slovak mistake" form.

## Work on the code

You need the Node version in `.nvmrc`.

```bash
npm install
npm run dev
```

`npm run dev` shows your changes as you make them, at its own address, so it can't touch the progress you keep at `npm start`.

Before you push, run the same checks as CI:

```bash
npm run lint
npm test
npm run build
```

- Lessons are in `src/content/units/`, one file per unit. A new Slovak word also needs its meaning in `src/content/words.ts`; `npm test` names the missing ones.
- Landmark drawings are generated. Edit them in `art/`, then run `npm run art`.
- [HANDOFF.md](HANDOFF.md) explains how everything fits together.

## Release

1. Add a section for the new version at the top of `CHANGELOG.md`, for example `## 0.2.0 (2027-01-15)`, and commit it.
2. Run `npm version 0.2.0`. It updates `package.json`, commits and creates the tag.
3. Run `git push --follow-tags`.

GitHub then runs the checks, builds the app and publishes the release with those notes. Instead of steps 2 and 3 you can also commit the new version and make the release on GitHub's website; the web app is then added to it.

4. The owner builds the Android app (see `HANDOFF.md`, Android app), names it `ahoj-v0.2.0.apk` and adds it to the release. GitHub cannot build it, because the signing key stays with the owner.
