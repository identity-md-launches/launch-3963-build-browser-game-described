// Vacuum Sumo: two robot vacuums wrestle on a round kitchen table.
//
// This file joins the parts. The rules are in match.ts, the way a vacuum moves
// in vac.ts, crumbs and the spill in table.ts, the computer's driver in
// rival.ts. kitchen.ts, vacuum.ts, props.ts and textures.ts draw it, camera.ts
// frames it, board.ts writes the scoreboard, audio.ts makes every sound.
// marks.ts lights and marks the table, glass.ts is the glass the drink was in,
// effects.ts is the streaks, stars, paper and dust, crowd.ts the four that watch,
// music.ts the tune, and fuse.ts makes still parts cheap to draw.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions, RunSnapshot } from '../platform/kit/types';
import { createSound } from './audio';
import { ACCENT, CALLOUT_SECONDS, GRITS, INK, SURFACE, YOURS, describe, drawBoard, drawMenuShade, menuRoom, rooms, type Callout } from './board';
import { TableCamera } from './camera';
import { HitStars, LEVEL_LIGHT, Motes, Paper, Streak } from './effects';
import { buildGlass } from './glass';
import { buildKitchen, reflections } from './kitchen';
import { HitLight, ReachRing, RimGlow, Tracks } from './marks';
import { LAST_SECONDS, Match, RIVAL, ROUND_SECONDS, YOU, type MatchEvent, type RoundResult } from './match';
import { buildArrow, buildCrumbs, buildSpill, Bits } from './props';
import { Rival, type Level } from './rival';
import { BOOST_SECONDS, FLOOR, TABLE, fromMiddle, speedOf, type Drive } from './vac';
import { buildVacuum, GRIT_LOOK, YOUR_LOOK } from './vacuum';

