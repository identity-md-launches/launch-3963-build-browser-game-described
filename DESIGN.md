# Vacuum Sumo: design as built

Two robot vacuums wrestle on a round kitchen table, seen from above. This file describes the look and
the on-screen parts of the game in `src/game` as they are now, and ends with the record of what was
checked. Installing, previewing and rebuilding are in [README.md](README.md).

## Overview

The scene is the interface. A warm wooden table fills the view, and everything a player needs is
either on it (the charge arrow, the crumb rings, the spill and its tipped glass, the lit rim, the target in
the middle) or on one scoreboard above it. It is a toy-like evening kitchen: honey wood, a red and teal rug, chequered tiles,
low sun through a window. You are pale and teal; Grit, the opponent, is dark and red with a frown. Four kitchen things sit
on the chairs and watch: a toaster, a teapot, a mug, and pepper with salt.

Two systems meet on screen:

- **The kit's screens** (title, pause, settings, controls, end) and its small read-outs belong to the
  protected platform (`src/platform/shell.css`). The game only names three theme colours for them.
- **The game's own board** is drawn on `kit.hud.canvas` by `src/game/board.ts`.

## Colors

Interface colours, in `src/game/board.ts`:

| Token | Value | Job |
| --- | --- | --- |
| `INK` | `#fff6e6` | Text on plates; the theme's ink |
| `SURFACE` | `#1d1512` | The theme's surface; outline of the measuring lines |
| `ACCENT` | `#ffcf56` | The clock in its last ten seconds, "Go!", "Faster", the kit's meters |
| `PLATE` | `rgba(29, 21, 18, 0.86)` | The ground under every word the game draws |
| `YOURS` | `#4fe0ca` | Your name, rounds, distance, hits you land |
| `GRITS` | `#ff8a70` | Grit's name, rounds, distance, hits Grit lands |

Contrast computed from these values with the plate over the worst case, pure white: ink 11.1:1, accent
8.1:1, yours 7.3:1, Grit's 5.2:1. Over a darker scene each is higher.

Colour never carries meaning alone. The names are written beside the colours, rounds won are filled
circles and rounds to win are outlines, and the two vacuums also differ in shell (pale or dark) and brow.

On the wood the same two sides are drawn stronger, in `src/game/index.ts`: `YOUR_LIGHT` `#5ff5de` and `GRIT_LIGHT`
`#ff6a4d` for arrows, rim and hit light, and the darker `#0b8f80` and `#b3200f` for the thin rings of the last ten
seconds, which have to show on orange.

World colours: vacuums in `src/game/vacuum.ts` (`YOUR_LOOK`, `GRIT_LOOK`), room and furniture in
`src/game/kitchen.ts`, the watchers in `src/game/crowd.ts`, table, tiles and cloth in `src/game/textures.ts`, crumbs and
spill in `src/game/props.ts`. The floor is kept dark so that the table is the brightest thing and the kit's small white
read-outs in the corners stand on something. Purple is used only for the spill, and the pale ring only for crumbs.

## Typography

One family, `Rubik, ui-sans-serif, system-ui, ...` (`FACE`). Rubik comes with the kit's stylesheet; the
game loads no font. Four sizes, all in `src/game/board.ts`:

| Role | Font | Used for |
| --- | --- | --- |
| `LABEL` | 700 14px | Names, tags, who is nearer the middle |
| `LINE` | 600 16px | The line under a card, distances, callouts |
| `CLOCK` | 800 28px | Seconds left; a card's heading where the table is under 340px wide |
| `CARD` | 800 40px | "Round 1 of 3", "Go!", "Your round" |

Sentence case throughout. The clock shows whole seconds down to ten, then tenths.

## Layout

`rooms()` in `src/game/board.ts` reads `kit.hud.layout()` every frame and returns two boxes: one for the
scoreboard, one for the table. `TableCamera` (`src/game/camera.ts`) then stands as close as it can with
the whole rim inside the table's box. No position is copied from the kit's stylesheet.

