# Vacuum Sumo

Sumo wrestling between two robot vacuum cleaners on a round kitchen table, seen from above. Steer the pale one, hold to
charge a dash, and ram Grit, the dark one, over the edge. A round lasts 30 seconds; if nobody falls, whoever is nearer the
middle wins it. Win two rounds out of three. It runs in the browser on keyboard, touch and controller, with no
network and no asset files: every shape, texture and sound is made in code.

The game is in `src/game`. It is built on the Tokies game template, a Vite and Three.js kit described below.
[DESIGN.md](DESIGN.md) records the look, the sound, the rules worth tuning, and what was checked with the results.

## Run it

Install once:

```bash
npm install
```

Work on it, with changes shown as you save:

```bash
npm run dev
```

Rebuild the site into `dist/`:

```bash
npm run build
```

Preview what was built:

```bash
npx vite preview
```

Check the types:

```bash
npx tsc --noEmit
```

`dist/` uses relative addresses, so any static host can serve it from any folder. It needs a server: opened as a file, the
browser refuses its script.

`npm run build` first reads `src/game` the way the publisher will (`scan/check.mjs`) and
stops, naming the file, the line and the reason, if the publisher would refuse the source.
`npm run check` runs that reading alone. It takes a few seconds and uses no network.

What was checked, how, and what was not, is in the validation record at the end of `DESIGN.md`.

## How it is split

- `src/platform/kit` is the platform kit. It owns the renderer, the frame loop, all
  input, the title, pause, settings, controls and end screens, the audio output and
  saved settings. It is read-only.
- `src/game` is the game: the world, the play, the look and the sound, plus
  `items.json`, the list of its items (empty for a new game). It is the only folder
  a build may change.
- `src/platform/kit/types.ts` is the contract between the two.
- `scan` is the publisher's reading of the source, for the build to run first. It is
  read-only, and the publisher runs its own copy whatever is here.
- `examples/items/src/game` is not part of any build. It holds the three files of the
  sample game that differ once it has items (`index.ts`, `robot.ts`, `items.json`),
  with every place items touch marked `ITEMS`, for a later items job to read. To run
  it, copy the three over `src/game`.

## Rules for anyone building on this

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md) first. In short:

- Change only `src/game/**`. Everything else is replaced with the original before
  the game is built and published, so edits elsewhere are thrown away.
- No asset files. Geometry, textures and sound are generated in code.
- No wallet access, no network requests, no links out, no storage, no new
  dependencies, no engine plumbing of its own. Games that try are rejected.
- The job's brief sets the shape of a run: how long it lasts, how it ends, and what
  happens to a player who does nothing. Where a brief says nothing, the shape is the
  sample's: 3D, a goal that can be won and lost, 3 to 8 minutes, and a player who does
  nothing loses within two minutes.
- A new game has no items: `src/game/items.json` is an empty list and nothing in
  the game is sold, locked or held back. Items (skins, perks, one paid continue)
  come only from a later items job, which is given the list. The host page sells
  them; the game only asks `kit.owns(id)` and handles `resume()`. The game is always
  fully playable with no item owned, and items never pay anything back.
- The source is read by machine before a game is shown: no page globals, no member
  looked up by a computed name, no `any`, no shader uniform set through
  `pass.uniforms` or `material.uniforms`, plain ASCII outside comments.
  TEMPLATE_RULES.md has the list, and `npm run build` runs the same reading.
- The game is scored for quality on the lines its brief names (for an adventure:
  world, play, feel, sound, presentation, fit) and must reach the bar on every one.
