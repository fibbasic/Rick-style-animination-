// Solids for the checkers & gate waivers for 03_strowger_switch.
import {townSolids} from '../../engine/kits/downtown/townData';

export type Box = [number, number, number, number, number, number, string];

export const INT_X = -80;
export const INT_Z = 10;

// Strowger Parlor sits cleanly in the Town hero slot (-4.1..4.1, z=4.12)
const parlorSolids: Box[] = [
  [-4.1, 4.1, 0, 9.2, 1.2, 4.25, 'parlor facade'],
  [-4.0, 4.0, 2.5, 3.1, 4.12, 5.35, 'parlor awning'],
  [-1.45, -0.55, 0, 0.88, 5.4, 6.0, 'sidewalk phone desk'],
];

// Interior room outer shell (x=-85.5..-74.5, z=5.2..15.8) + workbench / switchboard desk
const interiorSolids: Box[] = [
  [INT_X - 6.0, INT_X - 5.5, 0, 4.8, INT_Z - 5.0, INT_Z + 6.0, 'interior wall L'],
  [INT_X + 5.5, INT_X + 6.0, 0, 4.8, INT_Z - 5.0, INT_Z + 6.0, 'interior wall R'],
  [INT_X - 5.6, INT_X + 5.6, 0, 4.8, INT_Z - 5.2, INT_Z - 4.7, 'interior wall back'],
  [INT_X - 5.6, INT_X + 5.6, 4.6, 5.0, INT_Z - 5.0, INT_Z + 6.0, 'interior ceiling'],
  [INT_X - 1.75, INT_X + 1.75, 0, 0.9, INT_Z - 2.1, INT_Z - 0.9, 'workshop bench'],
];

export const SOLIDS: Box[] = [...townSolids(), ...parlorSolids, ...interiorSolids];

export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...parlorSolids.filter((b) => b[2] < 1.0),
  ...interiorSolids.filter((b) => b[2] < 1.0),
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
