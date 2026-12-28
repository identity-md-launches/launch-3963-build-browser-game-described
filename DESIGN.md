# Vacuum Sumo: design as built

Two robot vacuums wrestle on a round kitchen table, seen from above. This file describes the look and
the on-screen parts of the game in `src/game` as they are now, and ends with the record of what was
checked. Installing, previewing and rebuilding are in [README.md](README.md).

## Overview

The scene is the interface. A warm wooden table fills the view, and everything a player needs is
either on it (the charge arrow, the crumb rings, the spill and its tipped glass, the lit rim, the target in
the middle) or on one scoreboard above it. It is a toy-like evening kitchen: honey wood, a red and teal rug, chequered tiles,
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
`src/game/kitchen.ts`, table, tiles and cloth in `src/game/textures.ts`, crumbs and spill in
`src/game/props.ts`. Purple is used only for the spill, and the pale ring only for crumbs.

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
what is far off. A light bloom picks out the light rings; it is off at low quality.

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
- **Glass** (`buildGlass`, `src/game/glass.ts`): lies by the spill and can be knocked off. It never slows a vacuum.
- **Crumb pile and spill** (`buildCrumbs`, `buildSpill`): the spill is drawn from the same outline the
  physics uses, so what looks slippery is slippery.
- **Vacuum** (`buildVacuum`, `src/game/vacuum.ts`): a `Look` of shell, trim, light, belt and brow.
- **Dash button, objective, meters, score, notice, pause**: the kit's own. The objective always names the round and
  what to do now: ram Grit off, then in the last ten seconds hold the middle or get nearer to it.

With "Reduce motion" on there is no camera shake, slow motion, hit light, shiver, pulsing, rising
callout or moving chevrons.

## Do's and Don'ts

- Do put every drawn word on `PLATE` and place it from `rooms()`.
- Do reuse the four type roles. A new read-out is a `LABEL` or a `LINE`.
- Do keep teal for the player and red for Grit, always with the name.
- Don't draw a menu, a button or a pause of the game's own; the kit has them.
- Don't move the table without moving its box: the camera follows the box.
- Do draw a new word over the table through `plate()` and ask `roomFor()` first.
- To add a read-out: extend `rooms()` with its box for all three shapes, take that room from the table's
  box, and draw it in `drawBoard`.

## Rules of play, for tuning

- A match is three rounds at most, first to two (`src/game/match.ts`). A round is exactly 30 seconds of play or ends
  when one is off. The clock decides by distance from the middle.
- `SETTINGS` in `src/game/table.ts` lays each round: the spill grows and comes nearer the middle, crumbs fall faster.
- Crumbs give 1.5 times the rolling speed and 1.15 times the dash for 3.2 seconds.
- A hit while the other charges throws it up to 1.5 times as far. A vacuum just hit, or in the first three seconds of
  a round, takes 0.58 of a hit, so no one is juggled off the table (`planted`, `src/game/vac.ts`).
- The three opponents are rows of `SKILLS` in `src/game/rival.ts`. All obey the player's rules.

## Validation record

Stage 2, run on Linux with headless Chromium and software WebGL.

**Build.** `npx tsc --noEmit`: no errors. `npm run build`: source check clean on 15 files, build succeeds. `dist/` is
that output, unedited, with relative URLs, tested from a `/preview/` subpath.

**Rules, without a browser.** A round nobody touches lasts exactly 30 seconds of play at 20, 30, 60 and 144 frames a
second. Nine seconds of rolling outward stays on the table (7.10 of 7.5). Scripted drivers with a person's delay and
aim error, 300 matches a cell, matches won:

| Driver | Easy | Medium | Hard |
| --- | --- | --- | --- |
| Does nothing (60 matches) | 0% | 0% | 0% |
| Only sits in the middle | 49% | 17% | 7% |
| Rams without stopping | 69% | 47% | 49% |
| Picks its moment, slow hands | 73% | 50% | 30% |
| Picks its moment, quick hands | 93% | 76% | 46% |

A match takes about a minute and two in five or more go to a third round for the slower drivers. 5% to 10% of their
rounds end within five seconds. These rank the levels; they are not a measure of what a person will win.

**In the browser.** A virtual clock steps the game, so results do not depend on this machine's speed. On the
production export at 844x390: live play 2.6 seconds after Play; Space, F, Shift and the touch Dash button charge and
dash; keyboard and touch pause; restart; a player who does nothing loses and reaches the end screen; the end screen
stays up while the two spar; Play again, Title and quitting mid-match all lead on. 16 of 16 pass. Whole matches were
played by script to wins and to losses at 1280x720, 390x844, 667x375 and 320x568, some on a test build that differs only
in not drawing unseen frames, once with reduced motion. No console errors (one warning: the kit asks for a shadow
type three has retired), no failed requests, progress never fell. In every third frame each plate the game draws
was compared with the kit's pieces, the view and the other plates: no overlaps in the final runs. Sound was running
and not silent.

**Better Interface review.**

| Domain | State | Notes |
| --- | --- | --- |
| Accessibility | Checked | Every action works by key; words back up colours; reduced motion honoured. The game is visual and has no text account of play for a screen reader. No screen reader was run. |
| Layout | Checked | Five sizes above. No other widths, and no native zoom. |
| Writing | Checked | Callouts say who hit whom. "Dash" is the word on the button, the meter and in the hints. |
| Typography | Checked | Four sizes, one family. |
| Colors | Checked | Ratios above are computed from declared values, not sampled from the screen. |
| UI | Checked | Kit buttons unchanged; the game adds none. |

Findings of this stage, all fixed:

- High, `vac.ts` `collide`: a dash that connected just after its burst did not count as a ram.
- High, `vac.ts` `planted`: quick hits in a row could win a round in two seconds.
- High, `index.ts` `update`: pausing while charging fired a dash on return. The charge is now dropped.
- Medium, `board.ts` `drawCard`: the round card hid both vacuums at 320 wide, and covered name tags or the tip.
- Medium, `board.ts` `drawBoard`: a callout could cover the player's vacuum; "Grit: caught charging" did not say who
  was hit; the lead line lost contrast as it lit up.
- Medium, `marks.ts` `HitLight`: the hit light washed out the pale vacuum.
- Low, `index.ts` `finish`: round results wrapped on the end screen of a small phone on its side.

**Design probe** (`taste@1`): 14 of 16 checks pass, before the last change to the lead line's colour. It ran on a
scratch copy whose frame clock stops after the title is drawn, because software WebGL left no time for its screenshots;
page and styles are the same. The two failures are in protected files:

- `share`: the platform's `index.html` has no favicon, description, `og:title` or `og:image`. The assignment forbids
  editing it and the publisher rebuilds with its own copy. The kit sets the page title to "Vacuum Sumo" on start.
- `chrome`: the kit's title card has both a border and a shadow (`src/platform/shell.css`).

On a phone on its side the kit's menu buttons are 36px tall, under the 44px the guide prefers; also protected. The
rematch button is the kit's own, so it reads "Play again"; the end screen's text calls it a rematch.

**Not checked.** WebKit and Safari; a physical phone or controller; play by a person; sound by ear; the real frame rate,
since software WebGL says nothing about a graphics card. A frame is about 270 to 295 draw calls and 100,000 triangles.
