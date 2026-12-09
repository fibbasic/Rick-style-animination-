// Staging for "The Spiteful Chef Who Invented the Potato Chip" (George Crum).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {INT_X, INT_Z} from './solids';

export {TOTAL, shotAt};

export type IntMode = 'kitchen' | 'dining';
export type PanMode = 'soggy' | 'slice' | 'fry' | 'salt';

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
  panMode: PanMode;
  crispyBowl: boolean;
  showCrunch: boolean;
  chipsOut: boolean;
};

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
  let panMode: PanMode = 'fry';
  let crispyBowl = false;
  let showCrunch = false;
  let chipsOut = false;
  const extra: string[] = [];

  const skillet: V3 = [INT_X + 0.45, 0.85, INT_Z - 1.45];
  const diningCenter: V3 = [INT_X, 0.82, INT_Z - 1.45];

  switch (s.name) {
    case 'hook': {
      intMode = 'kitchen';
      panMode = 'fry';
      const wRuin = W('hook', 'ruin');
      P.push({
        who: 'goldman',
        p: [INT_X - 0.55, 0, INT_Z - 2.65],
        ...seq(lf, [[0, 'point', 'angry'], [wRuin, 'wink', 'smirk']]),
        talk: true,
        gaze: skillet,
      });
      if (lf >= wRuin - 6) {
        things.bulb = {p: [INT_X + 0.05, 1.95, INT_Z - 2.65], k: Math.min(1, (lf - (wRuin - 6)) / 6)};
      }
      break;
    }

    case 'diner': {
      P.push({
        who: 'goldman',
        p: [-2.15, 0, 6.25],
        act: 'present',
        expr: 'proud',
        talk: true,
        gaze: [-1.0, 0.8, 5.7],
      });
      P.push({
        who: 'youngman',
        p: [0.35, 0, 6.35],
        act: 'wave',
        expr: 'happy',
        gaze: [-1.0, 0.8, 5.7],
      });
      break;
    }

    case 'snob':
    case 'worse': {
      intMode = 'dining';
      crispyBowl = false;
      const isWorse = s.name === 'worse';
      const wAnother = isWorse ? W('worse', 'another') : 999;
      const wThree = isWorse ? W('worse', 'three') : 999;

      P.push({
        who: 'banker',
        p: [INT_X - 1.95, 0, INT_Z - 0.75],
        act: isWorse && lf >= wThree ? 'point' : 'shrug',
        expr: isWorse ? 'smug' : 'angry',
        talk: true,
        gaze: diningCenter,
      });
      P.push({
        who: 'goldman',
        p: [INT_X + 1.95, 0, INT_Z - 0.75],
        act: isWorse && lf >= wAnother ? 'slump' : 'think',
        expr: isWorse ? 'sad' : 'worried',
        gaze: [INT_X - 1.95, 1, INT_Z - 0.75],
      });
      P.push({
        who: 'woman',
        p: [INT_X - 0.55, 0, INT_Z - 2.6],
        act: isWorse ? 'shrug' : 'lookSide',
        expr: 'shock',
        gaze: diningCenter,
      });
      P.push({
        who: 'grandma',
        p: [INT_X + 0.55, 0, INT_Z - 2.6],
        act: 'idle',
        expr: 'worried',
        gaze: diningCenter,
      });
      break;
    }

    case 'turn':
    case 'snap':
    case 'fry':
    case 'salt': {
      intMode = 'kitchen';
      panMode =
        s.name === 'turn'
          ? 'soggy'
          : s.name === 'snap'
            ? 'slice'
            : s.name === 'fry'
              ? 'fry'
              : 'salt';
      P.push({
        who: 'goldman',
        p: [INT_X - 0.55, 0, INT_Z - 2.65],
        act: s.name === 'turn' ? 'think' : s.name === 'snap' ? 'eureka' : s.name === 'fry' ? 'point' : 'wink',
        expr: s.name === 'turn' ? 'angry' : s.name === 'salt' ? 'smirk' : 'angry',
        talk: true,
        gaze: skillet,
      });
      if (s.name === 'snap') {
        const wShaved = W('snap', 'shaved');
        if (lf >= wShaved - 5) {
          things.bulb = {p: [INT_X + 0.05, 1.95, INT_Z - 2.65], k: Math.min(1, (lf - (wShaved - 5)) / 5)};
        }
      }
      if (s.name === 'salt') {
        P.push({
          who: 'youngman',
          p: [INT_X + 2.05, 0, INT_Z - 1.15],
          act: 'present',
          expr: 'happy',
          gaze: skillet,
        });
      }
      break;
    }

    case 'crunch': {
      intMode = 'dining';
      crispyBowl = true;
      const wCrunch = W('crunch', 'crunch');
      const wFroze = W('crunch', 'froze');
      showCrunch = lf >= Math.max(0, wCrunch - 2);

      P.push({
        who: 'banker',
        p: [INT_X - 1.95, 0, INT_Z - 0.75],
        ...seq(lf, [[0, 'point', 'smug'], [Math.max(0, wFroze - 4), 'idle', 'shock']]),
        talk: lf < wFroze,
        gaze: diningCenter,
      });
      P.push({
        who: 'goldman',
        p: [INT_X + 1.95, 0, INT_Z - 0.75],
        act: lf >= wFroze ? 'cheer' : 'cross',
        expr: lf >= wFroze ? 'happy' : 'smirk',
        gaze: [INT_X - 1.95, 1, INT_Z - 0.75],
      });
      P.push({
        who: 'woman',
        p: [INT_X - 0.55, 0, INT_Z - 2.6],
        act: lf >= wFroze ? 'cheer' : 'lookSide',
        expr: 'happy',
        gaze: diningCenter,
      });
      P.push({
        who: 'grandma',
        p: [INT_X + 0.55, 0, INT_Z - 2.6],
        act: lf >= wFroze ? 'wave' : 'idle',
        expr: 'happy',
        gaze: diningCenter,
      });
      break;
    }

    case 'karma': {
      chipsOut = true;
      const wInvented = W('karma', 'invented');
      P.push({
        who: 'goldman',
        p: [-0.85, 0, 6.25],
        ...seq(lf, [[0, 'present', 'proud'], [wInvented, 'cheer', 'happy']]),
        talk: true,
        gaze: 'cam',
      });
      P.push({who: 'banker', p: [-2.35, 0, 6.45], act: 'cheer', expr: 'happy', gaze: [-0.85, 1, 6.25]});
      P.push({who: 'youngman', p: [-1.65, 0, 6.55], act: 'bounce', expr: 'happy', gaze: [-0.85, 1, 6.25]});
      P.push({who: 'woman', p: [0.35, 0, 6.45], act: 'wave', expr: 'happy', gaze: [-0.85, 1, 6.25]});
      P.push({who: 'youngwoman', p: [1.15, 0, 6.4], act: 'cheer', expr: 'happy', gaze: [-0.85, 1, 6.25]});
      P.push({who: 'grandma', p: [1.9, 0, 6.5], act: 'cheer', expr: 'happy', gaze: [-0.85, 1, 6.25]});
      P.push({who: 'kid', p: [2.65, 0, 6.45], act: 'bounce', expr: 'happy', gaze: [-0.85, 1, 6.25]});

      things.placards = [
        {p: [-2.45, 1.55, 6.45], text: '4 BOWLS!'},
        {p: [2.25, 1.55, 6.4], text: 'CHIPS!'},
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
    clock: 11 + f / 30 / 120,
    nStoryCars: K.length,
    intMode,
    panMode,
    crispyBowl,
    showCrunch,
    chipsOut,
  };
}
