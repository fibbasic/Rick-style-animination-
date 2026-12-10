// Camera takes for "The Woman Who Invented Windshield Wipers" (Mary Anderson).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {INT_X, INT_Z, TRAM_Z} from './solids';

export const PROPS: Props = {
  tramFront: [[3.7, 1.35, TRAM_Z + 0.1], [1.1, 0.9, 0.6]],
  deskProp: [[INT_X + 0.35, 0.98, INT_Z - 1.45], [0.7, 0.4, 0.45]],
  rainCar: [[-1.1, 1.25, 11.7], [1.1, 0.7, 0.9]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Open on snowy Broadway streetcar as driver leans out the frozen front platform',
    keys: [
      K(R.hook, ['man', 'mary', 'oldman', 'prop:tramFront'], 'FS', 12, 7, 58, {settle: [0.06, 0.35], push: 1.05}),
      K(T('hook', 'wipe'), ['man', 'mary'], 'FS', -8, 6, 52, {move: 'arc', dur: 0.8, push: 1.05}),
    ],
  },
  {
    name: 'tram',
    why: 'Cutaway inside the open-platform tram: Mary watches driver scrape snow while riders shiver',
    keys: [
      K(R.tram, ['mary', 'oldman', 'man'], 'FS', -8, 7, 62, {settle: [0.05, 0.35], push: 1.04}),
      K(T('tram', 'crank'), ['mary', 'man'], 'FS', 8, 7, 52, {move: 'pan', dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: 'sketch',
    why: 'Mary draws her rubber blade + indoor lever sketch on the workshop desk',
    keys: [
      K(R.sketch, ['mary', 'prop:deskProp'], 'MS', -14, 17, 44, {settle: [0.05, 0.3], push: 1.06}),
      K(T('sketch', 'pitched'), ['mary', 'prop:deskProp'], 'MS', 8, 18, 43, {move: 'pullpush', dur: 0.7, bump: 0.18, push: 1.05}),
    ],
  },
  {
    name: 'worse',
    why: 'Investors scoff over the "not of commercial value" rejection letter',
    keys: [
      K(R.worse, ['mary', 'prop:deskProp', 'banker', 'shopper2'], 'FS', 0, 10, 52, {settle: [0.05, 0.3], push: 1.04}),
      K(T('worse', 'Not'), ['mary', 'prop:deskProp', 'banker'], 'FS', 8, 12, 50, {move: 'arc', dur: 0.68, push: 1.05}),
    ],
  },
  {
    name: 'turn',
    why: 'Mary demonstrates wiping wet sleet off foggy glass with one rubber edge',
    keys: [
      K(R.turn, ['mary', 'prop:deskProp'], 'MS', -12, 17, 44, {settle: [0.05, 0.3], push: 1.06}),
      K(T('turn', 'sweeps'), ['mary', 'prop:deskProp'], 'MS', 10, 18, 43, {move: 'pullpush', dur: 0.72, bump: 0.18, push: 1.05}),
    ],
  },
  {
    name: 'patent',
    why: 'Patent #743,801 sits proudly beside the flipping wall calendar (1903 -> 1920)',
    keys: [
      K(R.patent, ['mary', 'prop:deskProp'], 'MS', -10, 15, 48, {settle: [0.05, 0.3], push: 1.05}),
      K(T('patent', 'year'), ['mary', 'prop:deskProp'], 'FS', 8, 12, 50, {move: 'arc', dur: 0.85, push: 1.05}),
    ],
  },
  {
    name: 'boom',
    why: 'New cars roll onto rainy downtown streets after her patent expires',
    keys: [
      K(R.boom, ['mary', 'prop:rainCar', 'woman'], 'FS', 18, 8, 62, {settle: [0.05, 0.3], push: 1.05}),
      K(T('boom', 'cars'), ['prop:rainCar', 'mary', 'woman'], 'FS', 24, 9, 60, {move: 'arc', dur: 0.8, push: 1.05}),
    ],
  },
  {
    name: 'rain',
    why: 'Sweeping rubber wiper blades clear soaked windshields in the storm',
    keys: [
      K(R.rain, ['youngman', 'prop:rainCar', 'woman'], 'FS', 18, 8, 62, {settle: [0.05, 0.3], push: 1.05}),
      K(T('rain', 'saw'), ['prop:rainCar', 'youngman', 'woman'], 'FS', 22, 9, 65, {move: 'whip', dur: 0.35, blur: 5, push: 1.06}),
    ],
  },
  {
    name: 'copy',
    why: 'Smug executives profit from millions of wiper-equipped cars while Mary gets nothing',
    keys: [
      K(R.copy, ['mary', 'prop:rainCar', 'banker'], 'FS', 18, 8, 62, {settle: [0.05, 0.3], push: 1.05}),
      K(T('copy', 'single'), ['banker', 'prop:rainCar', 'mary'], 'FS', 24, 8, 60, {move: 'pan', dur: 0.72, push: 1.06}),
    ],
  },
  {
    name: 'karma',
    why: 'Golden-hour sidewalk crowd celebrates as every car swings Mary’s rubber blade',
    keys: [
      K(R.karma, ['woman', 'youngman', 'mary', 'grandma', 'shopper2', 'kid', 'banker'], 'FS', 14, 7, 66, {settle: [0.05, 0.3], push: 1.04}),
      K(T('karma', 'laughed'), ['mary', 'prop:rainCar', 'banker'], 'FS', 20, 8, 66, {move: 'arc', dur: 0.85, push: 1.05}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('rain', 'saw'), a: 1.2, z: 0.025},
  {t: T('karma', 'laughed'), a: 1.0, z: 0.02},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
