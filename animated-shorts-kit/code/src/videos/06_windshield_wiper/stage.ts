// Staging for "The Woman Who Invented Windshield Wipers" (Mary Anderson).
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {TRAM_FLOOR, type TramP, type WeatherP, type WiperP} from '../../engine/kits/streetcar/streetcar';
import {INT_X, INT_Z, TRAM_Z} from './solids';

export {TOTAL, shotAt};

export type IntMode = 'sketch' | 'worse' | 'turn' | 'patent';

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
  lf: number;
  tram: TramP | null;
  snowK: number;
  weather: WeatherP | null;
  wipers: WiperP[];
};

const cl01 = (x: number) => Math.max(0, Math.min(1, x));

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = Math.max(0, s.lf);
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const wipers: WiperP[] = [];
  const things: Things = {};

  let intMode: IntMode | null = null;
  let tram: TramP | null = null;
  let snowK = 0;
  let weather: WeatherP | null = null;
  const extra: string[] = [];

  const deskFocus: V3 = [INT_X + 0.35, 0.96, INT_Z - 1.45];

  switch (s.name) {
    case 'hook':
    case 'tram': {
      const isTram = s.name === 'tram';
      const tramX = isTram ? -0.4 + Math.min(0.6, lf * 0.004) : -0.8 + Math.min(0.8, lf * 0.008);
      const snowVal = isTram ? 0.92 : 0.78 + 0.15 * Math.sin(lf * 0.1);
      snowK = 0.85;
      tram = {
        p: [tramX, 0, TRAM_Z],
        ry: 0,
        snowL: snowVal,
        snowR: snowVal,
        spin: lf * 0.14,
        cut: 1,
      };
      weather = {
        kind: 'snow',
        amt: 0.85,
        c: [tramX, 2.0, TRAM_Z],
        skip: [[tramX - 4.4, tramX + 4.4, TRAM_Z - 1.3, TRAM_Z + 1.3, 2.65]],
      };
      // Far parked cars far down the block, clear of tram & camera
      K.push(
        {p: [-29.25, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
        {p: [24.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'},
      );

      // Driver on front platform leaning out to wipe snow (inCar marks tram floor deck)
      P.push({
        who: 'man',
        p: [tramX + 3.9, TRAM_FLOOR, TRAM_Z + 0.1],
        inCar: true,
        act: lf % 50 < 25 ? 'pull' : 'wave',
        expr: 'angry',
        talk: !isTram,
        dir: 1,
        gaze: [tramX + 4.6, 1.8, TRAM_Z],
      });
      // Mary inside cutaway streetcar watching the driver
      P.push({
        who: 'mary',
        p: [tramX + 1.9, TRAM_FLOOR, TRAM_Z - 0.15],
        inCar: true,
        act: isTram ? 'think' : 'lookSide',
        expr: 'worried',
        talk: isTram,
        gaze: [tramX + 3.9, TRAM_FLOOR + 1.2, TRAM_Z + 0.1],
      });
      // Passenger shivering inside
      P.push({
        who: 'oldman',
        p: [tramX + 0.85, TRAM_FLOOR, TRAM_Z - 0.55],
        sit: true,
        inCar: true,
        act: 'tired',
        expr: 'sad',
        gaze: [tramX + 3.9, TRAM_FLOOR + 1.2, TRAM_Z + 0.1],
      });
      break;
    }

    case 'sketch':
    case 'turn':
    case 'patent': {
      intMode = s.name;
      const wAction = s.name === 'sketch' ? W('sketch', 'pitched') : s.name === 'turn' ? W('turn', 'sweeps') : W('patent', 'patent');
      P.push({
        who: 'mary',
        p: [INT_X - 0.55, 0, INT_Z - 2.65],
        ...seq(lf, [
          [0, s.name === 'turn' ? 'think' : 'point', 'smirk'],
          [wAction, s.name === 'patent' ? 'proud' : 'eureka', 'happy'],
        ]),
        talk: true,
        gaze: deskFocus,
      });
      if (s.name === 'sketch' && lf >= wAction - 4) {
        things.bulb = {p: [INT_X - 0.55, 1.9, INT_Z - 2.65], k: cl01((lf - (wAction - 4)) / 5)};
      }
      break;
    }

    case 'worse': {
      intMode = 'worse';
      const wBack = W('worse', 'Not');
      P.push({
        who: 'mary',
        p: [INT_X - 2.0, 0, INT_Z - 1.15],
        act: lf >= wBack ? 'slump' : 'present',
        expr: lf >= wBack ? 'sad' : 'worried',
        gaze: [INT_X + 0.05, 1.0, INT_Z - 1.4],
      });
      P.push({
        who: 'banker',
        p: [INT_X + 1.95, 0, INT_Z - 1.25],
        ...seq(lf, [[0, 'shrug', 'smug'], [wBack, 'point', 'grin']]),
        talk: true,
        gaze: [INT_X - 2.0, 1.0, INT_Z - 1.15],
      });
      P.push({
        who: 'shopper2',
        p: [INT_X + 0.85, 0, INT_Z - 2.65],
        act: 'cross',
        expr: 'smirk',
        gaze: [INT_X - 2.0, 1.0, INT_Z - 1.15],
      });
      break;
    }

    case 'boom':
    case 'rain':
    case 'copy': {
      const isRain = s.name !== 'boom';
      const roll = s.name === 'boom' ? Math.sin(lf * 0.03) * 0.35 : 0;
      const sweep = isRain ? 0.5 + 0.5 * Math.sin(lf * 0.22) : 0;
      const wetAmt = s.name === 'boom' ? 0.75 : Math.max(0.15, 0.85 - sweep * 0.65);

      // Hero wiper car at x=-1.75 (windscreen faces +x/+z camera); wide open sightline at x=+0.6..+4.2 for sidewalk actors
      const c1: CarP = {p: [-7.4 + roll, 0, 11.7], ry: 0, col: '#2f4f6a'};
      const c2: CarP = {p: [-1.75 + roll, 0, 11.7], ry: 0, col: '#a8443a'};
      const c3: CarP = {p: [6.8 + roll, 0, 11.7], ry: 0, col: '#3f6a4a'};
      K.push(c1, c2, c3);
      wipers.push(
        {c: c1, a: sweep, wiper: isRain, wet: wetAmt},
        {c: c2, a: sweep, wiper: isRain, wet: wetAmt},
        {c: c3, a: sweep, wiper: isRain, wet: wetAmt},
      );
      weather = {
        kind: 'rain',
        amt: 0.9,
        c: [-0.1, 2.2, 10.0],
      };

      if (s.name === 'rain') {
        const wSaw = W('rain', 'saw');
        P.push({
          who: 'youngman',
          p: [0.85, 0, 7.75],
          ...seq(lf, [[0, 'think', 'worried'], [Math.max(0, wSaw - 3), 'eureka', 'shock']]),
          talk: true,
          gaze: c2.p,
        });
        P.push({
          who: 'woman',
          p: [1.9, 0, 7.8],
          act: lf >= wSaw ? 'cheer' : 'lookSide',
          expr: lf >= wSaw ? 'happy' : 'shock',
          gaze: c2.p,
        });
      } else if (s.name === 'copy') {
        P.push({
          who: 'mary',
          p: [0.85, 0, 7.75],
          act: 'slump',
          expr: 'sad',
          gaze: c2.p,
        });
        P.push({
          who: 'banker',
          p: [1.95, 0, 7.8],
          act: 'present',
          expr: 'grin',
          talk: true,
          gaze: c2.p,
        });
      } else {
        P.push({
          who: 'mary',
          p: [0.85, 0, 7.75],
          act: 'point',
          expr: 'worried',
          talk: true,
          gaze: c2.p,
        });
        P.push({
          who: 'woman',
          p: [1.9, 0, 7.8],
          act: 'shrug',
          expr: 'shock',
          gaze: c2.p,
        });
      }
      break;
    }

    case 'karma': {
      const sweep = 0.5 + 0.5 * Math.sin(lf * 0.24);
      const c1: CarP = {p: [-7.8, 0, 11.7], ry: 0, col: '#2f4f6a'};
      const c2: CarP = {p: [-2.1, 0, 11.7], ry: 0, col: '#a8443a'};
      const c3: CarP = {p: [7.5, 0, 11.7], ry: 0, col: '#c9a24a'};
      K.push(c1, c2, c3);
      wipers.push(
        {c: c1, a: sweep, wiper: true, wet: 0.1},
        {c: c2, a: sweep, wiper: true, wet: 0.1},
        {c: c3, a: sweep, wiper: true, wet: 0.1},
      );

      const wWorthless = W('karma', 'laughed');
      P.push({
        who: 'mary',
        p: [0.65, 0, 6.65],
        ...seq(lf, [[0, 'present', 'proud'], [wWorthless, 'cheer', 'happy']]),
        talk: true,
        gaze: 'cam',
      });
      P.push({who: 'banker', p: [3.2, 0, 6.8], act: 'slump', expr: 'sad', gaze: [0.65, 1, 6.65]});
      P.push({who: 'woman', p: [-0.6, 0, 6.75], act: 'cheer', expr: 'happy', gaze: c2.p});
      P.push({who: 'youngman', p: [0.02, 0, 6.85], act: 'wave', expr: 'happy', gaze: c2.p});
      P.push({who: 'grandma', p: [1.3, 0, 6.75], act: 'cheer', expr: 'happy', gaze: c2.p});
      P.push({who: 'shopper2', p: [1.95, 0, 6.85], act: 'bounce', expr: 'happy', gaze: c2.p});
      P.push({who: 'kid', p: [2.55, 0, 6.85], act: 'cheer', expr: 'happy', gaze: c2.p});

      things.placards = [
        {p: [-0.6, 2.05, 6.75], text: 'PATENT #743,801'},
        {p: [1.95, 2.08, 6.85], text: 'EVERY CAR!'},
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
    lf,
    tram,
    snowK,
    weather,
    wipers,
  };
}
