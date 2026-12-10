// Solids for checkers & gate waivers for 05_spite_house.
import {townSolids} from '../../engine/kits/downtown/townData';

export type Box = [number, number, number, number, number, number, string];

export const INT_X = -80;
export const INT_Z = 10;

// Hero lot buildings on Town slot (-4.1..4.1, z=1.2..4.25):
// Cream Mansion (x=-0.3..3.9) + Skinny 10-ft Red Brick Spite House (x=-2.45..-0.55)
const estateSolids: Box[] = [
  [-0.3, 3.9, 0, 8.6, 1.2, 4.2, 'greedy mansion'],
  [-2.45, -0.55, 0, 9.2, 1.2, 4.2, 'spite house'],
];

// Interior room outer shell (x=-85.6..-74.4, z=5.0..15.8) + workbench / breakfast table
const interiorSolids: Box[] = [
  [INT_X - 6.0, INT_X - 5.5, 0, 4.8, INT_Z - 5.0, INT_Z + 6.0, 'interior wall L'],
  [INT_X + 5.5, INT_X + 6.0, 0, 4.8, INT_Z - 5.0, INT_Z + 6.0, 'interior wall R'],
  [INT_X - 5.6, INT_X + 5.6, 0, 4.8, INT_Z - 5.2, INT_Z - 4.7, 'interior wall back'],
  [INT_X - 5.6, INT_X + 5.6, 4.6, 5.0, INT_Z - 5.0, INT_Z + 6.0, 'interior ceiling'],
  [INT_X - 1.7, INT_X + 1.7, 0, 0.7, INT_Z - 2.05, INT_Z - 0.95, 'interior table'],
];

export const SOLIDS: Box[] = [...townSolids(), ...estateSolids, ...interiorSolids];

export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...estateSolids.filter((b) => b[2] < 1.0),
  ...interiorSolids.filter((b) => b[2] < 1.0),
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
