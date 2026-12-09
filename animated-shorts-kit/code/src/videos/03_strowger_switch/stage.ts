// Staging for "The Petty Revenge That Invented Phone Dialing" (Almon Strowger).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {INT_X, INT_Z} from './solids';

export {TOTAL, shotAt};

export type IntMode = 'workshop' | 'switchboard';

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
  wiperAngle: number;
  spark: boolean;
  showRotary: boolean;
  dialSpin: number;
  plugSteal: number;
  rivalClosed: boolean;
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
  let wiperAngle = 0;
  let spark = false;
  let showRotary = false;
  let dialSpin = 0;
  let plugSteal = 0;
  let rivalClosed = false;
  const extra: string[] = [];

  const bench: V3 = [INT_X, 0.9, INT_Z - 1.5];
  const phoneSpot: V3 = [-1.0, 0.95, 5.7];

  switch (s.name) {
    case 'hook': {
      intMode = 'workshop';
      wiperAngle = (lf / 30) * 1.4;
      spark = lf % 18 < 4;
      const wRuin = W('hook', 'ruin');
      P.push({
        who: 'magee',
        p: [INT_X - 0.42, 0, INT_Z - 2.75],
        ...seq(lf, [[0, 'point', 'angry'], [wRuin, 'wink', 'smirk']]),
        talk: true,
        gaze: [INT_X + 0.38, 0.85, INT_Z - 1.45],
      });
      if (lf >= wRuin - 6) {
        things.bulb = {p: [INT_X + 0.15, 1.95, INT_Z - 2.75], k: Math.min(1, (lf - (wRuin - 6)) / 6)};
      }
      break;
    }

    case 'shop':
    case 'rival':
    case 'worse': {
      const isRival = s.name === 'rival';
      const isWorse = s.name === 'worse';
      const wAnother = isWorse ? W('worse', 'another') : 999;
      const wEvery = isWorse ? W('worse', 'every') : 999;

      P.push({
        who: 'magee',
        p: [-2.25, 0, 6.25],
        act: isWorse ? 'slump' : 'think',
        expr: isWorse ? 'sad' : 'worried',
        gaze: phoneSpot,
      });
      P.push({
        who: 'banker',
        p: [5.55, 0, 6.25],
        act: isRival ? 'cheer' : isWorse ? 'present' : 'cross',
        expr: isRival || isWorse ? 'smug' : 'proud',
        talk: isRival,
        gaze: [-2.25, 1, 6.25],
      });
      P.push({
        who: 'youngman',
        p: [6.85, 0, 6.45],
        act: isWorse && lf < wAnother ? 'lookSide' : 'wave',
        expr: 'happy',
        gaze: [5.55, 1, 6.25],
      });
      P.push({
        who: 'grandma',
        p: [7.85, 0, 6.35],
        act: isWorse && lf >= wAnother ? 'present' : 'idle',
        expr: 'happy',
        gaze: [5.55, 1, 6.25],
      });
      P.push({
        who: 'woman',
        p: [8.35, 0, 6.5],
        act: isWorse && lf >= wEvery ? 'cheer' : 'idle',
        expr: 'happy',
        gaze: [5.55, 1, 6.25],
      });
      if (isWorse) {
        things.coins = [{p: [6.05, 1.08, 6.3], n: 3, t: lf / 30}];
      }
      break;
    }

    case 'switchboard':
    case 'steal': {
      intMode = 'switchboard';
      const isSteal = s.name === 'steal';
      const wPlugged = isSteal ? W('steal', 'plugged') : 999;
      plugSteal = isSteal ? Math.min(1, Math.max(0.15, (lf - Math.max(0, wPlugged - 12)) / 12)) : 0.12;

      P.push({
        who: 'mary',
        p: [INT_X - 2.05, 0, INT_Z - 0.85],
        act: isSteal && lf >= wPlugged ? 'wink' : 'point',
        expr: isSteal ? 'smirk' : 'proud',
        talk: true,
        gaze: bench,
      });
      P.push({
        who: 'banker',
        p: [INT_X + 2.05, 0, INT_Z - 0.85],
        act: isSteal ? 'cheer' : 'cross',
        expr: 'smug',
        gaze: bench,
      });
      break;
    }

    case 'workshop':
    case 'analogy':
    case 'dial': {
      intMode = 'workshop';
      const isAnalogy = s.name === 'analogy';
      const isDial = s.name === 'dial';
      showRotary = isDial;
      wiperAngle = isAnalogy || isDial ? (lf / 30) * 3.8 : (lf / 30) * 0.8;
      spark = (isAnalogy || isDial) && lf % 9 < 3;
      dialSpin = isDial ? (lf / 30) * 2.6 : 0;

      P.push({
        who: 'magee',
        p: [isDial ? INT_X : INT_X - 0.42, 0, INT_Z - 2.75],
        act: isDial ? 'present' : isAnalogy ? 'point' : 'eureka',
        expr: isDial ? 'proud' : isAnalogy ? 'happy' : 'angry',
        talk: true,
        gaze: isDial ? bench : [INT_X + 0.38, 0.85, INT_Z - 1.45],
      });
      if (s.name === 'workshop') {
        const wPins = W('workshop', 'pins');
        if (lf >= wPins - 6) {
          things.bulb = {p: [INT_X + 0.15, 1.95, INT_Z - 2.75], k: Math.min(1, (lf - (wPins - 6)) / 6)};
        }
      }
      break;
    }

    case 'karma': {
      rivalClosed = true;
      const wCrooked = W('karma', 'crooked');
      P.push({
        who: 'magee',
        p: [-0.85, 0, 6.25],
        ...seq(lf, [[0, 'present', 'proud'], [wCrooked, 'cheer', 'happy']]),
        talk: true,
        gaze: 'cam',
      });
      P.push({who: 'youngman', p: [-2.25, 0, 6.45], act: 'cheer', expr: 'happy', gaze: [-0.85, 1, 6.25]});
      P.push({who: 'youngwoman', p: [-1.55, 0, 6.55], act: 'bounce', expr: 'happy', gaze: [-0.85, 1, 6.25]});
      P.push({who: 'grandma', p: [0.3, 0, 6.5], act: 'wave', expr: 'happy', gaze: [-0.85, 1, 6.25]});
      P.push({who: 'woman', p: [1.15, 0, 6.35], act: 'cheer', expr: 'happy', gaze: [-0.85, 1, 6.25]});
      P.push({who: 'kid', p: [1.95, 0, 6.5], act: 'bounce', expr: 'happy', gaze: [-0.85, 1, 6.25]});

      P.push({who: 'mary', p: [6.15, 0, 6.25], act: 'slump', expr: 'sad', gaze: [-0.85, 1, 6.25]});
      P.push({who: 'banker', p: [7.45, 0, 6.3], act: 'slump', expr: 'angry', gaze: [6.15, 1, 6.25]});

      things.placards = [
        {p: [-2.4, 1.55, 6.45], text: 'DIAL NOW!'},
        {p: [1.95, 1.55, 6.35], text: '80 YEARS!'},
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
    clock: 10 + f / 30 / 120,
    nStoryCars: K.length,
    intMode,
    wiperAngle,
    spark,
    showRotary,
    dialSpin,
    plugSteal,
    rivalClosed,
  };
}
