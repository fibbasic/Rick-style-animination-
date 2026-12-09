// Camera takes for "The Petty Revenge That Invented Phone Dialing" (Almon Strowger).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {INT_X, INT_Z} from './solids';

export const PROPS: Props = {
  phoneDesk: [[-1.0, 1.18, 5.7], [0.45, 0.25, 0.35]],
  collarBox: [[INT_X + 0.38, 0.88, INT_Z - 1.45], [0.45, 0.26, 0.4]],
  benchProps: [[INT_X, 0.88, INT_Z - 1.45], [1.1, 0.32, 0.5]],
  switchboard: [[INT_X, 1.25, INT_Z - 1.5], [1.45, 0.9, 0.65]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Open tight on Almon jamming brass pins into the hatbox, then pull slightly to reveal the sparking bench',
    keys: [
      K(R.hook, ['magee', 'prop:collarBox'], 'MS', -14, 17, 44, {settle: [0.06, 0.35], push: 1.07}),
      K(T('hook', 'ruin'), ['magee', 'prop:collarBox'], 'MS', 10, 16, 44, {move: 'arc', dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: 'shop',
    why: 'Silent parlor desk outside Strowger Parlor',
    keys: [
      K(R.shop, ['magee', 'prop:phoneDesk'], 'MS', -12, 8, 44, {settle: [0.05, 0.35], push: 1.06}),
      K(T('shop', 'desk'), ['magee', 'prop:phoneDesk'], 'MCU', 8, 9, 42, {move: 'arc', dur: 0.65, push: 1.05}),
    ],
  },
  {
    name: 'rival',
    why: 'Travel smoothly along the sidewalk onto the smirking rival and busy crowd next door',
    keys: [
      K(R.rival, ['banker', 'youngman', 'grandma', 'woman'], 'FS', 10, 8, 50, {settle: [0.05, 0.35], push: 1.04}),
      K(T('rival', 'smirked'), 'banker', 'MCU', -12, 5, 42, {move: 'arc', dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'worse',
    why: 'Escalation in threes: start on the busy rival crowd then pan back down the sidewalk to lonely Almon',
    keys: [
      K(R.worse, ['banker', 'youngman', 'grandma', 'woman'], 'FS', 6, 8, 52, {settle: [0.05, 0.3], push: 1.03}),
      K(T('worse', 'every'), ['magee', 'prop:phoneDesk'], 'MS', -8, 8, 44, {move: 'pan', dur: 0.85, push: 1.05}),
    ],
  },
  {
    name: 'switchboard',
    why: 'Reveal the crooked operator and her husband beside the town switchboard',
    keys: [
      K(R.switchboard, ['mary', 'prop:switchboard', 'banker'], 'FS', 0, 9, 50, {settle: [0.05, 0.35], push: 1.04}),
      K(T('switchboard', 'married'), ['mary', 'prop:switchboard', 'banker'], 'FS', -8, 8, 50, {move: 'arc', dur: 0.7, push: 1.04}),
    ],
  },
  {
    name: 'steal',
    why: 'Push in on the operator plugging the red cord straight over to RIVAL CO. while banker cheers',
    keys: [
      K(R.steal, ['mary', 'prop:switchboard', 'banker'], 'FS', -6, 8, 50, {settle: [0.06, 0.35], push: 1.05}),
      K(T('steal', 'plugged'), ['mary', 'prop:switchboard', 'banker'], 'FS', 8, 9, 50, {move: 'pan', dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'workshop',
    why: 'Furious Almon back at his workbench assembling ten rows of brass pins on the collar box',
    keys: [
      K(R.workshop, 'magee', 'MCU', -14, 7, 40, {settle: [0.06, 0.3], push: 1.08}),
      K(T('workshop', 'collar'), ['magee', 'prop:collarBox'], 'MS', -10, 18, 44, {move: 'pullpush', dur: 0.7, bump: 0.2, push: 1.05}),
    ],
  },
  {
    name: 'analogy',
    why: 'Push close over the workbench as the clicking metal wiper sweeps pin-to-pin like a clock hand',
    keys: [
      K(R.analogy, ['magee', 'prop:collarBox'], 'MS', -14, 18, 44, {settle: [0.05, 0.3], push: 1.07}),
      K(T('analogy', 'spinning'), ['magee', 'prop:collarBox'], 'MS', 14, 20, 42, {move: 'arc', dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'dial',
    why: 'Reveal the classic rotary telephone alongside the prototype box with spinning finger wheel',
    keys: [
      K(R.dial, ['magee', 'prop:benchProps'], 'MS', -8, 18, 45, {settle: [0.05, 0.3], push: 1.06}),
      K(T('dial', 'spin'), ['magee', 'prop:benchProps'], 'MS', 10, 19, 43, {move: 'pullpush', dur: 0.65, bump: 0.2, push: 1.07}),
    ],
  },
  {
    name: 'karma',
    why: 'Golden-hour crowds celebrate at Strowger Parlor, then whip over to the slumped crooked operator & rival next door',
    keys: [
      K(R.karma, ['magee', 'youngman', 'youngwoman', 'grandma', 'woman', 'kid'], 'FS', -4, 7, 58, {settle: [0.05, 0.3], push: 1.03}),
      K(T('karma', 'crooked'), ['mary', 'banker'], 'MS', 8, 6, 44, {move: 'whip', dur: 0.34, blur: 7, push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('steal', 'plugged'), a: 1.2, z: 0.025},
  {t: T('karma', 'crooked'), a: 1.3, z: 0.025},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
