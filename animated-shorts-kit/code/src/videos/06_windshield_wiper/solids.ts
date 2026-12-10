// Solids for checkers & gate waivers for 06_windshield_wiper.
import {townSolids} from '../../engine/kits/downtown/townData';

export type Box = [number, number, number, number, number, number, string];

export const INT_X = -80;
export const INT_Z = 10;
export const TRAM_Z = 10.2;

// Hero slot storefront (-4.1..4.1, z=1.2..4.25)
const heroSlotSolids: Box[] = [
  [-4.1, 4.1, 0, 9.0, 1.2, 4.25, 'broadway hall'],
];

// Interior room shell + desk
const interiorSolids: Box[] = [
  [INT_X - 6.0, INT_X - 5.5, 0, 4.8, INT_Z - 5.0, INT_Z + 6.0, 'interior wall L'],
  [INT_X + 5.5, INT_X + 6.0, 0, 4.8, INT_Z - 5.0, INT_Z + 6.0, 'interior wall R'],
  [INT_X - 5.6, INT_X + 5.6, 0, 4.8, INT_Z - 5.2, INT_Z - 4.7, 'interior wall back'],
  [INT_X - 5.6, INT_X + 5.6, 4.6, 5.0, INT_Z - 5.0, INT_Z + 6.0, 'interior ceiling'],
  [INT_X - 1.7, INT_X + 1.7, 0, 0.7, INT_Z - 2.05, INT_Z - 0.95, 'interior table'],
];

export const SOLIDS: Box[] = [...townSolids(), ...heroSlotSolids, ...interiorSolids];

export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...heroSlotSolids.filter((b) => b[2] < 1.0),
  ...interiorSolids.filter((b) => b[2] < 1.0),
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