const BISCUIT = new THREE.Color(0xd79a4c);
const DUST = new THREE.Color(0xcfc4b4);
const SPARK = new THREE.Color(0xffe39a);
const JUICE = new THREE.Color(0x8a2568);
const GLASS = new THREE.Color(0xd9f2f0);
const TEAL = new THREE.Color(0x4fe0ca);
const RED = new THREE.Color(0xff5a3c);
const YOUR_PAPER = [TEAL, new THREE.Color(0xfff3d6), new THREE.Color(0xffcf56), new THREE.Color(0x1f9c8c)];
const GRIT_PAPER = [RED, new THREE.Color(0x3a3236), new THREE.Color(0xe8d9bd)];
const YOUR_LIGHT = 0x5ff5de;
const GRIT_LIGHT = 0xff6a4d;
/** How long the closing shot stands behind the end screen before the two of them spar again. */
const CLOSING_SECONDS = 12;
/** A gap between two frames of play longer than this was a pause. */
const PAUSED_MS = 400;
/** How long a tip stays once the round is on. */
const TIP_SECONDS = 2.4;
const STILL: Drive = { x: 0, z: 0, trim: 0, charge: false };

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1b1512);
  const haze = new THREE.Fog(0x1b1512, 60, 130);
  scene.fog = haze;
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.36;
  kit.renderer.toneMappingExposure = 1;

  const eye = new TableCamera();
  const camera = eye.camera;
  const kitchen = buildKitchen(kit, scene);
  const models = [buildVacuum(kit, YOUR_LOOK), buildVacuum(kit, GRIT_LOOK)];
  for (const model of models) scene.add(model.group);
  const crumbs = buildCrumbs(kit, scene);
  const spill = buildSpill(kit, scene);
  const arrows = [buildArrow(kit, scene, YOUR_LIGHT), buildArrow(kit, scene, GRIT_LIGHT)];
  const glass = buildGlass(kit, scene);
  const tracks = new Tracks(kit, scene);
  const glows = [new RimGlow(kit, scene, YOUR_LIGHT), new RimGlow(kit, scene, GRIT_LIGHT)];
  const reaches = [new ReachRing(scene, 0x0b8f80), new ReachRing(scene, 0xb3200f)];
  const light = new HitLight(kit, scene);
  const bits = new Bits(kit, scene);
  const streaks = [new Streak(kit, scene, YOUR_LIGHT), new Streak(kit, scene, GRIT_LIGHT)];
  const stars = new HitStars(kit, scene);
  const paper = new Paper(kit, scene);
  const motes = new Motes(kit, scene);
  const { crowd } = kitchen;
  const sound = createSound(kit);

  const match = new Match(Math.random);
  const rival = new Rival(Math.random);
  // Behind the title the two of them spar on their own.
  const partner = new Rival(Math.random);
  const drive: Drive = { x: 0, z: 0, trim: 0, charge: false };
  let level: Level = 'easy';
  let sparring = false;
  /** False until the first round of a run has been announced. */
  let opened = true;
  let time = 0;
  let aiming = 0;
  let slowFor = 0;
  let trail = 0;
  let callout: Callout | null = null;
  let playedAt = 0;
  /** Which piles have been heard to land, and who had crumbs in the motor a frame ago. */
  const landed: boolean[] = [];
  const boosted: [boolean, boolean] = [false, false];
  /** Seconds the tip of this round still shows. */
  let tipFor = 0;
  /** The end screen may be up: the table keeps the place it has beside that card. */
  let closing = false;
  /** The last run's state, held from the end of its match until the next run starts. */
  let kept: RunSnapshot | null = null;

  const seats = (): void => {
    match.vacs[YOU].motor = 1;
    rival.begin(level, match.vacs[RIVAL]);
    if (sparring) partner.begin('medium', match.vacs[YOU]);
  };

  const tip = (input: InputState): string => {
    if (match.round === 0) {
      if (input.device === 'touch') return 'Drag on the left to steer. Hold Dash to charge, let go to ram.';
      return input.device === 'gamepad' ? 'Steer with the left stick. Hold A to charge, let go to ram.' : 'Steer with WASD or the arrows. Hold Space to charge, let go to ram.';
    }
    if (match.round === 1) return 'Crumbs speed you up, dash too. The spill has no grip.';
    return 'Charging leaves you open: a hit then throws you further.';
  };

  const roundLine = (result: RoundResult | undefined): string => {
    if (!result) return '';
    return result.how === 'time' ? 'On time' : `${Math.max(1, Math.round(ROUND_SECONDS - result.left))} s`;
  };

  const finish = (winner: number): void => {
    const [mine, theirs] = match.wins;
    const last = match.rounds[match.rounds.length - 1];
    const results = [{ label: 'Rounds', value: `${mine} to ${theirs}` }];
    match.rounds.forEach((result, i) => results.push({ label: `Round ${i + 1} ${result.winner === YOU ? 'won' : 'lost'}`, value: roundLine(result) }));
    results.push({ label: 'Rams landed', value: String(match.tally.rams) });
    if (results.length < 6) results.push({ label: 'Crumbs eaten', value: String(match.tally.crumbs) });
    const how = last ? `${describe(last)}. ` : '';
    kit.end({
      won: winner === YOU,
      title: winner === YOU ? 'The table is yours' : 'Grit keeps the table',
      reason: winner === YOU ? `${how}Grit wants a rematch: choose Play again.` : `${how}Choose Play again for a rematch.`,
      results,
    });
  };

  /** A few words at the spot. A hit speaks over crumbs or a slip, never the other way round. */
  const call = (text: string, color: string, x: number, z: number, minor = false): void => {
    if (minor && callout && callout.age < 0.6) return;
    callout = { text, color, x, z, age: 0 };
  };

  const goal = (): string => {
    const round = `Round ${match.round + 1}`;
    const result = match.rounds[match.round];
    if (match.stage === 'settled' && result) return result.winner === YOU ? `${round} to you` : `${round} to Grit`;
    if (match.stage !== 'live' || match.left > LAST_SECONDS) return `${round}: ram Grit off`;
    return match.leader === YOU ? `${round}: hold the middle` : `${round}: get to the middle`;
  };

  /** Everything that answers what just happened: sound, bits, the camera. Quiet while they spar behind the title. */
  const answer = (event: MatchEvent, input: InputState | null): void => {
    const { vacs, table } = match;
    const loud = input !== null;
    if (event.kind === 'round') {
      seats();
      spill.lay(table.spill);
      glass.lay(table.spill);
      tracks.clear();
      for (const streak of streaks) streak.clear();
      if (match.round === 0) paper.clear();
      callout = null;
      if (input) {
        sound.play('round');
        tipFor = match.readyFor + TIP_SECONDS;
        kit.hud.say(tip(input), tipFor);
      }
    } else if (event.kind === 'go') {
      bits.ring(0, 0.09, 0, 3.2, 0xffcf56);
      crowd.cheer(0.5);
      if (loud) sound.play('go');
    } else if (event.kind === 'tick') {
      if (loud) sound.play('tick');
    } else if (event.kind === 'dash') {
      const v = vacs[event.who];
      bits.throwFrom(v.x - Math.cos(v.heading), 0.12, v.z - Math.sin(v.heading), 6 + Math.round(event.power * 10), 2 + event.power * 3, 0.09, DUST, -v.vx * 0.12, -v.vz * 0.12);
      bits.ring(v.x, 0.07, v.z, 1.1 + event.power * 0.9, event.who === YOU ? YOUR_LIGHT : GRIT_LIGHT);
      light.flash(v.x, v.z, event.who === YOU ? YOUR_LIGHT : GRIT_LIGHT, event.power * 0.25);
      if (loud) sound.play('dash', event.power, v.x / TABLE);
    } else if (event.kind === 'full') {
      const v = vacs[event.who];
      bits.ring(v.x, 0.6, v.z, 1.5, event.who === YOU ? YOUR_LIGHT : GRIT_LIGHT);
      if (loud) sound.play('full', event.who === YOU ? 1 : 0.5, v.x / TABLE);
    } else if (event.kind === 'sputter') {
      const v = vacs[event.who];
      bits.throwFrom(v.x - Math.cos(v.heading) * 0.9, 0.12, v.z - Math.sin(v.heading) * 0.9, 4, 0.9, 0.06, DUST);
      if (event.who === YOU) call('Hold longer to dash', INK, v.x, v.z, true);
      if (loud) sound.play('sputter', 1, v.x / TABLE);
    } else if (event.kind === 'lead') {
      if (loud) sound.play('lead', event.who === YOU ? 1 : 0);
    } else if (event.kind === 'bump') {
      const { bump } = event;
      const strength = Math.min(1, bump.force / 17);
      if (bump.rammer >= 0) {
        bits.throwFrom(bump.x, 0.4, bump.z, 8 + Math.round(strength * 18), 3 + strength * 6, 0.08, SPARK);
        bits.ring(bump.x, 0.09, bump.z, 1.4 + strength * 2, bump.rammer === YOU ? 0x8ffbe9 : 0xff9a80);
        light.flash(bump.x, bump.z, bump.rammer === YOU ? YOUR_LIGHT : GRIT_LIGHT, strength);
        stars.burst(bump.x, bump.z, strength, bump.rammer === YOU ? YOUR_LIGHT : GRIT_LIGHT);
        crowd.cheer(strength);
        // A hard hit out near the edge takes the crowd's breath away.
        if (loud && fromMiddle(vacs[bump.rammer === YOU ? RIVAL : YOU]) > TABLE - 2.2) sound.play('gasp', 0.4 + strength * 0.6, bump.x / TABLE);
        if (bump.rammer === YOU) {
          const where = bump.caught ? 'Caught Grit charging' : bump.side === 'back' ? 'From behind' : bump.side === 'side' ? 'Side hit' : 'Head-on';
          call(`${where} +${event.points}`, YOURS, bump.x, bump.z);
        } else call(bump.caught ? 'Grit caught you charging' : bump.side === 'back' ? 'Grit hit you from behind' : bump.side === 'side' ? 'Grit hit your side' : 'Grit hit you head-on', GRITS, bump.x, bump.z);
        if (loud) { sound.play('ram', strength, bump.x / TABLE); eye.bump(strength * 0.75); }
      } else {
        bits.throwFrom(bump.x, 0.3, bump.z, 3 + Math.round(strength * 6), 1.6, 0.05, DUST);
        if (loud) sound.play('bump', strength, bump.x / TABLE);
      }
    } else if (event.kind === 'crumbs') {
      bits.throwFrom(event.x, 0.2, event.z, 14, 2, 0.12, BISCUIT, 0, 0, vacs[event.who]);
      bits.ring(event.x, 0.08, event.z, 1.8, 0xffd98a);
      light.flash(event.x, event.z, 0xffc864, 0.2);
      if (event.who === YOU) call('Faster', ACCENT, event.x, event.z, true);
      if (loud) sound.play('crumbs', 1, event.x / TABLE);
    } else if (event.kind === 'spill') {
      const v = vacs[event.who];
      bits.throwFrom(v.x, 0.08, v.z, 12, 2.6, 0.075, JUICE, v.vx * 0.3, v.vz * 0.3);
      bits.ring(v.x, 0.08, v.z, 1.5, 0xc964a4);
      if (event.who === YOU) call('No grip', INK, v.x, v.z, true);
      if (loud) sound.play('spill', 1, v.x / TABLE);
    } else if (event.kind === 'over') {
      const v = vacs[event.who];
      slowFor = kit.reducedMotion || !loud ? 0 : 0.55;
      const out = fromMiddle(v) || 1;
      const ex = (v.x / out) * (TABLE - 0.3);
      const ez = (v.z / out) * (TABLE - 0.3);
      bits.throwFrom(ex, 0.2, ez, 16, 3.4, 0.09, DUST, v.vx * 0.25, v.vz * 0.25);
      bits.ring(ex, 0.12, ez, 2, event.who === YOU ? GRIT_LIGHT : YOUR_LIGHT);
      if (loud) eye.watch(v.x, v.z);
      if (loud) sound.play('over', 1, v.x / TABLE);
    } else if (event.kind === 'crash') {
      const v = vacs[event.who];
      bits.throwFrom(v.x, FLOOR + 0.4, v.z, 26, 6, 0.13, DUST);
      bits.ring(v.x, FLOOR + 0.35, v.z, 3.4, 0xffe7c2);
      if (loud) { sound.play('crash', 1, v.x / TABLE); eye.bump(0.5); }
    } else if (event.kind === 'settled') {
      const { winner, how } = event.result;
      const v = vacs[winner];
      callout = null;
      if (loud) { tipFor = 0; kit.hud.say(''); }
      bits.throwFrom(v.x, 0.7, v.z, 22, 5, 0.1, winner === YOU ? TEAL : RED);
      bits.ring(v.x, 0.1, v.z, 2.6, winner === YOU ? YOUR_LIGHT : GRIT_LIGHT);
      crowd.salute();
      if (loud && winner === YOU) sound.play('applause', 0.6);
      if (loud && how === 'time') sound.play('time');
      if (loud) sound.play(winner === YOU ? 'won' : 'lost');
    } else if (event.kind === 'done') {
      const v = vacs[event.winner];
      bits.throwFrom(v.x, 0.8, v.z, 40, 7, 0.12, event.winner === YOU ? TEAL : RED);
      if (input) {
        paper.drop(event.winner === YOU ? 1 : 0.35, event.winner === YOU ? YOUR_PAPER : GRIT_PAPER);
        crowd.salute();
        sound.play('applause', event.winner === YOU ? 1 : 0.4);
        closing = true; sound.play(event.winner === YOU ? 'matchWon' : 'matchLost');
        finish(event.winner);
      }
    }
  };

  const advance = (dt: number, yours: Drive, input: InputState | null): void => {
    const [me, them] = match.vacs;
    const theirs = match.stage === 'live' ? rival.steer(dt, them, me, match.table, match.left) : STILL;
    const slow = slowFor > 0 ? 0.35 : 1;
    slowFor = Math.max(0, slowFor - dt);
    match.advance(dt, yours, theirs, slow);
    // Copied: a round that opens inside an answer adds to the list.
    for (const event of match.events.slice()) answer(event, input);
  };

  const floorAt = (x: number, z: number): number => (Math.hypot(x, z) < TABLE ? 0 : FLOOR + 0.25);

  /** Everything that moves whether or not a run is being played. */
  const show = (dt: number, playing: boolean): void => {
    time += dt;
    haze.near = eye.distance + 26;
    haze.far = eye.distance + 96;
    const [a, b] = match.vacs;
    models[0].update(dt, a, b, time);
    models[1].update(dt, b, a, time);
    arrows[0].update(a, dt);
    arrows[1].update(b, dt);
    crumbs.update(match.table.piles, time);
    spill.update(time);
    const rolled = glass.update(dt, match.vacs);
    if (rolled) bits.throwFrom(glass.x, rolled === 'fell' ? FLOOR + 0.3 : 0.4, glass.z, rolled === 'fell' ? 14 : 5, rolled === 'fell' ? 3 : 1.6, 0.06, GLASS);
    if (rolled && playing) sound.play('clink', rolled === 'fell' ? 1 : 0.7, glass.x / TABLE);
    tracks.update(dt, match.vacs);
    light.update(dt);
    stars.update(dt);
    paper.update(dt);
    motes.update(time);
    streaks[0].update(dt, a);
    streaks[1].update(dt, b);
    // The crowd watches the one in trouble, or the space between the two.
    const watched = a.off ? a : b.off ? b : null;
    crowd.update(dt, time, watched ? watched.x : (a.x + b.x) / 2, watched ? watched.z : (a.z + b.z) / 2);
    match.table.piles.forEach((pile, i) => {
      const down = pile.live && pile.age >= 0.35;
      if (down && landed[i] === false) {
        bits.throwFrom(pile.x, 0.1, pile.z, 6, 1.3, 0.05, BISCUIT);
        bits.ring(pile.x, 0.05, pile.z, 1.1, 0xffe2a4);
        if (playing) sound.play('patter', 1, pile.x / TABLE);
      }
      landed[i] = down;
    });
    for (const who of [YOU, RIVAL]) {
      const v = match.vacs[who];
      const fast = v.boost > 0;
      if (boosted[who] && !fast && !v.off && match.stage === 'live') {
        bits.ring(v.x, 0.1, v.z, 0.9, 0xd8b98a);
        if (playing && who === YOU) sound.play('spent', 1, v.x / TABLE);
      }
      boosted[who] = fast;
    }
    const live = match.stage === 'live';
    glows[0].update(dt, a, live, time);
    glows[1].update(dt, b, live, time);
    const last = playing && live && match.left <= LAST_SECONDS;
    reaches[0].update(dt, a, last, match.leader === YOU);
    reaches[1].update(dt, b, last, match.leader === RIVAL);
    kitchen.update(time);
    trail -= dt;
    if (trail <= 0) {
      trail = 0.045;
      for (const v of match.vacs) if (v.boost > 0 && !v.off && speedOf(v) > 2) {
        bits.throwFrom(v.x - Math.cos(v.heading) * 0.95, 0.15, v.z - Math.sin(v.heading) * 0.95, 1, 0.7, 0.08, BISCUIT);
      }
    }
    bits.update(dt, floorAt);
    const edge = playing && live && !a.off && fromMiddle(a) > TABLE - 0.95;
    sound.update(dt, { vacs: match.vacs, playing, round: match.round, hurry: last, edge });
  };

  // ---- drawing, with a soft glow on what is bright ---------------------------------
  let composer: EffectComposer | null = null;
  let passes: (RenderPass | ShaderPass | UnrealBloomPass | OutputPass)[] = [];
  let composedAt = '';
  /** The quality and the renderer's pixel ratio the composer was made for: a change of either makes it again. */
  let composedFor = '';
  let composedRatio = 1;
  let shadedFor = kit.quality;
  const buffer = new THREE.Vector2();
  const unmake = (): void => {
    if (!composer) return;
    for (const pass of passes) pass.dispose();
    composer.dispose();
    composer = null;
    passes = [];
    composedAt = '';
  };
  const render = (renderer: THREE.WebGLRenderer): void => {
    if (kit.quality !== shadedFor) { shadedFor = kit.quality; kitchen.shade(kit.quality); }
    if (kit.quality === 'low') { unmake(); renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(buffer);
    const ratio = renderer.getPixelRatio();
    const made = `${kit.quality}@${ratio}`;
    if (made !== composedFor) { unmake(); composedFor = made; }
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(buffer.x, buffer.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      // The composer multiplies every size it is given by this ratio; it is divided out below.
      composedRatio = ratio;
      passes = [new RenderPass(scene, camera), new ShaderPass(LEVEL_LIGHT), new UnrealBloomPass(new THREE.Vector2(buffer.x / 2, buffer.y / 2), 0.26, 0.4, 1.15), new OutputPass()];
      for (const pass of passes) composer.addPass(pass);
    }
    const key = `${buffer.x}x${buffer.y}`;
    if (key !== composedAt) {
      composedAt = key;
      composer.setSize(buffer.x / composedRatio, buffer.y / composedRatio);
      // A division by the ratio does not always multiply back to a whole pixel: the targets and passes take the exact buffer size.
      composer.renderTarget1.setSize(buffer.x, buffer.y);
      composer.renderTarget2.setSize(buffer.x, buffer.y);
      for (const pass of passes) pass.setSize(buffer.x, buffer.y);
    }
    composer.render();
  };

  const spar = (): void => {
    sparring = true;
    callout = null;
    level = 'medium';
    match.begin();
    for (const event of match.events.slice()) answer(event, null);
  };
  spar();

  return {
    scene,
    camera,
    render,
    resize() { eye.resized(); },
    start(options: RunOptions) {
      sparring = false;
      closing = false;
      kept = null;
      callout = null;
      playedAt = performance.now();
      // The table takes its place at once, so that nothing drawn over it has to travel.
      eye.resized();
      level = options.rival === 'hard' ? 'hard' : options.rival === 'medium' ? 'medium' : 'easy';
      aiming = 0;
      slowFor = 0;
      for (const arrow of arrows) arrow.hide();
      match.begin();
      opened = false;
    },
    update(dt, input) {
      // Coming back from a pause every key is up, and a charge that was held would fire by itself. A slow
      // frame with the button still down is no pause: the charge is kept.
      const now = performance.now();
      const holding = input.held('jump') || input.held('primary') || input.held('dash');
      if (now - playedAt > PAUSED_MS && !holding) match.dropCharge();
      playedAt = now;
      // The first round's opening is answered here, once the kit's display is up and the device is known.
      if (!opened) { opened = true; answer({ kind: 'round', round: 0 }, input); }

      // Up on the screen is away from the player, which is minus z on the table.
      drive.x = input.move.x;
      drive.z = -input.move.y;
      drive.trim = 0;
      drive.charge = holding;
      // While charging, the mouse, the right stick or a drag turns the aim finely, and the wheels follow the nose.
      const me = match.vacs[YOU];
      aiming = Math.max(0, aiming - dt);
      if (me.charging && Math.abs(input.look.x) > 0.0008) aiming = 0.35;
      if (me.charging && aiming > 0) {
        const push = Math.hypot(drive.x, drive.z);
        drive.trim = input.look.x;
        drive.x = Math.cos(me.heading) * push;
        drive.z = Math.sin(me.heading) * push;
      }
      advance(dt, drive, input);

      kit.hud.objective(goal());
      kit.hud.counter('score', 'Score', String(match.score));
      kit.hud.meter('dash', 'Dash', me.charging ? me.charge : 0);
      tipFor = Math.max(0, tipFor - dt);
      if (callout) { callout.age += dt; if (callout.age >= CALLOUT_SECONDS) callout = null; }
      kit.hud.meter('boost', 'Crumb boost', me.boost / BOOST_SECONDS);
      const place = rooms(kit.hud.layout());
      eye.update(dt, place.table, kit.hud.layout().width, kit.hud.layout().height, kit.reducedMotion);
      show(dt, true);
      camera.updateMatrixWorld();
      if (match.stage !== 'done') drawBoard(kit.hud.canvas, place, match, camera, callout, tipFor > 0 ? kit.hud.layout().say : null, kit.reducedMotion);
    },
    idle(dt) {
      // After a match the closing shot stays a while: the winner turning on the table, the other on the floor.
      if (match.stage !== 'done' || sparring || match.since > CLOSING_SECONDS) {
        if (!sparring || match.stage === 'done') spar();
        const [me, them] = match.vacs;
        advance(dt, match.stage === 'live' ? partner.steer(dt, me, them, match.table, match.left) : STILL, null);
      } else {
        match.advance(dt, STILL, STILL);
      }
      const layout = kit.hud.layout();
      eye.update(dt, menuRoom(layout, !closing), layout.width, layout.height, true);
      show(dt, false);
      drawMenuShade(kit.hud.canvas, layout);
    },
    snapshot() {
      // Once a match is over its result stands, while the two spar again behind the end screen.
      if (kept) return kept;
      const [me, them] = match.vacs;
      const shot: RunSnapshot = {
        score: match.score,
        progress: sparring ? 0 : match.progress,
        health: 1,
        stats: {
          round: match.round + 1,
          roundsWon: match.wins[YOU],
          roundsLost: match.wins[RIVAL],
          secondsLeft: Math.round(match.left * 100) / 100,
          fromMiddle: Math.round(fromMiddle(me) * 100) / 100,
          rivalFromMiddle: Math.round(fromMiddle(them) * 100) / 100,
          speed: Math.round(speedOf(me) * 100) / 100,
          charge: Math.round(me.charge * 100) / 100,
          boost: Math.round(me.boost * 100) / 100,
          grip: Math.round(me.grip * 100) / 100,
          rams: match.tally.rams,
          rivalX: Math.round(them.x * 100) / 100,
          rivalZ: Math.round(them.z * 100) / 100,
          x: Math.round(me.x * 100) / 100,
          z: Math.round(me.z * 100) / 100,
        },
      };
      if (closing) kept = shot;
      return shot;
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Vacuum Sumo',
  tagline: 'Two robot vacuums. One table.',
  briefing: 'Charge a dash and ram Grit, the dark vacuum, off the kitchen table. If nobody falls in 30 seconds, whoever is nearer the middle wins the round. Best of three.',
  theme: { accent: ACCENT, ink: INK, surface: SURFACE },
  actions: { jump: 'Dash' },
  options: [{ id: 'rival', label: 'Opponent', choices: [{ id: 'easy', label: 'Easy' }, { id: 'medium', label: 'Medium' }, { id: 'hard', label: 'Hard' }] }],
  setup,
};
