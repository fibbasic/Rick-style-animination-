// Smooth multi-key camera takes for 07_shopping_cart.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  counter: [[-2.4, 0.95, 1.6], [0.9, 0.65, 0.45]],
  calWall: [[3.4, 1.6, 2.3], [0.55, 0.6, 0.4]],
  suitcase: [[-0.55, 0.25, -2.05], [0.35, 0.3, 0.2]],
  workbench: [[11.6, 0.9, -1.05], [1.2, 0.6, 0.45]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Open inside the grocery aisle as a decoy shopper glides forward with an empty folding-chair cart',
    keys: [
      K(R.hook, ['youngwoman', 'cart:0', 'goldman', 'shopper'], 'FS', 8, 8, 60, {settle: [0.05, 0.35], push: 1.04}),
      K(T('hook', 'chairs'), ['youngwoman', 'cart:0', 'shopper'], 'FS', -10, 8, 56, {move: 'arc', dur: 0.85, push: 1.05}),
    ],
  },
  {
    name: 'setup',
    why: 'Front store aisle: overburdened shoppers trudge and stop early with tiny baskets while Goldman watches',
    keys: [
      K(R.setup, ['grandma', 'goldman', 'shopper'], 'FS', 8, 9, 60, {settle: [0.05, 0.35], push: 1.04}),
      K(T('setup', 'early'), ['grandma', 'goldman'], 'MS', -8, 10, 52, {move: 'pan', dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'worry',
    why: 'Day 1 wall calendar + rolling tumbleweed while shoppers walk past the spotlighted carts',
    keys: [
      K(R.worry, ['goldman', 'woman', 'cart:0', 'cart:1'], 'FS', -6, 9, 60, {settle: [0.05, 0.35], push: 1.04}),
      K(T('worry', 'touched'), ['cart:0', 'cart:1', 'woman', 'goldman'], 'FS', -8, 10, 60, {move: 'arc', dur: 0.82, push: 1.05}),
    ],
  },
  {
    name: 'mock',
    why: 'Man flexes scoffing at the cart while woman points and snaps it looks like a baby carriage',
    keys: [
      K(R.mock, ['shopper2', 'cart:0', 'woman'], 'FS', -8, 8, 55, {settle: [0.05, 0.35], push: 1.04}),
      K(T('mock', 'carriage'), ['woman', 'cart:0', 'goldman'], 'FS', 14, 9, 54, {move: 'arc', dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'analogy',
    why: 'Down the aisle past the heavy suitcase metaphor as grandma stops exhausted',
    keys: [
      K(R.analogy, ['grandma', 'prop:suitcase', 'goldman'], 'FS', -10, 12, 54, {settle: [0.05, 0.35], push: 1.04}),
      K(T('analogy', 'ache'), ['grandma', 'prop:suitcase'], 'MS', 8, 12, 48, {move: 'pullpush', dur: 0.78, bump: 0.14, push: 1.06}),
    ],
  },
  {
    name: 'turn',
    why: 'Inside the workshop under the warm pendant lamp: wooden folding chair transforms into the chrome wire-basket cart',
    keys: [
      K(R.turn, ['goldman', 'cart:0'], 'FS', -8, 12, 58, {settle: [0.05, 0.35], push: 1.05}),
      K(T('turn', 'bolted'), ['goldman', 'cart:0'], 'FS', 10, 14, 56, {move: 'arc', dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'trap',
    why: 'Back inside the store: hired decoys of different ages glide smoothly past stocked shelves',
    keys: [
      K(R.trap, ['youngwoman', 'cart:0', 'oldman', 'goldman'], 'FS', -10, 8, 60, {settle: [0.05, 0.35], push: 1.04}),
      K(T('trap', 'glided'), ['youngwoman', 'cart:0', 'oldman', 'goldman'], 'FS', -4, 10, 58, {move: 'arc', dur: 0.88, push: 1.04}),
    ],
  },
  {
    name: 'flip',
    why: 'Day 2 wall calendar: real customers see the rolling crowd and happily grab carts themselves',
    keys: [
      K(R.flip, ['grandma', 'cart:0', 'shopper', 'cart:2', 'woman'], 'FS', -10, 9, 60, {settle: [0.05, 0.35], push: 1.04}),
      K(T('flip', 'grabbed'), ['shopper', 'cart:2', 'grandma', 'woman'], 'FS', -4, 10, 60, {move: 'pan', dur: 0.85, push: 1.05}),
    ],
  },
  {
    name: 'boom',
    why: 'Day 3: aisles packed with heaped carts as brass checkout register overflows with coins',
    keys: [
      K(R.boom, ['goldman', 'grandma', 'cart:0', 'youngman'], 'FS', 8, 10, 60, {settle: [0.05, 0.35], push: 1.04}),
      K(T('boom', 'coins'), ['goldman', 'grandma', 'cart:0', 'youngman'], 'FS', 4, 11, 58, {move: 'arc', dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'karma',
    why: 'Golden-hour sidewalk crowd rolling loaded carts beneath the classic GROCERY storefront',
    keys: [
      K(R.karma, ['goldman', 'kid', 'shopper2', 'cart:0', 'cart:1'], 'FS', 8, 7, 58, {settle: [0.05, 0.35], push: 1.04}),
      K(T('karma', 'need'), ['goldman', 'youngwoman', 'grandma', 'kid', 'shopper2'], 'FS', -8, 8, 60, {move: 'arc', dur: 0.88, push: 1.04}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('turn', 'bolted'), a: 0.9, z: 0.018},
  {t: T('karma', 'need'), a: 0.8, z: 0.015},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
