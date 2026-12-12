// Ricks-Clips camera grammar for 09_yellow_light:
// 10 continuous takes (~5.2 s ASL), 3 moves per take (~1.6 s cadence), tight 38-46 deg cinema close-ups,
// push-ins landing on narration words, pullpush reveals, hidden whip pan, and silky jitter (<0.8 px).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  signal: [[2.2, 2.75, 8.05], [0.35, 0.65, 0.35]],
  oldSignal: [[-20.8, 2.75, 8.05], [0.35, 0.55, 0.35]],
  protoSignal: [[12.46, 1.25, -0.34], [0.35, 0.65, 0.35]],
  rug: [[0.45, 0.05, 6.45], [0.6, 0.08, 0.35]],
  clockFace: [[10.6, 3.2, 7.75], [0.48, 0.65, 0.4]],
  patent: [[2.85, 1.15, 7.2], [0.45, 0.55, 0.35]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Open tight MCU on proud Garrett Morgan, pullpush reveal up to glowing yellow corner signal, arc onto fuming shopper2',
    keys: [
      K(R.hook, 'magee', 'MCU', -8, 4.6, 40, {settle: [0.05, 0.35], push: 1.07}),
      K(T('hook', 'yellow'), ['magee', 'prop:signal', 'shopper2'], 'MS', -10, 6.8, 48, {move: 'pullpush', dur: 1.25, bump: 0.08, smooth: 8, push: 1.06}),
      K(T('hook', 'hated'), 'shopper2', 'MCU', 18, 4.8, 40, {move: 'arc', dur: 1.25, smooth: 8, push: 1.07}),
    ],
  },
  {
    name: 'chaos',
    why: 'Tight MCU on frantic cop, pullpush reveal to old 2-light signal snapping green->red, arc wide down Euclid Ave as cars speed past',
    keys: [
      K(R.chaos, 'cop', 'MCU', -46, 5, 40, {settle: [0.05, 0.35], push: 1.06}),
      K(T('chaos', 'green'), ['cop', 'prop:oldSignal'], 'MS', -50, 6, 48, {move: 'pullpush', dur: 1.20, bump: 0.08, smooth: 8, push: 1.05}),
      K(T('chaos', 'speeding'), ['cop', 'grandma', 'car:0'], 'FS', -58, 9, 54, {move: 'arc', dur: 1.20, smooth: 8, push: 1.05}),
    ],
  },
  {
    name: 'crash',
    why: 'Three-step escalation outside Rialto: start tight MCU on outraged first driver, dolly onto panicked second driver, pullpush wide to 3 drivers & cars',
    keys: [
      K(R.crash, 'banker', 'MCU', 20, 5, 40, {settle: [0.05, 0.35], push: 1.06}),
      K(T('crash', 'another.'), 'rancher', 'MCU', 66, 5, 42, {move: 'dolly', dur: 1.32, smooth: 12, push: 1.06}),
      K(T('crash', 'three'), ['banker', 'rancher', 'woman', 'car:0', 'car:1'], 'FS', 64, 8.5, 60, {move: 'pullpush', dur: 1.30, bump: 0.06, smooth: 10, push: 1.05, occOK: true}),
    ],
  },
  {
    name: 'turn',
    why: 'Workshop practical lamp: start tight CU on Garrett Morgan, pullpush inside room as lightbulb pops & amber arm ignites, arc onto prototype',
    keys: [
      K(R.turn, 'magee', 'CU', -8, 5, 40, {settle: [0.05, 0.35], push: 1.07}),
      K(T('turn', 'wired'), ['magee', 'prop:protoSignal'], 'MS', 8, 9, 54, {move: 'pullpush', dur: 1.25, bump: 0.08, smooth: 10, push: 1.06}),
      K(T('turn', 'amber'), ['magee', 'prop:protoSignal'], 'MCU', 12, 6.5, 45, {move: 'arc', dur: 1.18, smooth: 8, push: 1.07}),
    ],
  },
  {
    name: 'analogy',
    why: 'Tight MCU on Morgan explaining, dolly down onto crimson runner rug & skidding paperboy, arc tight to shocked paperboy CU',
    keys: [
      K(R.analogy, 'magee', 'MCU', 12, 5, 40, {settle: [0.05, 0.35], push: 1.06}),
      K(T('analogy', 'pulling'), ['magee', 'prop:rug', 'paperboy'], 'MS', 4, 10, 46, {move: 'dolly', dur: 1.15, smooth: 8, push: 1.06}),
      K(T('analogy', 'freezes'), 'paperboy', 'CU', -10, 6, 39, {move: 'arc', dur: 1.10, smooth: 8, push: 1.07}),
    ],
  },
  {
    name: 'mock',
    why: 'Tight CU on scoffing driver, hidden whip pan onto yelling woman, pullpush wide to deflated Morgan under signal',
    keys: [
      K(R.mock, 'shopper2', 'MCU', -18, 4, 40, {push: 1.07}),
      K(T('mock', 'while'), 'woman', 'MCU', 12, 4, 42, {move: 'whip', dur: 0.36, blur: 6, push: 1.07}),
      K(T('mock', 'yelled,'), ['shopper2', 'prop:signal', 'woman', 'magee'], 'FS', 0, 9, 54, {move: 'pullpush', dur: 0.92, bump: 0.05, smooth: 8, push: 1.05}),
    ],
  },
  {
    name: 'worry',
    why: 'Golden-hour countdown: tight CU on worried Morgan, pullpush up to 5 oclock StreetClock, dolly back onto slumped Morgan CU',
    keys: [
      K(R.worry, 'magee', 'CU', 10, 5, 39, {settle: [0.05, 0.35], push: 1.06}),
      K(T('worry', 'five'), ['magee', 'prop:clockFace'], 'MS', 6, 7, 48, {move: 'pullpush', dur: 1.20, bump: 0.08, smooth: 8, push: 1.05}),
      K(T('worry', 'delay'), 'magee', 'CU', -8, 5, 39, {move: 'dolly', dur: 1.18, smooth: 8, push: 1.07}),
    ],
  },
  {
    name: 'test',
    why: '4:55 PM clutch save: track banker car approaching corner, push tight onto signal turning amber MCU, pullpush wide as cross traffic clears',
    keys: [
      K(R.test, ['car:0', 'prop:signal', 'cop', 'magee'], 'MS', 64, 7.5, 54, {settle: [0.05, 0.35], push: 1.06}),
      K(T('test', 'amber'), 'prop:signal', 'MCU', 32, 5.5, 40, {move: 'dolly', dur: 1.28, smooth: 12, push: 1.07}),
      K(T('test', 'time'), ['cop', 'magee', 'car:0', 'car:1'], 'FS', 64, 9.0, 58, {move: 'pullpush', dur: 1.30, bump: 0.06, smooth: 10, push: 1.05}),
    ],
  },
  {
    name: 'boom',
    why: 'Twilight blue glow: frame Morgan beside lit amber signal, arc across $40,000 brass patent plaque & coins, dolly tight on proud Morgan MCU',
    keys: [
      K(R.boom, ['magee', 'prop:signal', 'banker'], 'MS', -10, 7.2, 48, {settle: [0.05, 0.35], push: 1.06}),
      K(T('boom', 'General'), ['magee', 'prop:patent', 'banker'], 'MS', 8, 7.2, 46, {move: 'arc', dur: 1.22, smooth: 10, push: 1.06}),
      K(T('boom', 'forty'), 'magee', 'MCU', 16, 4.6, 40, {move: 'dolly', dur: 1.28, smooth: 12, push: 1.07}),
    ],
  },
  {
    name: 'karma',
    why: 'Golden morning callback: tight MCU on formerly angry shopper2 smiling patiently, arc to reveal signal & parked car, pullpush wide downtown finale',
    keys: [
      K(R.karma, 'shopper2', 'MCU', 22, 4.6, 40, {settle: [0.05, 0.35], push: 1.07}),
      K(T('karma', 'smiling'), ['shopper2', 'car:0'], 'MS', 58, 6.5, 48, {move: 'arc', dur: 1.15, smooth: 8, push: 1.06}),
      K(T('karma', 'two'), ['shopper2', 'magee', 'woman', 'paperboy', 'prop:signal', 'car:0'], 'FS', 62, 9.0, 58, {move: 'pullpush', dur: 1.20, bump: 0.08, smooth: 8, push: 1.05}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('turn', 'wired'), a: 0.45, z: 0.012},
  {t: T('test', 'amber'), a: 0.36, z: 0.010},
  {t: T('boom', 'forty'), a: 0.45, z: 0.012},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: T('turn', 'wired'), a: 0.30},
  {t: T('test', 'amber'), a: 0.22},
];