| Shape | Scoreboard | Table |
| --- | --- | --- |
| wide | 300 wide, top row, centred | Full width under the board |
| upright phone | 206 wide, under the objective and pause | Between the board and the kit's bottom pieces |
| short phone | 206 wide, in the top row, left of the kit's score | Between the meters and the Dash button |

Words over the table find their own room. `drawBoard()` keeps a list of the plates already drawn in the frame
(`taken`), with the kit's tip while one shows, and `roomFor()` says whether a new one fits. The order is
board, lead line, card, distances, callout or name tags. A callout tries above the two vacuums, then below;
a tag or a distance that has no room is left out for that frame.

Behind the menus `menuRoom()` puts the table beside the card, or above it on an upright phone, where the
two vacuums spar until Play is chosen. Gaps are 12px from the kit's pieces and 14px inside the board.

## Elevation & Depth

Flat plates, no shadows or borders, in the interface. Depth belongs to the world: one evening sun casts
the shadows, one lamp lights the table, one small lamp (`HitLight`) jumps to each hit and dies away, one generated room is reflected by every surface, and fog darkens
what is far off. The sun comes through a window nobody sees: a cut-out in `buildKitchen` that only casts a shadow, with one
wide pane for the whole table and narrow ones that lay bars of light on the floor. A light bloom picks out the light rings;
it is off at low quality. `LEVEL_LIGHT` (`src/game/effects.ts`) runs before it and caps every pixel: without it, one bad
glint can turn the whole view white for a frame.

## Shapes

Plates are rounded: 14px for cards, 12px for the board, full pills for tags. The table repeats the same
circle: target, sensor line, rope, rim, rug.

## Components

- **Scoreboard** (`drawBoard`): names, two round markers each, the clock, and under it who is nearer the
  middle while a round is live.
- **Card** (`drawCard`): one heading and at most one line. It moves to the half of the table the round
  was not decided in, and stays clear of the winner.
- **Callout** (`Callout`, `drawBoard`): what just happened, where it happened, for one second: "Side hit +45",
  "Grit caught you charging", "Faster", "No grip". One at a time; a hit replaces crumbs or a slip.
- **Name tag** (`drawBoard`): over each vacuum until 2.5 seconds into a round.
- **Measuring lines** (`drawBoard`): from the middle to each vacuum, when the clock decides.
- **Charge arrow** (`buildArrow`, `src/game/props.ts`): as long as the dash will go. Both vacuums have one.
- **Rim glow** (`RimGlow`, `src/game/marks.ts`): the rim beside a vacuum lights in its colour as it nears the edge.
- **Reach rings** (`ReachRing`, `marks.ts`): in the last ten seconds, a circle about the middle through each
  vacuum. The smaller one wins and is drawn thicker.
- **Tracks** (`Tracks`, `marks.ts`): wet wheel marks after the spill, dark ones after a dash. They fade.
- **Streak** (`Streak`, `src/game/effects.ts`): a band of the dasher's colour that cools in a quarter of a second.
- **Hit star** (`HitStars`, `effects.ts`): where a ram lands, in the colour of whoever landed it; larger for a harder hit.
- **Paper** (`Paper`, `effects.ts`): falls over the table at the end of a match, a full load for you and a third for Grit.
- **Dust** (`Motes`, `effects.ts`): hangs in the light. None at low quality.
- **Crowd** (`buildCrowd`, `src/game/crowd.ts`): `cheer(amount)` makes them jump, `salute()` ends a round (toast up, lid up,
  steam out). Their eyes follow the bout, or whoever has just gone over the edge.
