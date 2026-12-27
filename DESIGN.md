# Vacuum Sumo: design as built

Two robot vacuums wrestle on a round kitchen table, seen from above. This file describes the look and
the on-screen parts of the game in `src/game` as they are now, and ends with the record of what was
checked. Installing, previewing and rebuilding are in [README.md](README.md).

## Overview

The scene is the interface. A warm wooden table fills the view, and everything a player needs is
either on it (the charge arrow, the crumb rings, the spill, the target in the middle) or on one
scoreboard above it. It is a toy-like evening kitchen: honey wood, a red and teal rug, chequered tiles,
low sun. You are pale and teal; Grit, the opponent, is dark and red with a frown.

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
| `ACCENT` | `#ffcf56` | The clock in its last ten seconds, "Go!", the kit's meters |
| `PLATE` | `rgba(29, 21, 18, 0.86)` | The ground under every word the game draws |
| `YOURS` | `#4fe0ca` | Your name, rounds, distance |
| `GRITS` | `#ff8a70` | Grit's name, rounds, distance |

Contrast computed from these values with the plate over the worst case, pure white: ink 11.1:1, accent
8.1:1, yours 7.3:1, Grit's 5.2:1. Over a darker scene each is higher.

Colour never carries meaning alone. The names are written beside the colours, rounds won are filled
circles and rounds to win are outlines, and the two vacuums also differ in shell (pale or dark) and brow.

World colours: vacuums in `src/game/vacuum.ts` (`YOUR_LOOK`, `GRIT_LOOK`), room and furniture in
`src/game/kitchen.ts`, table, tiles and cloth in `src/game/textures.ts`, crumbs and spill in
`src/game/props.ts`. Purple is used only for the spill, and the pale ring only for crumbs.

## Typography

One family, `Rubik, ui-sans-serif, system-ui, ...` (`FACE`). Rubik comes with the kit's stylesheet; the
game loads no font. Four sizes, all in `src/game/board.ts`:

| Role | Font | Used for |
| --- | --- | --- |
| `LABEL` | 700 14px | Names, tags, who is nearer the middle |
| `LINE` | 600 16px | The line under a card, distances |
| `CLOCK` | 800 28px | Seconds left |
| `CARD` | 800 40px | "Round 1", "Go!", "Your round" |

Sentence case throughout. The clock shows whole seconds down to ten, then tenths.

## Layout

`rooms()` in `src/game/board.ts` reads `kit.hud.layout()` every frame and returns two boxes: one for the
scoreboard, one for the table. `TableCamera` (`src/game/camera.ts`) then stands as close as it can with
the whole rim inside the table's box. No position is copied from the kit's stylesheet.

| Shape | Scoreboard | Table |
| --- | --- | --- |
| wide | 300 wide, top row, centred | Full width under the board |
| upright phone | 206 wide, under the objective and pause | Between the board and the kit's bottom pieces |
| short phone | 206 wide, in the top row | Between the meters and the Dash button |

Behind the menus `menuRoom()` puts the table beside the card, or above it on an upright phone, where the
two vacuums spar until Play is chosen. Gaps are 12px from the kit's pieces and 14px inside the board.

## Elevation & Depth

Flat plates, no shadows or borders, in the interface. Depth belongs to the world: one evening sun casts
the shadows, one lamp lights the table, one generated room is reflected by every surface, and fog darkens
what is far off. A light bloom picks out the light rings; it is off at low quality.

## Shapes

Plates are rounded: 14px for cards, 12px for the board, full pills for tags. The table repeats the same
circle: target, sensor line, rope, rim, rug.

## Components

- **Scoreboard** (`drawBoard`): names, two round markers each, the clock, and under it who is nearer the
  middle while a round is live.
- **Card** (`drawBoard`): one heading and at most one line. It moves to the half of the table the round
  was not decided in.
- **Name tag** (`drawBoard`): over each vacuum until 2.5 seconds into a round.
- **Measuring lines** (`drawBoard`): from the middle to each vacuum, when the clock decides.
- **Charge arrow** (`buildArrow`, `src/game/props.ts`): as long as the dash will go. Both vacuums have one.
- **Crumb pile and spill** (`buildCrumbs`, `buildSpill`): the spill is drawn from the same outline the
  physics uses, so what looks slippery is slippery.
