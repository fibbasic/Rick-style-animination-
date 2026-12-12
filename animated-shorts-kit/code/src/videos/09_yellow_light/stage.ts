// Per-frame staging for 09_yellow_light: Garrett Morgan's 3-light traffic signal story.
// Distinct head shapes, expressive acting, 3-step escalations, and clean street/workshop clearances.
import {TOTAL, shotAt, W, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import {LANE_E, LANE_W} from '../../engine/kits/downtown/townData';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};

export type SignalSpec = {
  p: V3;
  lit: 'red' | 'yellow' | 'green' | 'none';
  threeLight: boolean;
  armUp: number;
};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  signal: SignalSpec | null;
  extraSignals: V3[];
  protoSignal: SignalSpec | null;
  workshopBulb: V3 | null;
  bulbScale: number;
  rug: V3 | null;
  smokes: V3[];
  patent: V3 | null;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const sm01 = (t: number) => {
  const x = cl(t);
  return x * x * (3 - 2 * x);
};

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const len = Math.max(1, s.len);
  const u = cl(s.t);
  const gt = f / 30;

  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  let clock = 10.2 + gt / 90;

  let signal: SignalSpec | null = null;
  const extraSignals: V3[] = [];
  let protoSignal: SignalSpec | null = null;
  let workshopBulb: V3 | null = null;
  let bulbScale = 0;
  let rug: V3 | null = null;
  const smokes: V3[] = [];
  let patent: V3 | null = null;

  switch (s.name) {
    case 'hook': {
      // Garrett Morgan proudly presents the glowing yellow light at the corner while shopper2 fumes on the sidewalk
      signal = {p: [2.2, 0, 8.05], lit: 'yellow', threeLight: true, armUp: 1};
      K.push(
        {p: [-5.2, 0, LANE_E], ry: 0, col: '#2f4f6a', driver: 'banker'},
        {p: [15.5, 0, 9.45], ry: Math.PI, col: '#a8443a'},
      );
      P.push({
        who: 'magee',
        p: [1.35, 0, 6.85],
        ...seq(lf, [[0, 'present', 'proud'], [W('hook', 'yellow'), 'wink', 'happy']]),
        gaze: 'cam',
      });
      P.push({
        who: 'shopper2',
        p: [3.25, 0, 6.85],
        dir: -1,
        ...seq(lf, [[0, 'cross', 'angry'], [W('hook', 'hated'), 'shrug', 'angry']]),
        gaze: [2.2, 2.75, 8.05],
      });
      break;
    }

    case 'chaos': {
      // Old 2-light signal snaps straight green -> red with zero warning outside Five & Dime; speeding cars zoom past
      const redF = W('chaos', 'red');
      signal = {p: [-20.8, 0, 8.05], lit: lf < redF ? 'green' : 'red', threeLight: false, armUp: 0};
      const cx1 = lerp(-36, -12, sm01(u));
      const cx2 = lerp(-8, -32, sm01(u));
      K.push(
        {p: [cx1, 0, LANE_E], ry: 0, col: '#b2391f', driver: 'rancher', spin: cx1 * 3.1},
        {p: [cx2, 0, LANE_W], ry: Math.PI, col: '#2f4f6a', driver: 'man', spin: -cx2 * 3.1},
      );
      P.push({
        who: 'cop',
        p: [-21.85, 0, 6.65],
        ...seq(lf, [[0, 'point', 'worried'], [redF, 'shrug', 'surprised']]),
        gaze: lf < redF ? [-20.8, 2.75, 8.05] : [cx1, 1.0, LANE_E],
      });
      P.push({
        who: 'grandma',
        p: [-19.85, 0, 6.45],
        dir: -1,
        ...seq(lf, [[0, 'think', 'worried'], [W('chaos', 'zero'), 'slump', 'surprised']]),
        gaze: [cx1, 1.0, LANE_E],
      });
      break;
    }

    case 'crash': {
      // 3-step pileup outside RIALTO theater between lamps (-33.75 .. -24.75): 1 sedan -> 2nd sedan -> 3 piled drivers with smoke puffs
      const twoF = W('crash', 'another.');
      const threeF = W('crash', 'three');
      signal = {p: [-20.8, 0, 8.05], lit: 'red', threeLight: false, armUp: 0};
      const c2x = lerp(-15.8, -20.8, sm01(cl((lf - twoF * 0.75) / Math.max(15, threeF - twoF * 0.75))));
      K.push(
        {p: [-32.4, 0, LANE_E], ry: 0.12, col: '#2b2a33', driver: 'banker'},
        {p: [-27.4, 0, LANE_E], ry: -0.1, col: '#a8443a', driver: 'rancher'},
        {p: [c2x, 0, LANE_E], ry: 0.08, col: '#c9a24a', driver: 'youngman'},
      );
      smokes.push([-31.8, 1.35, LANE_E]);
      if (lf >= twoF * 0.6) smokes.push([-27.0, 1.35, LANE_E]);
      if (lf >= threeF * 0.8) smokes.push([c2x - 0.5, 1.35, LANE_E]);

      P.push({
        who: 'banker',
        p: [-32.4, 0, 6.25],
        ...seq(lf, [[0, 'shrug', 'angry'], [threeF, 'point', 'angry']]),
        gaze: [-32.4, 1.0, LANE_E],
      });
      P.push({
        who: 'rancher',
        p: [-30.2, 0, 6.0],
        ...seq(lf, [[0, 'think', 'worried'], [twoF, 'shrug', 'surprised']]),
        gaze: [-27.4, 1.0, LANE_E],
      });
      P.push({
        who: 'woman',
        p: [-28.2, 0, 6.0],
        dir: -1,
        ...seq(lf, [[0, 'idle', 'surprised'], [threeF, 'cheer', 'surprised']]),
        gaze: [c2x, 1.0, LANE_E],
      });
      break;
    }

    case 'turn': {
      // Garrett Morgan inside his workshop (x=12): lightbulb pops on, 3-light brass prototype activates amber arm
      const wiredF = W('turn', 'wired');
      const amberF = W('turn', 'amber');
      const armT = sm01((lf - amberF * 0.7) / 14);
      protoSignal = {
        p: [12.46, 0, -0.34],
        lit: lf >= amberF ? 'yellow' : lf >= wiredF ? 'green' : 'none',
        threeLight: true,
        armUp: armT,
      };
      workshopBulb = [11.72, 1.98, -0.36];
      bulbScale = lf >= wiredF * 0.65 ? sm01((lf - wiredF * 0.65) / 8) : 0;
      K.push({p: [-14.0, 0, 9.45], ry: Math.PI, col: '#2f4f6a'});
      P.push({
        who: 'magee',
        p: [11.72, 0, -0.36],
        ...seq(lf, [[0, 'think', 'neutral'], [wiredF, 'eureka', 'happy'], [amberF, 'present', 'proud']]),
        gaze: lf >= amberF ? 'cam' : [12.46, 1.25, -0.34],
      });
      break;
    }

    case 'analogy': {
      // "You see..." sidewalk demonstration: crimson runner rug yanks back as paperboy tries to stop
      const pullF = W('analogy', 'pulling');
      const freezeF = W('analogy', 'zero');
      const pullT = sm01((lf - pullF) / 18);
      rug = [lerp(0.55, -0.15, pullT), 0, 6.45];
      K.push({p: [15.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'});
      P.push({
        who: 'magee',
        p: [-0.95, 0, 6.45],
        ...seq(lf, [[0, 'present', 'neutral'], [pullF, 'point', 'smirk']]),
        talk: lf < freezeF,
        gaze: lf < pullF ? 'cam' : [0.55, 0.7, 6.45],
      });
      P.push({
        who: 'paperboy',
        p: [lerp(1.45, 0.52, sm01(cl(lf / Math.max(16, pullF + 10)))), 0, 6.45],
        dir: -1,
        pace: 2.3,
        ...seq(lf, [[0, 'walk', 'happy'], [pullF + 4, 'shrug', 'surprised'], [freezeF, 'slump', 'surprised']]),
        gaze: lf >= freezeF ? 'cam' : [-0.95, 1.0, 6.45],
      });
      break;
    }

    case 'mock': {
      // Curbside signal mocked: shopper2 scoffs "What a waste!", woman points and yells "Just drive!", Morgan slumps
      const scoffF = W('mock', 'scoffed,');
      const wasteF = W('mock', 'waste!"');
      const yelledF = W('mock', 'yelled,');
      const driveF = W('mock', 'drive!"');
      signal = {p: [2.2, 0, 8.05], lit: 'yellow', threeLight: true, armUp: 1};
      K.push(
        {p: [-8.5, 0, 9.45], ry: Math.PI, col: '#a8443a'},
        {p: [15.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
      );
      P.push({
        who: 'shopper2',
        p: [0.35, 0, 6.85],
        ...seq(lf, [[0, 'cross', 'smug'], [yelledF, 'shrug', 'smirk']]),
        talk: lf >= scoffF && lf <= wasteF + 4,
        gaze: lf <= wasteF + 6 ? 'cam' : [2.2, 2.75, 8.05],
      });
      P.push({
        who: 'woman',
        p: [4.05, 0, 6.85],
        dir: -1,
        ...seq(lf, [[0, 'idle', 'smirk'], [yelledF, 'point', 'angry']]),
        talk: lf >= yelledF && lf <= driveF + 4,
        gaze: lf >= yelledF ? 'cam' : [2.2, 2.75, 8.05],
      });
      P.push({
        who: 'magee',
        p: [1.45, 0, 5.15],
        ...seq(lf, [[0, 'think', 'worried'], [driveF, 'slump', 'sad']]),
        gaze: [2.2, 1.1, 7.0],
      });
      break;
    }

    case 'worry': {
      // Golden-hour 4:50 -> 4:58 deadline beside StreetClock [10.6, 0, 7.75] and signal [11.75, 0, 8.05]
      clock = lerp(4.83, 4.96, u);
      signal = {p: [11.85, 0, 8.05], lit: 'yellow', threeLight: true, armUp: 1};
      const passX = lerp(-6, 20, u);
      K.push(
        {p: [passX, 0, LANE_E], ry: 0, col: '#2f4f6a', driver: 'man', spin: passX * 3},
        {p: [-14.0, 0, 9.45], ry: Math.PI, col: '#a8443a'},
      );
      P.push({
        who: 'magee',
        p: [9.55, 0, 6.45],
        ...seq(lf, [[0, 'think', 'worried'], [W('worry', 'delay'), 'slump', 'sad']]),
        gaze: 'cam',
      });
      break;
    }

    case 'test': {
      // 4:55 PM clutch save: signal switches Green -> Amber at "amber", speeding banker brakes smoothly before cross traffic clears!
      clock = 4.92;
      const ambF = W('test', 'amber');
      const timeF = W('test', 'time');
      signal = {p: [2.2, 0, 8.05], lit: lf < ambF ? 'green' : 'yellow', threeLight: true, armUp: lf >= ambF ? sm01((lf - ambF) / 10) : 0};
      const brakeT = sm01(cl(lf / Math.max(20, timeF)));
      const bx = lerp(-2.2, -0.35, brakeT);
      const rx = lerp(-0.6, -3.4, sm01(cl((lf - ambF * 0.5) / Math.max(22, len - ambF * 0.5))));
      K.push(
        {p: [bx, 0, LANE_E], ry: 0, col: '#2b2a33', driver: 'banker', spin: bx * 3},
        {p: [rx, 0, LANE_W], ry: Math.PI, col: '#3f6a4a', driver: 'rancher', spin: -rx * 3},
      );
      P.push({
        who: 'cop',
        p: [1.1, 0, 6.75],
        ...seq(lf, [[0, 'lookSide', 'worried'], [ambF, 'point', 'surprised'], [timeF, 'cheer', 'happy']]),
        gaze: lf < timeF ? [bx, 1.0, LANE_E] : 'cam',
      });
      P.push({
        who: 'magee',
        p: [2.95, 0, 6.75],
        dir: -1,
        ...seq(lf, [[0, 'think', 'worried'], [timeF, 'cheer', 'proud']]),
        gaze: lf < timeF ? [2.2, 2.75, 8.05] : 'cam',
      });
      break;
    }

    case 'boom': {
      // Twilight blue downtown: every corner glows amber + $40,000 brass patent plaque & cascading coins!
      clock = 6.2;
      signal = {p: [2.2, 0, 8.05], lit: 'yellow', threeLight: true, armUp: 1};
      extraSignals.push([-9.5, 0, 8.05], [14.5, 0, 8.05]);
      patent = [2.85, 0, 7.2];
      const cx = lerp(-10.0, -4.2, sm01(u));
      K.push(
        {p: [cx, 0, LANE_E], ry: 0, col: '#c9a24a', driver: 'youngman', spin: cx * 3},
        {p: [15.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
      );
      P.push({
        who: 'magee',
        p: [1.35, 0, 6.65],
        ...seq(lf, [[0, 'present', 'happy'], [W('boom', 'forty'), 'cheer', 'proud']]),
        gaze: 'cam',
      });
      P.push({
        who: 'banker',
        p: [3.65, 0, 6.65],
        dir: -1,
        ...seq(lf, [[0, 'present', 'happy'], [W('boom', 'forty'), 'cheer', 'happy']]),
        gaze: [1.35, 1.1, 6.65],
      });
      break;
    }

    case 'karma': {
      // Golden morning callback: formerly impatient shopper2 stands smiling patiently by his car waiting at yellow!
      clock = 9.15;
      signal = {p: [2.2, 0, 8.05], lit: 'yellow', threeLight: true, armUp: 1};
      K.push(
        {p: [-3.4, 0, 9.45], ry: 0, col: '#a8443a'},
        {p: [15.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
      );
      P.push({
        who: 'shopper2',
        p: [-0.45, 0, 7.15],
        ...seq(lf, [[0, 'idle', 'happy'], [W('karma', 'smiling'), 'cheer', 'happy']]),
        gaze: 'cam',
      });
      P.push({
        who: 'magee',
        p: [1.65, 0, 6.45],
        ...seq(lf, [[0, 'present', 'proud'], [W('karma', 'two'), 'wink', 'happy']]),
        gaze: 'cam',
      });
      P.push({who: 'woman', p: [2.65, 0, 6.45], dir: -1, act: 'wave', expr: 'happy', gaze: 'cam'});
      P.push({who: 'paperboy', p: [3.35, 0, 6.45], act: 'bounce', expr: 'happy', gaze: 'cam'});
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock,
    nStoryCars: 1,
    signal,
    extraSignals,
    protoSignal,
    workshopBulb,
    bulbScale,
    rug,
    smokes,
    patent,
  };
}
