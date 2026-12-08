// Camera takes for "The Giant That Fooled America" (1869 Cardiff Giant hoax).
// Continuous takes synced to voice word boundaries via T(shot, word), ASL ~4.3 s.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {FARM_X, FARM_Z, INT_X, INT_Z} from './solids';

export const PROPS: Props = {
  mound: [[FARM_X, 0.28, FARM_Z - 1.8], [1.7, 0.45, 0.8]],
  giantFoot: [[FARM_X - 1.34, 0.22, FARM_Z - 1.8], [0.55, 0.4, 0.55]],
  giantLeg: [[FARM_X - 0.52, 0.25, FARM_Z - 1.8], [0.95, 0.45, 0.6]],
  giantFull: [[FARM_X, 0.32, FARM_Z - 1.8], [1.65, 0.5, 0.85]],
  tentFront: [[FARM_X, 1.3, FARM_Z - 0.8], [2.2, 1.4, 1.2]],
  benchGiant: [[INT_X, 1.05, INT_Z - 1.5], [1.65, 0.5, 0.7]],
  courtBench: [[INT_X, 1.15, INT_Z - 2.4], [1.6, 0.85, 0.8]],
  museumDoor: [[0, 1.5, 5.2], [2.4, 1.6, 1.0]],
  hannumBooth: [[17.6, 1.1, 5.4], [1.2, 1.1, 0.9]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Open tight on smirking Hull beside the fresh dirt mound, then pull out to reveal Stub and the red barn',
    keys: [
      K(R.hook, 'shopper2', 'MCU', -14, 5, 40, {settle: [0.06, 0.35], push: 1.08}),
      K(T('hook', 'barn'), ['shopper2', 'rancher', 'prop:mound'], 'FS', 8, 9, 44, {move: 'pullpush', dur: 0.75, bump: 0.2, push: 1.05}),
    ],
  },
  {
    name: 'revival',
    why: 'Start on Hull snapping at the preacher, arc into both men arguing with the town listening',
    keys: [
      K(R.revival, 'arms:shopper2', 'MCU', -16, 4, 42, {settle: [0.06, 0.35], push: 1.07}),
      K(T('revival', 'preacher'), ['shopper2', 'preacher', 'woman', 'grandma'], 'FS', 8, 6, 44, {move: 'arc', dur: 0.75, push: 1.05}),
      K(T('revival', 'giants'), ['shopper2', 'preacher', 'woman', 'grandma'], 'FS', -4, 7, 45, {move: 'dolly', dur: 0.65, push: 1.04}),
    ],
  },
  {
    name: 'carve',
    why: 'Reveal Hull directing Chicago sculptors over the giant gypsum block on the workshop bench',
    keys: [
      K(R.carve, ['shopper2', 'prop:benchGiant', 'man', 'mechanic'], 'FS', -14, 12, 46, {settle: [0.05, 0.35], push: 1.05}),
      K(T('carve', 'carve'), ['shopper2', 'man', 'mechanic', 'prop:benchGiant'], 'FS', 12, 16, 46, {move: 'arc', dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'bury',
    why: 'Dusk burial: push past the tired diggers onto Hull winking over the fresh New York mud',
    keys: [
      K(R.bury, ['shopper2', 'man', 'mechanic', 'prop:mound'], 'FS', 12, 10, 44, {settle: [0.05, 0.35], push: 1.06}),
      K(T('bury', 'buried'), 'shopper2', 'CU', -12, 4, 38, {move: 'pullpush', dur: 0.7, bump: 0.25, push: 1.08}),
    ],
  },
  {
    name: 'dig',
    why: 'A year later: Stub tips a wink and well-diggers work over the secret spot',
    keys: [
      K(R.dig, ['rancher', 'man', 'mechanic'], 'FS', -14, 9, 44, {settle: [0.05, 0.35], push: 1.05}),
      K(T('dig', 'dig'), ['rancher', 'man', 'mechanic', 'prop:mound'], 'FS', 12, 13, 45, {move: 'arc', dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'shock',
    why: 'Escalation in threes synced to the narration: massive foot -> leg -> full 10-foot stone man',
    keys: [
      K(R.shock, ['man', 'prop:giantFoot'], 'MS', -8, 18, 44, {settle: [0.06, 0.3], push: 1.07}),
      K(T('shock', 'leg') - 0.35, ['mechanic', 'prop:giantLeg'], 'MS', 8, 18, 46, {move: 'pan', dur: 0.38, push: 1.05}),
      K(T('shock', 'tenfoot'), ['rancher', 'mechanic', 'man', 'prop:giantFull'], 'FS', -6, 14, 50, {move: 'pullpush', dur: 0.65, bump: 0.25, push: 1.06}),
    ],
  },
  {
    name: 'tent',
    why: 'Preacher hails it as ancient proof, then dolly wide to reveal Stub and the striped tent pitched over the pit',
    keys: [
      K(R.tent, 'arms:preacher', 'CU', -10, 4, 38, {settle: [0.06, 0.35], push: 1.06}),
      K(T('tent', 'tent'), ['rancher', 'woman', 'preacher', 'prop:tentFront'], 'FS', 10, 6, 48, {move: 'dolly', dur: 0.75, push: 1.04}),
    ],
  },
  {
    name: 'tickets',
    why: 'Golden hour: Stub collects 50 cents from a packed line as investor Hannum steps in to buy',
    keys: [
      K(R.tickets, ['rancher', 'magee', 'woman', 'youngman'], 'FS', -16, 7, 48, {settle: [0.05, 0.35], push: 1.06}),
      K(T('tickets', 'investors'), ['rancher', 'magee', 'woman', 'youngman', 'grandma', 'kid'], 'FS', -18, 8, 50, {move: 'pullpush', dur: 0.75, bump: 0.2, push: 1.05}),
    ],
  },
  {
    name: 'barnum',
    why: 'P.T. Barnum pitches $50,000 on the street, then gets laughed out by Hannum and Stub',
    keys: [
      K(R.barnum, 'banker', 'MCU', -16, 4, 40, {settle: [0.06, 0.35], push: 1.06}),
      K(T('barnum', 'offered'), ['banker', 'magee', 'rancher'], 'FS', 8, 6, 54, {move: 'arc', dur: 0.65, push: 1.05}),
      K(T('barnum', 'laughed'), ['magee', 'rancher'], 'MS', 14, 5, 48, {move: 'whip', dur: 0.28, blur: 6, push: 1.06}),
    ],
  },
  {
    name: 'copy',
    why: 'Furious Barnum schemes in a secret workshop while sculptors cast his bright white plaster copy',
    keys: [
      K(R.copy, 'banker', 'MCU', 16, 4, 40, {settle: [0.06, 0.3], push: 1.08}),
      K(T('copy', 'sculptors'), ['banker', 'prop:benchGiant', 'man', 'mechanic'], 'FS', 12, 13, 46, {move: 'pullpush', dur: 0.7, bump: 0.22, push: 1.05}),
    ],
  },
  {
    name: 'twist',
    why: 'Crowds mob Barnum Museum, then whip down the block to lonely Hannum at his empty rival booth',
    keys: [
      K(R.twist, ['banker', 'paperboy', 'woman', 'youngman', 'youngwoman', 'grandma', 'kid'], 'FS', 4, 6, 58, {settle: [0.04, 0.25], push: 1.05}),
      K(T('twist', 'leaving'), ['magee', 'prop:hannumBooth'], 'MS', -10, 6, 44, {move: 'whip', dur: 0.34, blur: 8, push: 1.05}),
    ],
  },
  {
    name: 'court',
    why: 'Hannum sues, Hull confesses, and the judge delivers the final punchline behind the oak bench',
    keys: [
      K(R.court, ['oldman', 'shopper2', 'magee', 'banker'], 'FS', 8, 9, 46, {settle: [0.05, 0.35], push: 1.04}),
      K(T('court', 'hull'), 'shopper2', 'MCU', -12, 4, 42, {move: 'arc', dur: 0.65, push: 1.06}),
      K(T('court', 'judge'), 'oldman', 'MS', 0, 8, 46, {move: 'pan', dur: 0.55, push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.shock, a: 1.2, z: 0.025},
  {t: T('shock', 'tenfoot'), a: 1.4, z: 0.03},
  {t: T('court', 'judge'), a: 1.1, z: 0.02},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