- **Camera** (`TableCamera`): fixed. `bump()` shakes it for a hit, `watch()` leans it toward a fall for a second and a half.
- **Glass** (`buildGlass`, `src/game/glass.ts`): lies by the spill and can be knocked off. It never slows a vacuum.
- **Crumb pile and spill** (`buildCrumbs`, `buildSpill`): the spill is drawn from the same outline the
  physics uses, so what looks slippery is slippery.
- **Vacuum** (`buildVacuum`, `src/game/vacuum.ts`): a `Look` of shell, trim, light, belt and brow.
- **Dash button, objective, meters, score, notice, pause**: the kit's own. The objective always names the round and
  what to do now: ram Grit off, then in the last ten seconds hold the middle or get to it.

With "Reduce motion" on there is no camera shake or lean, slow motion, hit light, hit star, shiver, pulsing, rising
callout, moving chevrons, drifting dust or jumping crowd, and the streak is half as strong.

Each event has something to see and something to hear:

| Event | Seen | Heard |
| --- | --- | --- |
| Round opens | Card, name tags, crumbs land | Two wooden sticks, quickening |
| Go | Card, ring from the middle, crowd | Drum and chime |
| Charge, full charge | Arrow, lean, eyes narrow; ring | Motor climbs; two high notes |
| Dash | Streak, dust, ring, scuffs | Rush of air |
| Ram, bump | Star, sparks, ring, light, callout, crowd; dust | Thud and crack, a gasp near the edge; knock |
| Crumbs land, eaten, used up | Puff and ring; bits fly in, trail; ring | Patter; crunch and rise; fall |
| Spill | Drops, ring, wet tracks | Splash |
| Near the edge | Rim lights up | Beeps |
| Last ten seconds | Rings, clock beats, objective changes | Tune hurries and darkens, a tick for each of the last five |
| Lead changes | Lead line lights up | Up for you, down for Grit |
| Over, landing | Slow motion, lean, dust at the rim; dust on the floor | Falling note; crash |
| Round ends | Card, marker lands on the board, crowd | Bell if on time, jingle, spoons on pots |
| Match ends | Paper, spinning winner | Long jingle with drums, spoons on pots |
| Glass knocked, fallen | Bits | Clink |

## Sound

All in code, all to `kit.audio.out`. `src/game/audio.ts` has the room's hum, a motor and air rush for each vacuum that follow
speed and charge, and the effects, placed left or right by where they happen. `src/game/music.ts` has the tune: a plucked
string, bass, drum and wood block on five notes (D E G A B), 32 bars before it repeats. Round two adds a flute line and a
fuller drum, round three a steady shaker and a quicker beat. In the last ten seconds E and B are flattened. The menus play the string alone. The tune steps
back for jingles. A compressor and a limiter end the chain.

## Do's and Don'ts

- Do put every drawn word on `PLATE` and place it from `rooms()`.
- Do reuse the four type roles. A new read-out is a `LABEL` or a `LINE`.
- Do keep teal for the player and red for Grit, always with the name.
- Don't draw a menu, a button or a pause of the game's own; the kit has them.
- Don't move the table without moving its box: the camera follows the box.
- Do answer a new event in `answer()` (`src/game/index.ts`) with one thing to see and one to hear.
- Do keep the floor darker than the table.
- Do put still furniture through `put()` in `kitchen.ts`: `fuse()` (`src/game/fuse.ts`) then merges it by material.
- Do draw a new word over the table through `plate()` and ask `roomFor()` first.
- To add a read-out: extend `rooms()` with its box for all three shapes, take that room from the table's
  box, and draw it in `drawBoard`.

## Rules of play, for tuning

- A match is three rounds at most, first to two (`src/game/match.ts`). A round is exactly 30 seconds of play or ends
  when one is off. The clock decides by distance from the middle.
- `SETTINGS` in `src/game/table.ts` lays each round: the spill grows and comes nearer the middle, crumbs fall faster.
- Crumbs give 1.5 times the rolling speed and 1.15 times the dash for 3.2 seconds.
- A hit while the other charges throws it up to 1.5 times as far. A vacuum just hit, or in the first five seconds of
  a round, takes 0.52 of a hit, so no one is juggled off the table (`planted`, `src/game/vac.ts`).