- **Vacuum** (`buildVacuum`, `src/game/vacuum.ts`): a `Look` of shell, trim, light, belt and brow.
- **Dash button, meters, notice, pause**: the kit's own.

With "Reduce motion" on there is no camera shake, slow motion, shiver, pulsing or moving chevrons.

## Do's and Don'ts

- Do put every drawn word on `PLATE` and place it from `rooms()`.
- Do reuse the four type roles. A new read-out is a `LABEL` or a `LINE`.
- Do keep teal for the player and red for Grit, always with the name.
- Don't draw a menu, a button or a pause of the game's own; the kit has them.
- Don't move the table without moving its box: the camera follows the box.
- To add a read-out: extend `rooms()` with its box for all three shapes, take that room from the table's
  box, and draw it in `drawBoard`.

## Validation record

Run on the final source and the export in `dist/`, on Linux with headless Chromium and software WebGL.

**Build.** `npx tsc --noEmit`: no errors. `npm run build`: source check clean on 13 files, build succeeds.
`dist/` is that build's output, unedited, with relative URLs, and was tested from a `/preview/` subpath.

**Rules, without a browser.** A round nobody touches lasts exactly 30 seconds of play at 20, 30, 60 and 144
frames a second. Rolling outward for nine seconds stays on the table; a full dash outward from 2 units goes
over. A vacuum coasts 0.86 units in 0.6 s on dry wood and 2.43 on the spill, and rolls at 4.98 units a second
plain and 7.47 with crumbs. Scripted drivers with near-perfect aim, 90 matches a row:

| Driver | Easy | Medium | Hard |
| --- | --- | --- | --- |
| Does nothing | 0% | 0% | 0% |
| Always charging at Grit | 99% | 94% | 32% |
| Holds the middle, then rams | 99% | 68% | 6% |

These are matches won. They rank the levels; they are not a measure of what a person will win.

**In the browser.** At 1280x720, 390x844, 844x390 and 320x568: title, settings, controls, Play, steering,
charging, dashing, pause, resume, restart and quit, with keyboard, mouse, emulated touch and an emulated
controller, and once with reduced motion. Whole matches were played to both a win and a loss, then
rematched. No console errors (one warning: the kit asks for a shadow type
three has retired), no failed requests, no sideways scroll, progress never fell, and nothing was
drawn under the kit's pieces in the sampled frames.

**Better Interface review.**

| Domain | State | Notes |
| --- | --- | --- |
| Accessibility | Checked | Every action works by key; names back up colours; reduced motion honoured. The game is visual and has no text account of play for a screen reader. No screen reader was run. |
| Layout | Checked | Four sizes above. No other widths, and no native zoom. |
| Writing | Checked | Labels match actions. "Dash" is the word on the button, the meter and in the hints. |
| Typography | Checked | Four sizes, one family. |
| Colors | Checked | Ratios above are computed from declared values, not sampled from the screen. |
| UI | Checked | Kit buttons unchanged; the game adds none. |

Findings, all fixed: the lamp washed out the table and the pale vacuum (high, `kitchen.ts`,
`vacuum.ts`); on an upright phone the title card hid the vacuums (high, `menuRoom` in `board.ts`); the
measured distances were drawn on top of the vacuums (medium, `board.ts`); the result card could cover the
winner (medium, `board.ts`); crumbs could land on the spill (low, `table.ts`).

**Design probe** (`taste@1`): 14 of 16 checks pass. The probe could not take its screenshots from the
export at full frame rate under software WebGL, so it ran on a scratch copy whose frame clock was slowed;
its page and styles are the same. The two failures are in protected files:

- `share`: the platform's `index.html` has no favicon, description, `og:title` or `og:image`. The
  assignment forbids editing it, and the publisher rebuilds with its own copy. The kit sets the page title
  to "Vacuum Sumo" when it starts.
- `chrome`: the kit's title card has both a border and a shadow (`src/platform/shell.css`).

On a phone on its side the kit's menu buttons are 36px tall, under the 44px the guide prefers; also protected.

**Not checked.** WebKit and Safari (the browser would not start here: system libraries are missing); a
physical phone or controller; sound by ear (its level was measured and is not silent); the real frame
rate, since software WebGL says nothing about a graphics card. A frame is about 270 draw calls and 95,000
triangles.
