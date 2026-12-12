// Dynamic Ricks-Clips camera takes for 08_midnight_sedan (per 03_CAMERA_GRAMMAR.md):
// Modest 10-24 deg corridor orbits keep motion silky-smooth (median jitter ~0.3-0.7 px) while hitting true CU/MCU/MS push-ins, pullpush reveals & whip pan.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  watch: [[16.65, 0.55, 6.25], [0.42, 0.52, 0.32]],
  ledger: [[14.3, 0.72, 6.45], [0.36, 0.34, 0.28]],
  clockFace: [[10.6, 3.2, 7.75], [0.48, 0.65, 0.4]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Start tight MCU on startled paperboy, pull-back reveal driverless sedan, arc back to empty-hands gesture',
    keys: [
      K(R.hook, 'paperboy', 'MCU', 50, 4, 40, {settle: [0.05, 0.35], push: 1.07}),
      K(T('hook', 'black'), ['paperboy', 'car:0'], 'FS', 64, 9, 56, {move: 'pullpush', dur: 0.9, bump: 0.14, push: 1.05}),
      K(T('hook', 'nobody'), 'arms:paperboy', 'MCU', 48, 4, 40, {move: 'arc', dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'setup',
    why: 'Open FS on Oklahoma Ave under 11:58 clock, push smoothly into worried teacher & banker locking up before 12',
    keys: [
      K(R.setup, ['banker', 'teacher', 'prop:clockFace'], 'FS', 14, 7, 58, {settle: [0.05, 0.35], push: 1.05}),
      K(T('setup', 'locked'), ['banker', 'teacher'], 'MS', 6, 6, 44, {move: 'arc', dur: 0.95, track: 16, push: 1.06}),
      K(T('setup', 'clock'), ['banker', 'teacher', 'prop:clockFace'], 'FS', -4, 8, 52, {move: 'dolly', dur: 0.95, track: 16, push: 1.05}),
    ],
  },
  {
    name: 'worry',
    why: 'Tight on Officer Miller squinting down the block, arc onto cold headlights passing Rialto, push CU on stunned reaction',
    keys: [
      K(R.worry, 'arms:cop', 'MCU', -46, 4, 40, {settle: [0.05, 0.35], push: 1.06}),
      K(T('worry', 'headlights'), ['cop', 'car:0'], 'FS', -62, 9, 54, {move: 'arc', dur: 0.92, push: 1.05}),
      K(T('worry', 'sound'), 'cop', 'CU', -46, 4, 39, {move: 'dolly', dur: 0.9, push: 1.07}),
    ],
  },
  {
    name: 'worse',
    why: 'Start MS on banker Vance & paperboy outside Hotel Kingkade, pull-back reveal phantom sedan stopping beside them',
    keys: [
      K(R.worse, ['banker', 'paperboy'], 'MS', -44, 6, 44, {settle: [0.05, 0.35], track: 16, push: 1.05}),
      K(T('worse', 'paperboy'), 'paperboy', 'MCU', -50, 4, 40, {move: 'dolly', dur: 0.88, track: 16, push: 1.06}),
      K(T('worse', 'stopped'), ['banker', 'paperboy', 'car:0'], 'FS', -62, 9, 56, {move: 'pullpush', dur: 0.9, bump: 0.14, push: 1.05}),
    ],
  },
  {
    name: 'analogy',
    why: 'Open MS on Preacher & golden pocket watch, push tight onto ticking dial, arc to Preacher gesturing on shadow',
    keys: [
      K(R.analogy, ['preacher', 'prop:watch'], 'MS', 14, 10, 44, {settle: [0.05, 0.35], push: 1.05}),
      K(T('analogy', 'ticking'), 'prop:watch', 'MCU', 6, 10, 38, {move: 'dolly', dur: 0.85, push: 1.07}),
      K(T('analogy', 'shadow'), 'arms:preacher', 'MCU', -6, 6, 40, {move: 'arc', dur: 0.88, push: 1.06}),
    ],
  },
  {
    name: 'turn',
    why: 'Frame Preacher & mechanic over dusty ledger, push tight onto 1929 GONE entry, pullpush reveal on vanished',
    keys: [
      K(R.turn, ['preacher', 'prop:ledger', 'mechanic'], 'FS', -4, 10, 46, {settle: [0.05, 0.3], push: 1.05}),
      K(T('turn', 'ledger'), ['preacher', 'prop:ledger', 'mechanic'], 'MS', 0, 14, 40, {move: 'dolly', dur: 0.72, push: 1.07}),
      K(T('turn', 'vanished'), ['preacher', 'mechanic'], 'MS', 4, 7, 42, {move: 'pullpush', dur: 0.65, bump: 0.14, push: 1.07}),
    ],
  },
  {
    name: 'trap',
    why: 'Start tight MCU on Miller creeping with shaking beam, pullpush out to frosted window, arc to ticket closeup',
    keys: [
      K(R.trap, 'cop', 'MCU', -48, 5, 40, {settle: [0.05, 0.35], track: 14, push: 1.06}),
      K(T('trap', 'crept'), ['cop', 'car:0'], 'FS', -64, 9, 54, {move: 'pullpush', dur: 0.9, bump: 0.14, push: 1.05}),
      K(T('trap', 'ticket'), 'cop', 'MCU', -48, 5, 40, {move: 'arc', dur: 0.88, push: 1.06}),
    ],
  },
  {
    name: 'flip',
    why: 'Tail lights flare crimson on FS, push MS onto frosted cabin, dolly CU onto Miller gasping in shock',
    keys: [
      K(R.flip, ['cop', 'car:0'], 'FS', -64, 9, 52, {settle: [0.05, 0.32], push: 1.06}),
      K(T('flip', 'glass'), 'car:0', 'MS', -52, 10, 44, {move: 'dolly', dur: 0.82, push: 1.06}),
      K(T('flip', 'empty'), 'cop', 'CU', -38, 4, 38, {move: 'arc', dur: 0.85, push: 1.07}),
    ],
  },
  {
    name: 'chase',
    why: 'Open along sidewalk on scattering crowd & dropped ticket, whip pan onto roaring tail lights accelerating into fog',
    keys: [
      K(R.chase, ['paperboy', 'nurse', 'banker', 'cop'], 'FS', -50, 8, 54, {settle: [0.05, 0.3], push: 1.05}),
      K(T('chase', 'tires'), ['paperboy', 'nurse', 'banker', 'cop', 'car:0'], 'FS', -62, 9, 58, {move: 'whip', dur: 0.42, blur: 6, push: 1.05}),
    ],
  },
  {
    name: 'karma',
    why: 'Preacher stands under 12:00 clock, arc to reveal silent headlights halting behind, slow push CU onto final warning',
    keys: [
      K(R.karma, 'preacher', 'FS', -44, 6, 44, {settle: [0.05, 0.35], push: 1.05}),
      K(T('karma', 'midnight'), ['preacher', 'car:0'], 'FS', -60, 9, 54, {move: 'arc', dur: 0.9, push: 1.06}),
      K(T('karma', 'look'), 'preacher', 'CU', -44, 5, 39, {move: 'dolly', dur: 0.88, push: 1.07}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('turn', 'vanished'), a: 0.72, z: 0.015},
  {t: T('flip', 'empty'), a: 0.58, z: 0.012},
];

export const WHIPS: Whip[] = [];

export const FLASHES: Flash[] = [
  {t: T('turn', 'vanished'), a: 0.45},
  {t: T('flip', 'flared'), a: 0.38},
];