- In the first five seconds of a round (`FIRM_SECONDS`) the cliff sensors hold through stuns and dashes and a vacuum
  is caught 0.3 inside the rim (`LIP`), so no round is lost to the first rush.
- A dash needs at least 0.32 of a charge (`DASH_LEAST`, about 0.3 s of holding). Let go sooner and the motor sputters:
  no dash, a 0.55 s cooldown, a cough, a puff of dust and the callout "Hold longer to dash".
- A round decided on time freezes both vacuums where they were measured; the winner only turns on the spot. Both
  distances show with as many decimals as it takes to tell them apart (up to three, `distances` in `board.ts`); a dead
  level says who takes the tie.
- The lead line's flash is the leader's colour at up to 0.35 alpha under ink text.
- The three opponents are rows of `SKILLS` in `src/game/rival.ts`. All obey the player's rules.

## Validation record

**Revision (review findings).** `npx tsc --noEmit`: no errors. `npm run check`: source check clean on 19 files.
`npm run build`: succeeds; `dist/` is that output.

- Headless rules replay (`Match` and `Rival` wired as in `index.ts`, dt 1/60, 100 matches per cell, the player steering
  8-way at Grit). Before: tapping Dash at 5, 3 or 2 a second won 60 of 60 matches on every level, rounds 2.6 to 6 s.
  After, matches won on Easy / Medium / Hard: tap 5 Hz 44 / 28 / 1, tap 3 Hz 40 / 19 / 0, just-past-minimum jabs
  95 / 73 / 33, held full charges 99 / 84 / 72. Taps never ring Grit out; the earliest ring-out is now 5.4 s (was 2.6).
- Time-out replay (200 Easy matches steering to the middle, 453 time-outs): positions 2.5 s after the decision moved
  in 0 cases; shown distances were equal in 0 cases.
- Headless Chromium with software WebGL, WebGL2 storage calls instrumented, 390 by 844 at device scale 2: on High the
  canvas is 780x1688 and the composer's multisampled buffers are 780x1688 (were 1560x3376). Settings, Medium: canvas
  585x1266, buffers remade at 585x1266 with no multisampling, shadow map remade at 1024. No console errors at 1280 by
  720, 390 by 844 or 844 by 390.
- Not measured here: frame rate on real hardware (software WebGL ran at 2 to 3 frames a second, which says nothing
  about a laptop GPU), and a full match played by hand in a browser.

**Stage 3.**

Stage 3, run on Linux with headless Chromium 161 and software WebGL, on the production export served from a `/preview/`
subpath. A virtual clock steps the game, so results do not depend on this machine's speed.

**Build.** `npx tsc --noEmit`: no errors. `npm run build`: source check clean on 19 files, build succeeds. `dist/` is that
output, unedited, with relative URLs.

**Play on each input.** The same 18 checks on five set-ups: keyboard at 1280x720, touch at 390x844, touch at 844x390, a
simulated controller at 1280x720, and keyboard at 844x390 with reduced motion. They cover: the round goes live 2.5 seconds after
Play; steering; holding charges and letting go dashes; pause, with the clock stopped; resuming fires no dash; a player who
then does nothing loses and reaches the end screen; progress never falls; the end screen fits; Play again starts a new match at
nought; quit to title; sound was heard; no console errors; no request leaves the page. **18 of 18 pass on all five.** The one console
warning is the kit's: it asks for a shadow type three has retired. Whole matches were also played by script to a win and to a loss.

**Over the scene.** In every third frame of those runs, each plate the game draws was compared with the kit's objective,
meters, counters, pause button, Dash button and notice, with the edges of the view, and with the other plates: more than 400
frames a run, no overlap and nothing cut off. Title, opening, charge, hit, last seconds, round end and match end were
also looked at in screenshots at 1280x720 and 390x844; title, opening, charge, dash and match end at 844x390.

