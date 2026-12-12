// Per-frame staging for 08_midnight_sedan ("The Midnight Sedan", 1937 fictional horror).
import {TOTAL, shotAt, W, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import {LANE_E} from '../../engine/kits/downtown/townData';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  headlightCone: number;
  tailFlare: number;
  frost: number;
  mist: number;
  watch: {p: V3; sec: number} | null;
  ledger: {p: V3; open: number} | null;
  flashlight: {from: V3; to: V3; shake: number} | null;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const sm01 = (t: number) => { const x = cl(t); return x * x * (3 - 2 * x); };

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const u = cl(s.t);
  const gt = f / 30;

  const P: PersonP[] = [];
  const C: CartP[] = [];
  const X: string[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const Th: Things = {};

  // Street clock creeps ominously toward 12:00 midnight (11:57 -> 12:00 on 'turn')
  const clock =
    gt < 25.081 ? lerp(11.95, 11.995, cl(gt / 25.081)) : 12.0;

  let headlightCone = 0.85;
  let tailFlare = 0;
  let frost = 0;
  let mist = 0.55;
  let watch: Stage['watch'] = null;
  let ledger: Stage['ledger'] = null;
  let flashlight: Stage['flashlight'] = null;

  // Far distant parked cars at edges of the block (out of all story camera zones)
  const farParked: CarP[] = [
    {p: [-39.0, 0, 16.95], ry: Math.PI, col: '#2f4f6a', driver: undefined},
    {p: [39.0, 0, 16.95], ry: 0, col: '#4a3a48', driver: undefined},
  ];

  switch (s.name) {
    case 'hook': {
      // 11:59 PM outside RIALTO / FIVE & DIME: driverless black sedan glides past empty while paperboy freezes & drops paper
      // Viewed from east along street corridor (az +58..+44): paperboy on near sidewalk (-22.5, 6.4), sedan behind-left in lane (-27.8 -> -24.5, 11.7)
      const cx = lerp(-28.0, -24.8, sm01(u));
      K.push({p: [cx, 0, LANE_E], ry: 0, col: '#1c1e28', spin: (cx + 28.0) / 0.36});
      headlightCone = 1.05;
      mist = 0.78;
      P.push({
        who: 'paperboy',
        p: [-21.8, 0, 6.4],
        ...seq(lf, [[0, 'lookSide', 'worried'], [W('hook', 'nobody'), 'eureka', 'shock']]),
        dir: -1,
        gaze: [cx, 1.1, LANE_E],
      });
      break;
    }

    case 'setup': {
      // 1937 Oklahoma Avenue under the StreetClock at 11:58 PM: banker & teacher hurry anxiously before 12
      const bx = lerp(7.8, 8.9, sm01(u));
      const tx = lerp(13.8, 12.6, sm01(u));
      P.push({
        who: 'banker',
        p: [bx, 0, 6.1],
        ...seq(lf, [[0, 'walk', 'worried'], [W('setup', 'locked'), 'think', 'worried']]),
        pace: 1.05,
        gaze: [10.6, 2.8, 7.75],
      });
      P.push({
        who: 'teacher',
        p: [tx, 0, 6.1],
        ...seq(lf, [[0, 'walk', 'worried'], [W('setup', 'clock'), 'shrug', 'shock']]),
        dir: -1,
        pace: 0.98,
        gaze: [10.6, 2.8, 7.75],
      });
      const sx = lerp(22.5, 16.5, sm01(u));
      K.push({p: [sx, 0, LANE_E], ry: Math.PI, col: '#1c1e28', spin: (22.5 - sx) / 0.36});
      headlightCone = 0.7;
      mist = 0.5;
      break;
    }

    case 'worry': {
      // Officer Miller spots silent cold headlights gliding eastbound past Rialto theater
      // Camera looks from west corridor (az -62..-52): cop (-26.0, 6.4) clear, sedan further east/lane (-22.6 -> -20.2, 11.7)
      const cx = lerp(-23.0, -20.2, sm01(u));
      K.push({p: [cx, 0, LANE_E], ry: 0, col: '#1c1e28', spin: (cx + 23.0) / 0.36});
      headlightCone = 1.05;
      mist = 0.8;
      P.push({
        who: 'cop',
        p: [-26.2, 0, 6.35],
        ...seq(lf, [[0, 'lookSide', 'worried'], [W('worry', 'headlights'), 'point', 'surprised']]),
        dir: 1,
        gaze: [cx, 1.1, LANE_E],
      });
      break;
    }

    case 'worse': {
      // It trailed banker Vance & paperboy, then stopped beside HOTEL KINGKADE at midnight
      const stopT = cl(lf / Math.max(20, W('worse', 'hotel')));
      const cx = lerp(-34.8, -37.0, sm01(stopT));
      K.push({p: [cx, 0, 9.65], ry: Math.PI, col: '#1c1e28', spin: (-34.8 - cx) / 0.36});
      headlightCone = 0.95;
      mist = 0.85;
      const bx = lerp(-38.1, -38.7, sm01(u));
      const px = lerp(-39.4, -40.0, sm01(u));
      P.push({
        who: 'banker',
        p: [bx, 0, 6.8],
        ...seq(lf, [[0, 'tiredWalk', 'worried'], [W('worse', 'stopped'), 'lookSide', 'shock']]),
        dir: 1,
        sweat: true,
        gaze: [cx, 1.1, 9.65],
      });
      P.push({
        who: 'paperboy',
        p: [px, 0, 5.8],
        ...seq(lf, [[0, 'walk', 'surprised'], [W('worse', 'hotel'), 'eureka', 'shock']]),
        dir: 1,
        pace: 1.1,
        gaze: [cx, 1.1, 9.65],
      });
      break;
    }

    case 'analogy': {
      // Forgotten giant golden pocket watch ticking on the dark sidewalk beside Preacher Hayes (clear of lamp 15.75)
      watch = {p: [16.65, 0, 6.25], sec: (gt * 0.45) % 1};
      mist = 0.7;
      headlightCone = 0;
      P.push({
        who: 'preacher',
        p: [17.9, 0, 6.35],
        ...seq(lf, [[0, 'present', 'neutral'], [W('analogy', 'shadow'), 'talk', 'worried']]),
        dir: -1,
        gaze: [16.65, 0.65, 6.25],
      });
      break;
    }

    case 'turn': {
      // Preacher Hayes & mechanic inspect the dusty open 1929 town ledger between bin 13.1 and lamp 15.75
      const openT = sm01(cl(lf / 22));
      ledger = {p: [14.3, 0, 6.45], open: openT};
      mist = 0.9;
      headlightCone = 0.65;
      K.push({p: [18.5, 0, LANE_E], ry: Math.PI, col: '#1c1e28', spin: 0});
      Th.bulb = {
        p: [13.7, 1.98 + Math.sin(lf * 0.25) * 0.03, 6.15],
        k: lf >= W('turn', 'vanished') ? sm01((lf - W('turn', 'vanished')) / 8) : 0,
      };
      P.push({
        who: 'preacher',
        p: [13.7, 0, 6.15],
        ...seq(lf, [[0, 'think', 'worried'], [W('turn', 'whispered'), 'point', 'shock']]),
        gaze: [14.9, 1.0, 6.15],
      });
      P.push({
        who: 'mechanic',
        p: [15.0, 0, 6.15],
        ...seq(lf, [[0, 'lookSide', 'worried'], [W('turn', 'vanished'), 'shrug', 'shock']]),
        dir: -1,
        gaze: [13.7, 1.0, 6.15],
      });
      break;
    }

    case 'trap': {
      // Cop Miller creeps up along sidewalk beside the frosted empty sedan window (well clear of hydrant 20.5)
      K.push({p: [27.0, 0, 9.45], ry: Math.PI, col: '#1c1e28', spin: 0});
      const cz = lerp(6.35, 7.1, sm01(u));
      const creepDone = u > 0.72;
      frost = 0.45 + 0.25 * sm01(u);
      headlightCone = 0.85;
      mist = 0.95;
      flashlight = {
        from: [24.1, 1.04, cz + 0.12],
        to: [26.4, 1.28, 8.75],
        shake: Math.sin(lf * 0.65) * 0.035,
      };
      Th.ticket = {
        p: [24.15, 1.08 + Math.sin(lf * 0.22) * 0.015, cz + 0.16],
        ry: -0.65,
        s: 1.05,
      };
      P.push({
        who: 'cop',
        p: [23.8, 0, cz],
        ...(creepDone ? {act: 'point', expr: 'worried'} : {act: 'walk', expr: 'worried', pace: 0.78}),
        dir: 1,
        gaze: [26.4, 1.3, 9.2],
      });
      break;
    }

    case 'flip': {
      // Tail lights flare crimson red, frost spreads on glass, empty cabin glows ice-blue as Miller gasps!
      K.push({p: [27.0, 0, 9.45], ry: Math.PI, col: '#1c1e28', spin: 0});
      tailFlare = sm01(cl((lf - 4) / 14));
      frost = 0.7 + 0.3 * sm01(u);
      headlightCone = 1.15;
      mist = 1.0;
      P.push({
        who: 'cop',
        p: [23.7, 0, 6.95],
        ...seq(lf, [[0, 'lookSide', 'surprised'], [W('flip', 'empty'), 'eureka', 'shock']]),
        dir: 1,
        sweat: true,
        gaze: [26.4, 1.3, 9.2],
      });
      break;
    }

    case 'chase': {
      // Miller drops ticket; crowds scatter down sidewalk while empty sedan accelerates east in blue midnight fog
      const cx = lerp(-0.5, 3.2, sm01(u));
      K.push({p: [cx, 0, LANE_E], ry: 0, col: '#1c1e28', spin: (cx + 0.5) / 0.36});
      headlightCone = 1.2;
      tailFlare = 0.85;
      mist = 1.0;
      Th.ticket = {
        p: [1.6, lerp(1.0, 0.18, sm01(u)), 6.6],
        ry: lf * 0.12,
        s: 1.1,
      };
      P.push({
        who: 'cop',
        p: [1.4, 0, 7.35],
        act: 'eureka',
        expr: 'shock',
        sweat: true,
        gaze: [cx, 1.1, LANE_E],
      });
      const bx = lerp(0.0, -0.8, sm01(u));
      const nx = lerp(-1.3, -2.1, sm01(u));
      const px = lerp(-2.6, -3.4, sm01(u));
      P.push({
        who: 'banker',
        p: [bx, 0, 5.45],
        act: 'walk',
        expr: 'shock',
        dir: -1,
        pace: 1.35,
        sweat: true,
      });
      P.push({
        who: 'nurse',
        p: [nx, 0, 7.25],
        act: 'walk',
        expr: 'surprised',
        dir: -1,
        pace: 1.3,
      });
      P.push({
        who: 'paperboy',
        p: [px, 0, 5.55],
        act: 'walk',
        expr: 'shock',
        dir: -1,
        pace: 1.45,
      });
      break;
    }

    case 'karma': {
      // Chilling warning under StreetClock at 12:00: Preacher on sidewalk (x=6.6, z=6.2), sedan halts behind-right (x=11.6..9.8, z=9.65)
      // Camera from west-south corridor (az -60..-52): clear view of preacher & empty glowing cabin behind him
      const stopT = sm01(cl(lf / Math.max(24, W('karma', 'stop') + 8)));
      const cx = lerp(11.6, 9.8, stopT);
      K.push({p: [cx, 0, 9.65], ry: Math.PI, col: '#1c1e28', spin: (11.6 - cx) / 0.36});
      headlightCone = 1.25;
      mist = 0.95;
      P.push({
        who: 'preacher',
        p: [6.6, 0, 6.2],
        ...seq(lf, [[0, 'talk', 'worried'], [W('karma', 'look'), 'present', 'neutral']]),
        gaze: 'cam',
      });
      break;
    }
  }

  K.push(...farParked);
  autoGaze(P, Mt);

  return {
    people: P,
    carts: C,
    extra: X,
    cars: K,
    meters: Mt,
    things: Th,
    clock,
    nStoryCars: K.length - farParked.length,
    headlightCone,
    tailFlare,
    frost,
    mist,
    watch,
    ledger,
    flashlight,
  };
}
