// Per-frame staging for 07_shopping_cart ("Sylvester Goldman & The Shopping Cart", 1937).
import {TOTAL, shotAt, W, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import {CART_K} from '../../engine/chars/charparts';
import {LANE_E, LANE_W} from '../../engine/kits/downtown/townData';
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
  suitcase: V3 | null;
  workshopBulb: number;
  registerCoins: boolean;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const sm01 = (t: number) => { const x = cl(t); return x * x * (3 - 2 * x); };
const WHEEL_R = 0.055 * CART_K; // ~0.03575 m per rad

/** Smoothly pushes a cart along a straight eased path from A to B with synchronized wheel spin & pusher grip offset. */
function makePusher(
  who: PersonP['who'],
  cartId: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
  u: number,
  opts: {fill?: number; expr?: PersonP['expr']; gaze?: PersonP['gaze']; gripK?: number; pace?: number} = {},
): {cart: CartP; person: PersonP} {
  const e = sm01(u);
  const cx = lerp(ax, bx, e);
  const cz = lerp(az, bz, e);
  const dx = bx - ax;
  const dz = bz - az;
  const dist = Math.hypot(cx - ax, cz - az);
  const ry = Math.atan2(-dz, dx);
  const ux = dx / (Math.hypot(dx, dz) || 1);
  const uz = dz / (Math.hypot(dx, dz) || 1);
  const pushDist = 0.56;
  const px = cx - ux * pushDist;
  const pz = cz - uz * pushDist;
  const moving = u > 0.01 && u < 0.99;
  const spin = -dist / WHEEL_R;

  const cart: CartP = {
    p: [cx, 0, cz],
    ry,
    wood: 0,
    wheels: 1,
    b1: 1,
    b2: 1,
    fill: opts.fill ?? 0,
    spin,
  };
  const person: PersonP = {
    who,
    p: [px, 0, pz],
    act: moving ? 'push' : 'idle',
    expr: opts.expr ?? 'happy',
    pace: opts.pace ?? 1.05,
    hold: {p: [cx, 0, cz], ry, id: cartId, k: opts.gripK ?? 1},
    gaze: opts.gaze,
  };
  return {cart, person};
}

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const len = Math.max(1, s.len);
  const u = cl(s.t);

  const P: PersonP[] = [];
  const C: CartP[] = [];
  const X: string[] = [];
  const Mt: MeterP[] = [];
  const gt = f / 30;

  // Classic 1930s cars parked outside the frame + cruising smoothly along the street lanes
  const K: CarP[] = [
    {p: [-7.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [7.5, 0, 9.45], ry: Math.PI, col: '#a8443a'},
  ];
  K.push({p: [((gt * 4.2 + 24) % 96) - 48, 0, LANE_E], ry: Math.PI, col: '#4a5a72'});
  K.push({p: [48 - ((gt * 3.8 + 12) % 96), 0, LANE_W], ry: 0, col: '#7a3b22'});

  let suitcase: V3 | null = null;
  let workshopBulb = 0;
  let registerCoins = false;

  switch (s.name) {
    case 'hook': {
      // Paid stranger glides down the grocery aisle pushing an empty folding-chair cart; Goldman peeks smugly; shopper stares
      const d = makePusher('youngwoman', 0, 0.0, -3.5, 0.0, -0.75, u, {
        fill: 0,
        expr: 'happy',
        gaze: 'cam',
        pace: 0.98,
      });
      C.push(d.cart);
      P.push(d.person);
      P.push({
        who: 'goldman',
        p: [-1.1, 0, -1.25],
        ...seq(lf, [[0, 'present', 'smug'], [W('hook', 'chairs'), 'wink', 'grin']]),
        gaze: 'cam',
      });
      P.push({
        who: 'shopper',
        p: [1.15, 0, -1.15],
        act: 'lookSide',
        dir: -1,
        expr: 'surprised',
        basket: true,
        gaze: d.cart.p,
      });
      break;
    }

    case 'setup': {
      // 1937: shoppers trudge with heavy overflowing wicker baskets & quit early while Goldman watches worried
      const ge = sm01(cl(lf / Math.max(20, W('setup', 'early') + 6)));
      const gz = lerp(-3.6, -0.75, ge);
      const stopWalk = lf >= W('setup', 'early');
      P.push({
        who: 'grandma',
        p: [0.1, 0, gz],
        ...(stopWalk
          ? {act: 'tired', expr: 'tired'}
          : {act: 'tiredWalk', expr: 'worried', pace: 0.85}),
        basket: true,
        sweat: true,
        gaze: stopWalk ? 'cam' : [0.1, 0.8, 1.5],
      });
      const sz = lerp(-1.7, 0.25, sm01(u));
      P.push({
        who: 'shopper',
        p: [1.35, 0, sz],
        act: u < 0.85 ? 'tiredWalk' : 'tired',
        expr: 'tired',
        basket: true,
        sweat: true,
        pace: 0.9,
      });
      P.push({
        who: 'goldman',
        p: [-1.1, 0, -0.75],
        ...seq(lf, [[0, 'think', 'worried'], [W('setup', 'early'), 'slump', 'sad']]),
        gaze: [0.1, 1.0, gz],
      });
      break;
    }

    case 'worry': {
      // Day 1 wall calendar + rolling tumbleweed; two spotlighted unused carts while shoppers walk past untouched
      X.push('cal1', 'weed', 'spot');
      C.push(
        {p: [0.85, 0, -0.55], ry: -2.4, wood: 0, wheels: 1, b1: 1, b2: 1, fill: 0, dust: 1},
        {p: [1.35, 0, -0.1], ry: -2.7, wood: 0, wheels: 1, b1: 1, b2: 1, fill: 0, dust: 1},
      );
      const wz = lerp(-2.35, -0.75, sm01(u));
      const sz = lerp(-2.65, -1.05, sm01(u));
      P.push({
        who: 'woman',
        p: [0.05, 0, wz],
        act: 'tiredWalk',
        expr: 'smirk',
        basket: true,
        gaze: [0.85, 0.6, -0.55],
      });
      P.push({
        who: 'shopper',
        p: [-0.55, 0, sz],
        act: 'tiredWalk',
        expr: 'worried',
        basket: true,
        gaze: [0.85, 0.6, -0.55],
      });
      P.push({
        who: 'goldman',
        p: [-0.95, 0, -0.55],
        ...seq(lf, [[0, 'shrug', 'sad'], [W('worry', 'touched'), 'slump', 'sad']]),
        gaze: 'cam',
      });
      break;
    }

    case 'mock': {
      // Men claim carts look weak (flex/cross); women snap it looks like a baby carriage (point/angry)
      C.push({p: [0.08, 0, -0.25], ry: -0.45, wood: 0, wheels: 1, b1: 1, b2: 1, fill: 0, dust: 0.6});
      P.push({
        who: 'shopper2',
        p: [-1.05, 0, 0.25],
        ...seq(lf, [[0, 'flex', 'smug'], [W('mock', 'women'), 'cross', 'smug']]),
        gaze: [0.08, 0.6, -0.25],
      });
      P.push({
        who: 'woman',
        p: [1.2, 0, 0.22],
        dir: -1,
        ...seq(lf, [[0, 'shrug', 'smirk'], [W('mock', 'women'), 'point', 'angry']]),
        gaze: [0.08, 0.6, -0.25],
      });
      P.push({
        who: 'goldman',
        p: [-0.4, 0, -1.4],
        ...seq(lf, [[0, 'think', 'worried'], [W('mock', 'carriage'), 'slump', 'sad']]),
        gaze: [0.08, 0.9, 0.2],
      });
      break;
    }

    case 'analogy': {
      // Visual analogy: heavy suitcase with no wheels — once arms ache, shopping trip stops right there
      suitcase = [-0.55, 0, -2.05];
      const acheF = W('analogy', 'ache');
      const gz = lerp(-3.6, -1.4, sm01(cl(lf / Math.max(18, acheF))));
      const stopped = lf >= acheF;
      P.push({
        who: 'grandma',
        p: [0.22, 0, gz],
        ...(stopped
          ? seq(lf - acheF, [[0, 'tired', 'tired'], [Math.max(10, W('analogy', 'ends') - acheF), 'slump', 'sad']])
          : {act: 'tiredWalk', expr: 'worried', pace: 0.85}),
        basket: true,
        sweat: true,
        gaze: stopped ? 'cam' : [0.22, 0.8, 0.5],
      });
      P.push({
        who: 'goldman',
        p: [1.45, 0, -0.55],
        act: 'talk',
        expr: 'worried',
        gaze: [0.22, 0.95, gz],
      });
      break;
    }

    case 'turn': {
      // Workshop: Goldman turns a wooden folding chair into a chrome two-basket rolling cart!
      const boltF = W('turn', 'bolted');
      const secF = W('turn', 'secret');
      const morphT = cl((lf - boltF * 0.45) / Math.max(24, len - boltF * 0.55));
      const wood = morphT < 0.28 ? 1 : 0;
      const wheels = sm01((morphT - 0.22) / 0.22);
      const b1 = sm01((morphT - 0.44) / 0.22);
      const b2 = sm01((morphT - 0.68) / 0.22);

      C.push({
        p: [12.05, 0, -0.15],
        ry: 0.48,
        wood,
        wheels,
        b1,
        b2,
        fill: 0,
      });
      workshopBulb = lf >= boltF ? sm01((lf - boltF) / 9) : 0;
      P.push({
        who: 'goldman',
        p: [10.95, 0, -0.25],
        ...seq(lf, [[0, 'think', 'neutral'], [boltF, 'eureka', 'grin'], [secF, 'wink', 'grin']]),
        gaze: [12.05, 0.65, -0.15],
      });
      break;
    }

    case 'trap': {
      // Paid decoy shoppers glide smoothly past shelves piling chrome carts high
      const d0 = makePusher('youngwoman', 0, -0.48, -3.9, -0.48, -1.55, u, {
        fill: sm01(0.2 + u * 0.8),
        expr: 'happy',
        pace: 1.0,
      });
      const d1 = makePusher('oldman', 1, 0.48, -4.6, 0.48, -2.35, u, {
        fill: sm01(0.35 + u * 0.65),
        expr: 'happy',
        pace: 0.95,
      });
      C.push(d0.cart, d1.cart);
      P.push(d0.person, d1.person);
      P.push({
        who: 'goldman',
        p: [1.05, 0, -1.75],
        dir: -1,
        ...seq(lf, [[0, 'present', 'grin'], [W('trap', 'glided'), 'wink', 'grin']]),
        gaze: 'cam',
      });
      break;
    }

    case 'flip': {
      // Day 2 calendar: real shoppers see the rolling crowd and happily grab a cart themselves
      X.push('cal2');
      const d0 = makePusher('grandma', 0, 0.25, -3.2, 0.25, -0.8, u, {
        fill: sm01(0.5 + u * 0.5),
        expr: 'grin',
        gaze: 'cam',
        pace: 0.95,
      });
      const d1 = makePusher('woman', 1, -0.45, -5.2, -0.45, -2.5, u, {
        fill: sm01(0.65 + u * 0.35),
        expr: 'happy',
        pace: 1.0,
      });
      const grabF = W('flip', 'grabbed');
      const grabT = sm01((lf - grabF * 0.3) / 22);
      const sx = lerp(2.45, 2.2, grabT);
      C.push(d0.cart, d1.cart, {p: [1.65, 0, -0.8], ry: Math.PI, wood: 0, wheels: 1, b1: 1, b2: 1, fill: 0.25});
      P.push(d0.person, d1.person);
      P.push({
        who: 'shopper',
        p: [sx, 0, -0.8],
        ...seq(lf, [[0, 'eureka', 'surprised'], [grabF, 'idle', 'grin']]),
        hold: {p: [1.65, 0, -0.8], ry: Math.PI, id: 2, k: grabT},
        gaze: [1.65, 0.65, -0.8],
      });
      break;
    }

    case 'boom': {
      // Day 3 calendar: aisles packed with loaded carts while brass checkout register overflows with coins
      X.push('cal3');
      registerCoins = true;
      const d0 = makePusher('grandma', 0, -0.35, -3.4, -0.35, -0.95, u, {
        fill: 1,
        expr: 'grin',
        pace: 0.95,
      });
      const d1 = makePusher('youngman', 1, 0.65, -4.4, 0.65, -1.65, u, {
        fill: 1,
        expr: 'happy',
        pace: 1.02,
      });
      const d2 = makePusher('woman', 2, -0.3, -6.2, -0.3, -3.5, u, {
        fill: 1,
        expr: 'happy',
        pace: 0.98,
      });
      C.push(d0.cart, d1.cart, d2.cart);
      P.push(d0.person, d1.person, d2.person);
      P.push({
        who: 'goldman',
        p: [-1.15, 0, -1.15],
        ...seq(lf, [[0, 'cheer', 'grin'], [W('boom', 'coins'), 'present', 'grin']]),
        gaze: 'cam',
      });
      break;
    }

    case 'karma': {
      // Golden-hour finale outside "GROCERY" facade & awning: crowded sidewalk rolling with carts!
      const d0 = makePusher('youngwoman', 0, -2.35, 7.25, -0.95, 7.25, u, {
        fill: 1,
        expr: 'grin',
        pace: 1.02,
      });
      const d1 = makePusher('grandma', 1, 2.45, 7.25, 1.05, 7.25, u, {
        fill: 1,
        expr: 'happy',
        pace: 0.94,
      });
      C.push(d0.cart, d1.cart);
      P.push(d0.person, d1.person);
      P.push({
        who: 'goldman',
        p: [0.0, 0, 6.7],
        ...seq(lf, [[0, 'present', 'grin'], [W('karma', 'need'), 'cheer', 'grin']]),
        gaze: 'cam',
      });
      P.push({who: 'kid', p: [-0.95, 0, 6.05], act: 'bounce', expr: 'grin', gaze: 'cam'});
      P.push({who: 'shopper2', p: [1.05, 0, 6.05], act: 'cheer', expr: 'grin', gaze: 'cam'});
      P.push({who: 'woman', p: [-1.65, 0, 6.15], act: 'wave', expr: 'happy', gaze: 'cam'});
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: C,
    extra: X,
    cars: K,
    meters: Mt,
    things: {},
    clock: 9.2 + gt / 60,
    nStoryCars: 2,
    suitcase,
    workshopBulb,
    registerCoins,
  };
}