**Sound.** The real sound code was rendered offline and measured. The bed in play sits near -22 dB RMS and -30 dB in the menus; the
last ten seconds are 1 to 2 dB louder. Dash, crumbs, spill, tick and gasp were raised after they measured too quiet
against it. The busiest moment peaks at 0.9 of full scale, so nothing clips.

**Balance, without a browser.** Scripted drivers with a person's delay and aim error, 300 matches a cell, matches won:

| Driver | Easy | Medium | Hard |
| --- | --- | --- | --- |
| Does nothing | 0% | 0% | 0% |
| Only sits in the middle | 50% | 21% | 12% |
| Rams without stopping | 74% | 72% | 56% |
| Picks its moment, slow hands | 85% | 72% | 50% |
| Picks its moment, quick hands | 98% | 89% | 70% |

The careful drivers' rounds almost never end inside six seconds now. These rank the levels; they do not say what a person will win.

**Speed.** The frame rate on a graphics card could not be measured here: software WebGL says nothing about one. What was
measured at 1280x720, high quality: about 210 draw calls (270 to 295 before this stage) and 126,000 triangles a frame over all
passes, and 2 to 5 milliseconds of script a frame once warm, against a budget of 33 for 30 frames a second. Low quality: 100
draw calls, 65,000 triangles, no shadows or bloom. The kit also lowers the resolution if the rate stays low.

**Better Interface review.**

| Domain | State | Notes |
| --- | --- | --- |
| Accessibility | Checked | Every action works by key; words back up colours; reduced motion honoured. The game is visual and has no text account of play for a screen reader. No screen reader was run. |
| Layout | Checked | The sizes above. No native zoom. |
| Writing | Checked | Title, tagline, briefing, objectives and callouts reread. "Dash" is the word on the button, the meter and in the hints. |
| Typography | Checked | Four sizes, one family. |
| Colors | Checked | Ratios above are computed from declared values, not sampled from the screen. |
| UI | Checked | Kit buttons unchanged; the game adds none. |

Findings of this stage, all fixed:

- High, `index.ts` `render`: a bad pixel on a thin plastic edge was spread by the bloom and whited out a frame. Found on the win screen at
  390 wide, reproduced twice, traced to one mesh, and gone in 36 frames of the same scene with `LEVEL_LIGHT`.
- Medium, `match.ts` `advance`: crumbs hung in the air while a round was announced. They now land.
- Medium, `kitchen.ts`: a bright floor competed with the table and washed out the kit's white read-outs.
- Medium, `glass.ts`: the glass looked like a paper cup.
- Medium, `audio.ts`: the tune repeated every 8 seconds; several effects were lost under it.
- Low, `index.ts` `goal`: at 1280 wide the objective ran over a chair and the toaster on it. It is shorter.
- Low, `index.ts` definition: the tagline left one word on a second line at 390 wide.

**Design probe** (`taste@1`): 14 of 16 checks pass. It ran on a scratch copy of the export with the 3D drawing switched off,
because software WebGL left no time for its screenshots; page and styles are the same. The two failures are in protected files:

- `share`: the platform's `index.html` has no favicon, description, `og:title` or `og:image`, and its title is "Game". The
  assignment forbids editing it and the publisher rebuilds with its own copy. The kit sets the title to "Vacuum Sumo" on start.
- `chrome`: the kit's title card has both a border and a shadow (`src/platform/shell.css`).

On a phone on its side the kit's menu buttons are 36px tall, under the 44px the guide prefers; also protected. The
rematch button is the kit's own, so it reads "Play again"; the end screen's text calls it a rematch.

**Not checked.** The frame rate on real hardware; WebKit and Safari; a physical phone or controller; play by a person; the
sound by ear.
