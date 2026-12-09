// Camera takes for "The Spiteful Chef Who Invented the Potato Chip" (George Crum).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {INT_X, INT_Z} from './solids';

export const PROPS: Props = {
  chipTable: [[-1.0, 0.9, 5.7], [0.5, 0.25, 0.35]],
  skillet: [[INT_X + 0.45, 0.85, INT_Z - 1.45], [0.55, 0.28, 0.45]],
  saltPan: [[INT_X + 0.45, 0.92, INT_Z - 1.45], [0.65, 0.35, 0.5]],
  diningBowl: [[INT_X, 0.85, INT_Z - 1.45], [0.75, 0.35, 0.5]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Open on Chef George beside his sizzling skillet of razor-thin golden chips',
    keys: [
      K(R.hook, ['goldman', 'prop:skillet'], 'MS', -14, 17, 44, {settle: [0.06, 0.35], push: 1.07}),
      K(T('hook', 'ruin'), ['goldman', 'prop:skillet'], 'MS', 10, 16, 44, {move: 'arc', dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: 'diner',
    why: 'Outside Moon Lake Lodge with Chef George proudly presenting his table',
    keys: [
      K(R.diner, ['goldman', 'prop:chipTable', 'youngman'], 'FS', -12, 8, 48, {settle: [0.05, 0.35], push: 1.05}),
      K(T('diner', 'proud'), 'goldman', 'MCU', 8, 6, 42, {move: 'arc', dur: 0.65, push: 1.06}),
    ],
  },
  {
    name: 'snob',
    why: 'Inside Moon Lake Dining: smug banker rejects soggy fries while Chef and guests watch',
    keys: [
      K(R.snob, ['banker', 'prop:diningBowl', 'goldman', 'woman', 'grandma'], 'FS', 0, 10, 50, {settle: [0.05, 0.35], push: 1.04}),
      K(T('snob', 'soggy'), 'banker', 'MCU', -12, 5, 42, {move: 'arc', dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'worse',
    why: 'Three batches rejected in front of the dining room',
    keys: [
      K(R.worse, ['banker', 'prop:diningBowl', 'goldman', 'woman', 'grandma'], 'FS', -6, 9, 52, {settle: [0.05, 0.3], push: 1.04}),
      K(T('worse', 'three'), ['goldman', 'banker'], 'FS', 10, 8, 50, {move: 'pan', dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: 'turn',
    why: 'Kitchen explanation showing soggy thick fries steaming like a sponge',
    keys: [
      K(R.turn, ['goldman', 'prop:skillet'], 'MS', -14, 17, 44, {settle: [0.05, 0.3], push: 1.06}),
      K(T('turn', 'sponge'), ['goldman', 'prop:skillet'], 'MS', 8, 18, 43, {move: 'pullpush', dur: 0.7, bump: 0.2, push: 1.05}),
    ],
  },
  {
    name: 'snap',
    why: 'Chef George shaves a potato paper-thin on the cutting board',
    keys: [
      K(R.snap, 'goldman', 'MCU', -12, 6, 40, {settle: [0.06, 0.3], push: 1.08}),
      K(T('snap', 'shaved'), ['goldman', 'prop:skillet'], 'MS', -10, 18, 44, {move: 'pullpush', dur: 0.68, bump: 0.22, push: 1.05}),
    ],
  },
  {
    name: 'fry',
    why: 'Push in over the sizzling pan as golden chips curl like dry autumn leaves',
    keys: [
      K(R.fry, ['goldman', 'prop:skillet'], 'MS', -12, 18, 44, {settle: [0.05, 0.3], push: 1.07}),
      K(T('fry', 'autumn'), ['goldman', 'prop:skillet'], 'MS', 14, 20, 42, {move: 'arc', dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'salt',
    why: 'Chef dumps salt onto the chips while waiter prepares to serve the trap',
    keys: [
      K(R.salt, ['goldman', 'prop:saltPan', 'youngman'], 'FS', -8, 15, 48, {settle: [0.05, 0.3], push: 1.05}),
      K(T('salt', 'waiter'), ['goldman', 'prop:saltPan', 'youngman'], 'FS', 10, 14, 48, {move: 'pan', dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'crunch',
    why: 'Banker bites down expecting mush, freezes on loud crunch while dining room erupts',
    keys: [
      K(R.crunch, ['banker', 'prop:diningBowl', 'goldman', 'woman', 'grandma'], 'FS', -4, 9, 50, {settle: [0.05, 0.3], push: 1.05}),
      K(T('crunch', 'froze'), 'banker', 'MCU', 10, 6, 42, {move: 'whip', dur: 0.32, blur: 6, push: 1.08}),
    ],
  },
  {
    name: 'karma',
    why: 'Golden-hour sidewalk line celebrates outside Moon Lake Lodge with four bowls & chips signs',
    keys: [
      K(R.karma, ['goldman', 'banker', 'youngman', 'woman', 'youngwoman', 'grandma', 'kid'], 'FS', 0, 7, 58, {settle: [0.05, 0.3], push: 1.04}),
      K(T('karma', 'invented'), ['goldman', 'banker', 'youngman', 'woman', 'youngwoman', 'grandma', 'kid'], 'FS', -10, 8, 56, {move: 'arc', dur: 0.85, push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('crunch', 'froze'), a: 1.3, z: 0.028},
  {t: T('karma', 'invented'), a: 1.0, z: 0.02},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
