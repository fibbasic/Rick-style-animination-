// Staging for "The Giant That Fooled America" (1869 Cardiff Giant hoax).
// Pure function of frame `f`: characters, cars, props, farm reveal state, and interior room mode.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {FARM_X, FARM_Z, INT_X, INT_Z} from './solids';

export {TOTAL, shotAt};

export type FarmPhase = 'hook' | 'bury' | 'dig' | 'shock' | 'tent' | 'tickets';
export type IntMode = 'carve' | 'copy' | 'court';

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  farmPhase: FarmPhase | null;
  reveal: number;
  intMode: IntMode | null;
  showHannumBooth: boolean;
};

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = Math.max(0, s.lf);
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  const things: Things = {};

  // Keep vintage vehicles parked outside active Town sidewalk camera zones
  K.push(
    {p: [-29.25, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-11.25, 0, 9.45], ry: Math.PI, col: '#a8443a'},
    {p: [24.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'},
  );

  let farmPhase: FarmPhase | null = null;
  let reveal = 1;
  let intMode: IntMode | null = null;
  let showHannumBooth = false;
  const extra: string[] = [];

  const pit: V3 = [FARM_X, 0.3, FARM_Z - 1.8];
  const bench: V3 = [INT_X, 0.9, INT_Z - 1.5];

  switch (s.name) {
    case 'hook': {
      farmPhase = 'hook';
      const wBarn = W('hook', 'barn');
      const wPetty = W('hook', 'petty');
      P.push({
        who: 'shopper2',
        p: [FARM_X - 0.9, 0, FARM_Z - 3.5],
        ...seq(lf, [[0, 'wink', 'smirk'], [wBarn, 'point', 'proud']]),
        talk: true,
        gaze: 'cam',
      });
      P.push({
        who: 'rancher',
        p: [FARM_X + 1.0, 0, FARM_Z - 3.4],
        ...seq(lf, [[0, 'cross', 'smirk'], [wPetty, 'shrug', 'happy']]),
        gaze: [FARM_X - 0.9, 1, FARM_Z - 3.5],
      });
      if (lf >= wPetty - 8) {
        things.bulb = {p: [FARM_X - 0.9, 1.95, FARM_Z - 3.5], k: Math.min(1, (lf - (wPetty - 8)) / 8)};
      }
      break;
    }

    case 'revival': {
      const wClaimed = W('revival', 'claimed');
      const wGiants = W('revival', 'giants');
      P.push({
        who: 'shopper2',
        p: [-22.5, 0, 6.65],
        ...seq(lf, [[0, 'point', 'angry'], [wGiants, 'shrug', 'smirk']]),
        talk: true,
        gaze: [-21.0, 1, 6.65],
      });
      P.push({
        who: 'preacher',
        p: [-21.0, 0, 6.65],
        ...seq(lf, [[0, 'talk', 'angry'], [wClaimed, 'point', 'proud']]),
        pointUp: true,
        talk: true,
        gaze: [-22.5, 1, 6.65],
      });
      P.push({who: 'woman', p: [-23.4, 0, 5.85], act: 'idle', expr: 'worried', gaze: [-21.7, 1, 6.6]});
      P.push({who: 'youngman', p: [-21.8, 0, 5.8], act: 'think', expr: 'surprised', gaze: [-21.0, 1, 6.6]});
      P.push({who: 'grandma', p: [-20.0, 0, 5.9], act: 'idle', expr: 'surprised', gaze: [-22.5, 1, 6.6]});
      break;
    }

    case 'carve': {
      intMode = 'carve';
      const wCarve = W('carve', 'carve');
      const wNaked = W('carve', 'naked');
      P.push({
        who: 'shopper2',
        p: [INT_X - 2.35, 0, INT_Z - 0.4],
        ...seq(lf, [[0, 'point', 'smirk'], [wNaked, 'present', 'proud']]),
        talk: true,
        gaze: bench,
      });
      P.push({
        who: 'man',
        p: [INT_X - 1.1, 0, INT_Z - 2.75],
        ...seq(lf, [[0, 'flex', 'proud'], [wCarve, 'talk', 'happy']]),
        gaze: bench,
      });
      P.push({
        who: 'mechanic',
        p: [INT_X + 1.1, 0, INT_Z - 2.75],
        ...seq(lf, [[0, 'talk', 'smirk'], [wNaked, 'proud', 'happy']]),
        gaze: bench,
      });
      break;
    }

    case 'bury': {
      farmPhase = 'bury';
      const wBuried = W('bury', 'buried');
      P.push({
        who: 'shopper2',
        p: [FARM_X - 1.3, 0, FARM_Z - 3.5],
        ...seq(lf, [[0, 'lookSide', 'smirk'], [wBuried, 'wink', 'proud']]),
        gaze: 'cam',
      });
      P.push({
        who: 'man',
        p: [FARM_X + 0.3, 0, FARM_Z - 3.6],
        ...seq(lf, [[0, 'push', 'tired'], [wBuried, 'tired', 'smirk']]),
        gaze: pit,
      });
      P.push({
        who: 'mechanic',
        p: [FARM_X + 1.4, 0, FARM_Z - 3.4],
        ...seq(lf, [[0, 'tired', 'neutral'], [wBuried, 'idle', 'smirk']]),
        gaze: pit,
      });
      break;
    }

    case 'dig': {
      farmPhase = 'dig';
      const wDig = W('dig', 'dig');
      const wSecret = W('dig', 'secret');
      P.push({
        who: 'rancher',
        p: [FARM_X - 1.5, 0, FARM_Z - 3.4],
        ...seq(lf, [[0, 'point', 'smirk'], [wSecret, 'wink', 'proud']]),
        talk: true,
        gaze: pit,
      });
      P.push({
        who: 'man',
        p: [FARM_X - 0.2, 0, FARM_Z - 3.6],
        ...seq(lf, [[0, 'pull', 'neutral'], [wDig, 'flex', 'tired']]),
        gaze: pit,
      });
      P.push({
        who: 'mechanic',
        p: [FARM_X + 1.2, 0, FARM_Z - 3.5],
        ...seq(lf, [[0, 'push', 'neutral'], [wDig, 'tired', 'surprised']]),
        gaze: pit,
      });
      break;
    }

    case 'shock': {
      farmPhase = 'shock';
      const wLeg = W('shock', 'leg');
      const wMan = W('shock', 'tenfoot');
      reveal = lf < wLeg - 12 ? 0.25 : lf < wMan - 12 ? 0.55 : 1.0;
      P.push({
        who: 'man',
        p: [FARM_X - 1.25, 0, FARM_Z - 3.35],
        ...seq(lf, [[0, 'eureka', 'surprised'], [wMan, 'cheer', 'surprised']]),
        gaze: [FARM_X - 1.34, 0.2, FARM_Z - 1.8],
      });
      P.push({
        who: 'mechanic',
        p: [FARM_X - 0.15, 0, FARM_Z - 3.55],
        ...seq(lf, [[0, 'lookSide', 'surprised'], [wLeg, 'bounce', 'surprised']]),
        gaze: [FARM_X - 0.52, 0.2, FARM_Z - 1.8],
      });
      P.push({
        who: 'rancher',
        p: [FARM_X + 1.35, 0, FARM_Z - 3.35],
        ...seq(lf, [[0, 'present', 'proud'], [wMan, 'proud', 'happy']]),
        gaze: pit,
      });
      break;
    }

    case 'tent': {
      farmPhase = 'tent';
      reveal = 1.0;
      const wProof = W('tent', 'proof');
      const wTent = W('tent', 'tent');
      P.push({
        who: 'preacher',
        p: [FARM_X - 1.35, 0, FARM_Z - 3.4],
        ...seq(lf, [[0, 'eureka', 'surprised'], [wProof, 'point', 'proud']]),
        pointUp: true,
        talk: true,
        gaze: pit,
      });
      P.push({
        who: 'rancher',
        p: [FARM_X + 2.35, 0, FARM_Z - 1.8],
        ...seq(lf, [[0, 'present', 'happy'], [wTent, 'proud', 'happy']]),
        gaze: 'cam',
      });
      P.push({who: 'woman', p: [FARM_X - 2.65, 0, FARM_Z - 1.8], act: 'bounce', expr: 'surprised', gaze: pit});
      P.push({who: 'grandma', p: [FARM_X - 0.25, 0, FARM_Z - 3.55], act: 'think', expr: 'surprised', gaze: pit});
      P.push({who: 'kid', p: [FARM_X + 0.85, 0, FARM_Z - 3.4], act: 'cheer', expr: 'happy', gaze: pit});
      P.push({who: 'youngwoman', p: [FARM_X + 1.95, 0, FARM_Z - 3.3], act: 'lookSide', expr: 'surprised', gaze: pit});
      break;
    }

    case 'tickets': {
      farmPhase = 'tickets';
      reveal = 1.0;
      const wInv = W('tickets', 'investors');
      P.push({
        who: 'rancher',
        p: [FARM_X - 2.65, 0, FARM_Z + 1.25],
        ...seq(lf, [[0, 'present', 'happy'], [wInv, 'proud', 'happy']]),
        talk: true,
        gaze: [FARM_X - 1.5, 1, FARM_Z + 1.4],
      });
      P.push({
        who: 'magee',
        p: [FARM_X - 1.45, 0, FARM_Z + 1.45],
        ...seq(lf, [[0, 'think', 'smirk'], [wInv, 'present', 'proud']]),
        talk: true,
        gaze: [FARM_X - 2.65, 1, FARM_Z + 1.25],
      });
      P.push({who: 'woman', p: [FARM_X - 0.45, 0, FARM_Z + 1.85], act: 'cheer', expr: 'happy', gaze: [FARM_X - 2.65, 1, FARM_Z + 1.25]});
      P.push({who: 'youngman', p: [FARM_X + 0.55, 0, FARM_Z + 1.95], act: 'present', expr: 'happy', gaze: [FARM_X - 2.65, 1, FARM_Z + 1.25]});
      P.push({who: 'grandma', p: [FARM_X + 1.5, 0, FARM_Z + 1.85], act: 'idle', expr: 'happy', gaze: [FARM_X - 2.65, 1, FARM_Z + 1.25]});
      P.push({who: 'kid', p: [FARM_X + 2.4, 0, FARM_Z + 1.9], act: 'bounce', expr: 'happy', gaze: [FARM_X - 2.65, 1, FARM_Z + 1.25]});
      things.coins = [{p: [FARM_X - 2.1, 1.08, FARM_Z + 1.35], n: 3, t: lf / 30}];
      break;
    }

    case 'barnum': {
      const wOffered = W('barnum', 'offered');
      const wLaughed = W('barnum', 'laughed');
      P.push({
        who: 'banker',
        p: [5.5, 0, 6.4],
        ...seq(lf, [[0, 'present', 'proud'], [wOffered, 'point', 'smirk'], [wLaughed, 'shrug', 'angry']]),
        talk: true,
        gaze: [7.45, 1, 6.4],
      });
      P.push({
        who: 'magee',
        p: [7.45, 0, 6.4],
        ...seq(lf, [[0, 'cross', 'smug'], [wLaughed, 'cheer', 'happy']]),
        talk: true,
        gaze: [5.5, 1, 6.4],
      });
      P.push({
        who: 'rancher',
        p: [8.55, 0, 6.45],
        ...seq(lf, [[0, 'idle', 'smirk'], [wLaughed, 'bounce', 'happy']]),
        gaze: [5.5, 1, 6.4],
      });
      things.coins = [{p: [6.15, 1.08, 6.48], n: 4, t: lf / 30}];
      break;
    }

    case 'copy': {
      intMode = 'copy';
      const wSecret = W('copy', 'secretly');
      const wWhite = W('copy', 'white');
      P.push({
        who: 'banker',
        p: [INT_X + 2.4, 0, INT_Z - 0.35],
        ...seq(lf, [[0, 'point', 'angry'], [wSecret, 'wink', 'smirk'], [wWhite, 'present', 'proud']]),
        talk: true,
        gaze: 'cam',
      });
      P.push({who: 'man', p: [INT_X - 1.1, 0, INT_Z - 2.75], act: 'flex', expr: 'smirk', gaze: bench});
      P.push({who: 'mechanic', p: [INT_X + 1.1, 0, INT_Z - 2.75], act: 'talk', expr: 'proud', gaze: bench});
      break;
    }

    case 'twist': {
      showHannumBooth = true;
      P.push({who: 'banker', p: [0.0, 0, 5.75], act: 'cheer', expr: 'proud', talk: true, gaze: 'cam'});
      P.push({who: 'paperboy', p: [-2.6, 0, 6.6], act: 'wave', expr: 'happy', talk: true, gaze: 'cam'});
      P.push({who: 'woman', p: [-1.45, 0, 6.25], act: 'cheer', expr: 'happy', gaze: [0.0, 1, 5.75]});
      P.push({who: 'youngman', p: [-0.65, 0, 6.55], act: 'bounce', expr: 'happy', gaze: [0.0, 1, 5.75]});
      P.push({who: 'youngwoman', p: [0.75, 0, 6.35], act: 'present', expr: 'happy', gaze: [0.0, 1, 5.75]});
      P.push({who: 'grandma', p: [1.65, 0, 6.55], act: 'wave', expr: 'happy', gaze: [0.0, 1, 5.75]});
      P.push({who: 'kid', p: [2.45, 0, 6.25], act: 'bounce', expr: 'happy', gaze: [0.0, 1, 5.75]});
      P.push({who: 'magee', p: [17.6, 0, 6.25], act: 'slump', expr: 'sad', gaze: [0.0, 1, 6.2]});
      things.placards = [
        {p: [-2.15, 1.55, 6.45], text: '8TH WONDER!'},
        {p: [2.05, 1.55, 6.25], text: 'ONLY 50¢!'},
      ];
      break;
    }

    case 'court': {
      intMode = 'court';
      const wHull = W('court', 'hull');
      const wJudge = W('court', 'judge');
      const wCannot = W('court', 'cannot');
      P.push({
        who: 'oldman',
        p: [INT_X, 0.35, INT_Z - 2.75],
        sit: true,
        ...seq(lf, [[0, 'talk', 'angry'], [wJudge, 'point', 'smug']]),
        talk: true,
        gaze: [INT_X - 0.9, 1, INT_Z + 0.6],
      });
      P.push({
        who: 'shopper2',
        p: [INT_X - 0.95, 0, INT_Z + 0.6],
        ...seq(lf, [[0, 'shrug', 'worried'], [wHull, 'slump', 'sad']]),
        talk: true,
        gaze: [INT_X, 1.3, INT_Z - 2.75],
      });
      P.push({
        who: 'magee',
        p: [INT_X - 2.25, 0, INT_Z + 0.45],
        ...seq(lf, [[0, 'point', 'angry'], [wCannot, 'shrug', 'surprised']]),
        gaze: [INT_X + 1.85, 1, INT_Z + 0.45],
      });
      P.push({
        who: 'banker',
        p: [INT_X + 1.85, 0, INT_Z + 0.45],
        ...seq(lf, [[0, 'cross', 'smug'], [wJudge, 'wink', 'proud']]),
        gaze: 'cam',
      });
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
    farmPhase,
    reveal,
    intMode,
    showHannumBooth,
  };
}
