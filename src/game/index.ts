// Vacuum Sumo: two robot vacuums wrestle on a round kitchen table.
//
// This file joins the parts. The rules are in match.ts, the way a vacuum moves
// in vac.ts, crumbs and the spill in table.ts, the computer's driver in
// rival.ts. kitchen.ts, vacuum.ts, props.ts and textures.ts draw it, camera.ts
// frames it, board.ts writes the scoreboard, audio.ts makes every sound.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { ACCENT, INK, SURFACE, describe, drawBoard, drawMenuShade, menuRoom, rooms } from './board';
import { TableCamera } from './camera';
import { buildKitchen, reflections } from './kitchen';
import { Match, RIVAL, YOU, type MatchEvent, type RoundResult } from './match';
import { buildArrow, buildCrumbs, buildSpill, Bits } from './props';
import { Rival, type Level } from './rival';
import { BOOST_SECONDS, FLOOR, TABLE, fromMiddle, speedOf, type Drive } from './vac';
import { buildVacuum, GRIT_LOOK, YOUR_LOOK } from './vacuum';

const BISCUIT = new THREE.Color(0xd79a4c);
const DUST = new THREE.Color(0xcfc4b4);
const SPARK = new THREE.Color(0xffe39a);
const JUICE = new THREE.Color(0x8a2568);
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
  const arrows = [buildArrow(kit, scene, 0x5ff5de), buildArrow(kit, scene, 0xff6a4d)];
  const bits = new Bits(kit, scene);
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

  const seats = (): void => {
    match.vacs[YOU].motor = 1;
    rival.begin(level, match.vacs[RIVAL]);
    if (sparring) partner.begin('medium', match.vacs[YOU]);
  };

  const tip = (input: InputState): string => {
    if (match.round === 0) {
      if (input.device === 'touch') return 'Drag on the left to steer. Hold Dash to charge, let go to ram.';
      return input.device === 'gamepad' ? 'Hold A to charge, let go to ram.' : 'Hold Space to charge, let go to ram.';
    }
    if (match.round === 1) return 'Crumbs make you faster. The spill has no grip.';
    return 'A long charge hits harder but turns slower. Aim first.';
  };

  const roundLine = (result: RoundResult | undefined): string => {
    if (!result) return '';
    const who = result.winner === YOU ? 'Won' : 'Lost';
    if (result.how === 'time') return `${who} on the clock`;
    return result.how === 'push' ? `${who} by a ram, ${(30 - result.left).toFixed(1)} s` : `${who} by a slip, ${(30 - result.left).toFixed(1)} s`;
  };

  const finish = (winner: number): void => {
    const [mine, theirs] = match.wins;
    const last = match.rounds[match.rounds.length - 1];
    const results = [{ label: 'Rounds', value: `${mine} to ${theirs}` }];
    match.rounds.forEach((result, i) => results.push({ label: `Round ${i + 1}`, value: roundLine(result) }));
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

  /** Everything that answers what just happened: sound, bits, the camera. Quiet while they spar behind the title. */
  const answer = (event: MatchEvent, input: InputState | null): void => {
    const { vacs, table } = match;
    const loud = input !== null;
    if (event.kind === 'round') {
      seats();
      spill.lay(table.spill);
      if (input) {
        sound.play('round');
        kit.hud.objective(`Round ${event.round + 1} of 3`);
        kit.hud.say(tip(input), match.readyFor + 2.4);
      }
    } else if (event.kind === 'go') {
      if (loud) sound.play('go');
    } else if (event.kind === 'tick') {
      if (loud) sound.play('tick');
    } else if (event.kind === 'dash') {
      const v = vacs[event.who];
      bits.throwFrom(v.x - Math.cos(v.heading), 0.12, v.z - Math.sin(v.heading), 6 + Math.round(event.power * 10), 2 + event.power * 3, 0.09, DUST, -v.vx * 0.12, -v.vz * 0.12);
      if (loud) sound.play('dash', event.power, v.x / TABLE);
    } else if (event.kind === 'bump') {
      const { bump } = event;
      const strength = Math.min(1, bump.force / 17);
      if (bump.rammer >= 0) {
        bits.throwFrom(bump.x, 0.4, bump.z, 8 + Math.round(strength * 18), 3 + strength * 6, 0.08, SPARK);
        bits.ring(bump.x, 0.09, bump.z, 1.4 + strength * 2, bump.rammer === YOU ? 0x8ffbe9 : 0xff9a80);
        if (loud) { sound.play('ram', strength, bump.x / TABLE); eye.bump(strength * 0.75); }
      } else if (loud) sound.play('bump', strength, bump.x / TABLE);
    } else if (event.kind === 'crumbs') {
      bits.throwFrom(event.x, 0.2, event.z, 14, 2, 0.12, BISCUIT, 0, 0, vacs[event.who]);
      bits.ring(event.x, 0.08, event.z, 1.8, 0xffd98a);
      if (loud) sound.play('crumbs', 1, event.x / TABLE);
    } else if (event.kind === 'spill') {
      const v = vacs[event.who];
      bits.throwFrom(v.x, 0.08, v.z, 9, 2.4, 0.07, JUICE, v.vx * 0.3, v.vz * 0.3);
      if (loud) sound.play('spill', 1, v.x / TABLE);
    } else if (event.kind === 'over') {
      slowFor = kit.reducedMotion || !loud ? 0 : 0.55;
      if (loud) sound.play('over', 1, vacs[event.who].x / TABLE);
    } else if (event.kind === 'crash') {
      const v = vacs[event.who];
      bits.throwFrom(v.x, FLOOR + 0.4, v.z, 26, 6, 0.13, DUST);
      bits.ring(v.x, FLOOR + 0.35, v.z, 3.4, 0xffe7c2);
      if (loud) { sound.play('crash', 1, v.x / TABLE); eye.bump(0.5); }
    } else if (event.kind === 'settled') {
      if (loud) sound.play(event.result.winner === YOU ? 'won' : 'lost');
    } else if (event.kind === 'done') {
      if (input) { sound.play(event.winner === YOU ? 'matchWon' : 'matchLost'); finish(event.winner); }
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
    kitchen.update(time);
    trail -= dt;
    if (trail <= 0) {
      trail = 0.045;
      for (const v of match.vacs) if (v.boost > 0 && !v.off && speedOf(v) > 2) {
        bits.throwFrom(v.x - Math.cos(v.heading) * 0.95, 0.15, v.z - Math.sin(v.heading) * 0.95, 1, 0.7, 0.08, BISCUIT);
      }
    }
    bits.update(dt, floorAt);
    const edge = playing && match.stage === 'live' && !a.off && fromMiddle(a) > TABLE - 0.95;
    sound.update(dt, { vacs: match.vacs, playing, hurry: playing && match.stage === 'live' && match.left <= 10, edge });
  };

  // ---- drawing, with a soft glow on what is bright ---------------------------------
  let composer: EffectComposer | null = null;
  let composedAt = '';
  const buffer = new THREE.Vector2();
  const render = (renderer: THREE.WebGLRenderer): void => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(buffer);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(buffer.x, buffer.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(buffer.x / 2, buffer.y / 2), 0.26, 0.4, 1.15));
      composer.addPass(new OutputPass());
    }
    const key = `${buffer.x}x${buffer.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(buffer.x, buffer.y); }
    composer.render();
  };

  const spar = (): void => {
    sparring = true;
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
      level = options.rival === 'hard' ? 'hard' : options.rival === 'medium' ? 'medium' : 'easy';
      aiming = 0;
      slowFor = 0;
      for (const arrow of arrows) arrow.hide();
      match.begin();
      opened = false;
    },
    update(dt, input) {
      // The first round's opening is answered here, once the kit's display is up and the device is known.
      if (!opened) { opened = true; answer({ kind: 'round', round: 0 }, input); }

      // Up on the screen is away from the player, which is minus z on the table.
      drive.x = input.move.x;
      drive.z = -input.move.y;
      drive.trim = 0;
      drive.charge = input.held('jump') || input.held('primary') || input.held('dash');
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

      kit.hud.meter('dash', 'Dash', me.charging ? me.charge : 0);
      kit.hud.meter('boost', 'Crumb boost', me.boost / BOOST_SECONDS);
      const place = rooms(kit.hud.layout());
      eye.update(dt, place.table, kit.hud.layout().width, kit.hud.layout().height, kit.reducedMotion);
      show(dt, true);
      camera.updateMatrixWorld();
      if (match.stage !== 'done') drawBoard(kit.hud.canvas, place, match, camera);
    },
    idle(dt) {
      // After a match the closing shot stays: the winner turning on the table, the other on the floor.
      if (match.stage !== 'done' || sparring) {
        if (!sparring || match.stage === 'done') spar();
        const [me, them] = match.vacs;
        advance(dt, match.stage === 'live' ? partner.steer(dt, me, them, match.table, match.left) : STILL, null);
      } else {
        match.advance(dt, STILL, STILL);
      }
      const layout = kit.hud.layout();
      eye.update(dt, menuRoom(layout, sparring), layout.width, layout.height, true);
      show(dt, false);
      drawMenuShade(kit.hud.canvas, layout);
    },
    snapshot() {
      const [me, them] = match.vacs;
      return {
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
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Vacuum Sumo',
  tagline: 'Two robot vacuums. One kitchen table.',
  briefing: 'Ram Grit, the dark vacuum, off the table. After 30 seconds, whoever is nearer the middle takes the round. Win two rounds out of three.',
  theme: { accent: ACCENT, ink: INK, surface: SURFACE },
  actions: { jump: 'Dash' },
  options: [{ id: 'rival', label: 'Opponent', choices: [{ id: 'easy', label: 'Easy' }, { id: 'medium', label: 'Medium' }, { id: 'hard', label: 'Hard' }] }],
  setup,
};
