// Camera takes for "The Petty Brother Who Built a 10-Foot Spite House".
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {INT_X, INT_Z} from './solids';

export const PROPS: Props = {
  spiteTower: [[-1.5, 2.7, 4.35], [1.0, 2.2, 0.25]],
  mansionSide: [[1.6, 2.6, 4.35], [1.8, 2.2, 0.25]],
  stripArea: [[-1.5, 0.9, 4.35], [0.8, 0.7, 0.3]],
  lampBench: [[INT_X + 0.35, 0.88, INT_Z - 1.45], [0.65, 0.35, 0.45]],
  blockedWall: [[INT_X - 0.4, 2.15, INT_Z - 4.55], [1.0, 1.0, 0.2]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Open on younger brother proudly pointing up at the towering skinny red-brick Spite House next to dark mansion',
    keys: [
      K(R.hook, ['youngman', 'prop:spiteTower'], 'FS', -12, 8, 56, {settle: [0.06, 0.35], push: 1.05}),
      K(T('hook', 'block'), ['youngman', 'prop:spiteTower', 'banker'], 'FS', 10, 7, 56, {move: 'arc', dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: 'lot',
    why: 'Shared grass lot transforms as older brother builds massive mansion over nearly every inch',
    keys: [
      K(R.lot, ['youngman', 'banker'], 'FS', -8, 6, 52, {settle: [0.05, 0.35], push: 1.04}),
      K(T('lot', 'older'), ['banker', 'prop:mansionSide', 'youngman'], 'FS', 8, 8, 56, {move: 'pullpush', dur: 0.85, bump: 0.15, push: 1.04}),
    ],
  },
  {
    name: 'snob',
    why: 'Rich brother mocks the tiny 10-ft strip from in front of his sunny mansion',
    keys: [
      K(R.snob, ['banker', 'youngman', 'prop:stripArea'], 'FS', -6, 7, 52, {settle: [0.05, 0.35], push: 1.05}),
      K(T('snob', 'Good'), 'banker', 'MCU', 12, 5, 42, {move: 'arc', dur: 0.65, push: 1.08}),
    ],
  },
  {
    name: 'worse',
    why: 'Neighbors laugh as the older brother brags beside his sunny windows',
    keys: [
      K(R.worse, ['woman', 'youngman', 'banker', 'shopper2'], 'FS', 0, 7, 60, {settle: [0.05, 0.3], push: 1.04}),
      K(T('worse', 'bragged'), ['banker', 'prop:mansionSide'], 'FS', 10, 8, 56, {move: 'pan', dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: 'turn',
    why: 'Workshop demonstration showing a single brick blocking a bright desk lamp from a miniature window',
    keys: [
      K(R.turn, ['youngman', 'prop:lampBench'], 'MS', -14, 17, 44, {settle: [0.05, 0.3], push: 1.06}),
      K(T('turn', 'brick'), ['youngman', 'prop:lampBench'], 'MS', 8, 18, 43, {move: 'pullpush', dur: 0.72, bump: 0.18, push: 1.05}),
    ],
  },
  {
    name: 'plan',
    why: 'Younger brother draws up 4-story blueprint beside red bricks',
    keys: [
      K(R.plan, 'youngman', 'MCU', -12, 6, 40, {settle: [0.06, 0.3], push: 1.08}),
      K(T('plan', 'bricks'), ['youngman', 'prop:lampBench'], 'MS', -10, 18, 44, {move: 'pullpush', dur: 0.68, bump: 0.22, push: 1.05}),
    ],
  },
  {
    name: 'build',
    why: 'Four stories of red brick shoot upward on the 10-ft strip nose-to-nose against the mansion',
    keys: [
      K(R.build, ['youngman', 'mechanic', 'prop:spiteTower'], 'FS', -12, 9, 56, {settle: [0.05, 0.3], push: 1.05}),
      K(T('build', 'against'), ['youngman', 'prop:spiteTower', 'banker'], 'FS', 8, 8, 58, {move: 'arc', dur: 0.85, push: 1.05}),
    ],
  },
  {
    name: 'block',
    why: 'Sunny mansion windows slam pitch-black as the brick wall seals them shut',
    keys: [
      K(R.block, ['youngman', 'prop:spiteTower', 'prop:mansionSide', 'banker'], 'FS', 12, 9, 58, {settle: [0.05, 0.3], push: 1.05}),
      K(T('block', 'slammed'), ['prop:mansionSide', 'banker'], 'FS', -8, 8, 54, {move: 'arc', dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'dark',
    why: 'Inside morning coffee room: greedy brother faces solid red brick wall inches behind his window and freezes',
    keys: [
      K(R.dark, ['banker', 'prop:blockedWall'], 'FS', -8, 9, 50, {settle: [0.05, 0.3], push: 1.05}),
      K(T('dark', 'froze'), ['banker', 'prop:blockedWall'], 'MS', 8, 7, 46, {move: 'whip', dur: 0.32, blur: 6, push: 1.08}),
    ],
  },
  {
    name: 'karma',
    why: 'Golden-hour crowd lines up outside laughing and holding SPITE HOUSE placards while mansion sits in shade',
    keys: [
      K(R.karma, ['woman', 'youngwoman', 'youngman', 'grandma', 'shopper2', 'kid', 'banker'], 'FS', 0, 7, 62, {settle: [0.05, 0.3], push: 1.04}),
      K(T('karma', 'stands'), ['youngman', 'prop:spiteTower', 'prop:mansionSide', 'banker'], 'FS', -8, 8, 60, {move: 'arc', dur: 0.85, push: 1.05}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('block', 'slammed'), a: 0.9, z: 0.018},
  {t: T('dark', 'froze'), a: 1.3, z: 0.028},
  {t: T('karma', 'stands'), a: 1.0, z: 0.02},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
