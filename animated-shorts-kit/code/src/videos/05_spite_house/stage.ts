// Staging for "The Petty Brother Who Built a 10-Foot Spite House".
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {INT_X, INT_Z} from './solids';

export {TOTAL, shotAt};

export type IntMode = 'lamp' | 'plan' | 'mansionDark';

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  intMode: IntMode | null;
  mansionScale: number;
  spiteFloors: number;
  mansionDark: boolean;
  showBlocked: boolean;
};

const cl01 = (x: number) => Math.max(0, Math.min(1, x));

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = Math.max(0, s.lf);
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const things: Things = {};

  K.push(
    {p: [-29.25, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-11.25, 0, 9.45], ry: Math.PI, col: '#a8443a'},
    {p: [24.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'},
  );

  let intMode: IntMode | null = null;
  let mansionScale = 1;
  let spiteFloors = 4;
  let mansionDark = false;
  let showBlocked = false;
  const extra: string[] = [];

  const mansionFocus: V3 = [1.8, 3.5, 4.1];
  const spiteFocus: V3 = [-1.5, 3.2, 4.1];
  const lampFocus: V3 = [INT_X + 0.35, 0.88, INT_Z - 1.45];

  switch (s.name) {
    case 'hook': {
      mansionScale = 1;
      spiteFloors = 4;
      mansionDark = true;
      const wBlock = W('hook', 'block');
      P.push({
        who: 'youngman',
        p: [-1.5, 0, 6.25],
        ...seq(lf, [[0, 'point', 'smirk'], [wBlock, 'wink', 'grin']]),
        talk: true,
        gaze: spiteFocus,
      });
      P.push({
        who: 'banker',
        p: [1.85, 0, 6.35],
        act: 'slump',
        expr: 'angry',
        gaze: spiteFocus,
      });
      if (lf >= wBlock - 4) {
        things.bulb = {p: [-1.5, 1.85, 6.25], k: Math.min(1, (lf - (wBlock - 4)) / 5)};
      }
      break;
    }

    case 'lot': {
      const wOlder = W('lot', 'older');
      const grow = lf < wOlder ? 0 : cl01((lf - wOlder) / 14);
      mansionScale = grow;
      spiteFloors = 0;
      mansionDark = false;
      P.push({
        who: 'youngman',
        p: [-1.5, 0, 6.3],
        act: lf < wOlder ? 'present' : 'shrug',
        expr: lf < wOlder ? 'happy' : 'worried',
        gaze: lf < wOlder ? [0.2, 1.0, 4.2] : mansionFocus,
      });
      P.push({
        who: 'banker',
        p: [1.55, 0, 6.25],
        ...seq(lf, [[0, 'think', 'smirk'], [wOlder, 'proud', 'smug']]),
        talk: true,
        gaze: lf < wOlder ? [0.2, 1.0, 4.2] : [-1.5, 1.0, 6.3],
      });
      break;
    }

    case 'snob': {
      mansionScale = 1;
      spiteFloors = 0;
      mansionDark = false;
      const wGood = W('snob', 'Good');
      P.push({
        who: 'banker',
        p: [1.55, 0, 6.25],
        ...seq(lf, [[0, 'point', 'smug'], [wGood, 'cross', 'grin']]),
        talk: true,
        gaze: [-1.5, 0.9, 6.3],
      });
      P.push({
        who: 'youngman',
        p: [-1.5, 0, 6.35],
        act: 'slump',
        expr: 'worried',
        gaze: [1.55, 1.0, 6.25],
      });
      P.push({
        who: 'woman',
        p: [-3.15, 0, 6.45],
        act: 'lookSide',
        expr: 'smirk',
        gaze: [-1.5, 0.9, 6.3],
      });
      break;
    }

    case 'worse': {
      mansionScale = 1;
      spiteFloors = 0;
      mansionDark = false;
      const wAnother = W('worse', 'another');
      P.push({
        who: 'banker',
        p: [1.55, 0, 6.25],
        act: 'proud',
        expr: 'grin',
        talk: true,
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: [-1.5, 0, 6.35],
        act: lf >= wAnother ? 'tired' : 'slump',
        expr: 'sad',
        gaze: [1.55, 1.0, 6.25],
      });
      P.push({
        who: 'woman',
        p: [-2.4, 0, 6.45],
        act: 'cheer',
        expr: 'grin',
        gaze: [-1.5, 0.9, 6.3],
      });
      P.push({
        who: 'shopper2',
        p: [2.45, 0, 6.45],
        act: 'wave',
        expr: 'happy',
        gaze: [1.55, 1.0, 6.25],
      });
      break;
    }

    case 'turn': {
      intMode = 'lamp';
      P.push({
        who: 'youngman',
        p: [INT_X - 0.55, 0, INT_Z - 2.65],
        act: 'think',
        expr: 'smirk',
        talk: true,
        gaze: lampFocus,
      });
      break;
    }

    case 'plan': {
      intMode = 'plan';
      const wWild = W('plan', 'wild');
      P.push({
        who: 'youngman',
        p: [INT_X - 0.55, 0, INT_Z - 2.65],
        ...seq(lf, [[0, 'point', 'angry'], [wWild, 'eureka', 'smirk']]),
        talk: true,
        gaze: lampFocus,
      });
      if (lf >= wWild - 5) {
        things.bulb = {p: [INT_X - 0.55, 1.9, INT_Z - 2.65], k: Math.min(1, (lf - (wWild - 5)) / 5)};
      }
      break;
    }

    case 'build': {
      mansionScale = 1;
      spiteFloors = 0.6 + 3.4 * cl01(lf / 90);
      mansionDark = false;
      P.push({
        who: 'youngman',
        p: [-2.85, 0, 6.35],
        act: 'cheer',
        expr: 'grin',
        talk: true,
        gaze: spiteFocus,
      });
      P.push({
        who: 'mechanic',
        p: [-0.85, 0, 6.4],
        act: 'present',
        expr: 'happy',
        gaze: spiteFocus,
      });
      P.push({
        who: 'banker',
        p: [2.1, 0, 6.35],
        act: 'shrug',
        expr: 'shock',
        gaze: spiteFocus,
      });
      break;
    }

    case 'block': {
      mansionScale = 1;
      spiteFloors = 4;
      const wSlammed = W('block', 'slammed');
      mansionDark = lf >= wSlammed - 3;
      P.push({
        who: 'banker',
        p: [1.85, 0, 6.35],
        act: mansionDark ? 'slump' : 'lookSide',
        expr: 'shock',
        gaze: mansionFocus,
      });
      P.push({
        who: 'youngman',
        p: [-1.5, 0, 6.35],
        act: 'cross',
        expr: 'smug',
        talk: true,
        gaze: spiteFocus,
      });
      break;
    }

    case 'dark': {
      intMode = 'mansionDark';
      const wStared = W('dark', 'stared');
      const wFroze = W('dark', 'froze');
      showBlocked = lf >= wStared - 3;
      P.push({
        who: 'banker',
        p: [INT_X - 2.05, 0, INT_Z - 1.25],
        ...seq(lf, [[0, 'lookSide', 'worried'], [Math.max(0, wStared - 2), 'idle', 'shock']]),
        talk: lf < wFroze,
        gaze: [INT_X - 0.4, 2.0, INT_Z - 4.8],
      });
      break;
    }

    case 'karma': {
      mansionScale = 1;
      spiteFloors = 4;
      mansionDark = true;
      const wStill = W('karma', 'still');
      P.push({
        who: 'youngman',
        p: [-0.9, 0, 6.25],
        ...seq(lf, [[0, 'present', 'proud'], [wStill, 'cheer', 'happy']]),
        talk: true,
        gaze: 'cam',
      });
      P.push({who: 'banker', p: [2.15, 0, 6.35], act: 'slump', expr: 'sad', gaze: spiteFocus});
      P.push({who: 'woman', p: [-2.4, 0, 6.45], act: 'cheer', expr: 'happy', gaze: spiteFocus});
      P.push({who: 'youngwoman', p: [-1.65, 0, 6.5], act: 'wave', expr: 'happy', gaze: spiteFocus});
      P.push({who: 'grandma', p: [-0.15, 0, 6.45], act: 'cheer', expr: 'happy', gaze: spiteFocus});
      P.push({who: 'shopper2', p: [0.65, 0, 6.45], act: 'bounce', expr: 'happy', gaze: spiteFocus});
      P.push({who: 'kid', p: [1.4, 0, 6.5], act: 'cheer', expr: 'happy', gaze: spiteFocus});

      things.placards = [
        {p: [-2.4, 1.55, 6.45], text: '10 FT WIDE!'},
        {p: [0.65, 1.55, 6.45], text: 'SPITE HOUSE!'},
      ];
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra,
    cars: K,
    meters: Mt,
    things,
    clock: 9 + f / 30 / 120,
    nStoryCars: K.length,
    intMode,
    mansionScale,
    spiteFloors,
    mansionDark,
    showBlocked,
  };
}
