// Solids for the checkers + gate waivers for 02_cardiff_giant.
import {townSolids} from '../../engine/kits/downtown/townData';

export type Box = [number, number, number, number, number, number, string];

export const FARM_X = 95;
export const FARM_Z = 10;
export const INT_X = -80;
export const INT_Z = 10;

// Barnum Museum facade in the Town hero slot (-4.1..4.1, z=4.12)
const museumSolids: Box[] = [
  [-4.1, 4.1, 0, 9.2, 1.2, 4.25, 'museum facade'],
  [-4.0, 4.0, 2.5, 3.1, 4.12, 5.35, 'museum awning'],
];

// Farm solids (x=95, z=10): barn, silo, excavation pit plinth rim, and 4 tent poles + roof canopy
const farmSolids: Box[] = [
  [FARM_X - 4.2, FARM_X + 4.2, 0, 5.4, FARM_Z - 11.5, FARM_Z - 6.0, 'farm barn'],
  [FARM_X + 4.5, FARM_X + 6.9, 0, 6.8, FARM_Z - 10.6, FARM_Z - 8.2, 'farm silo'],
  // Exhibition tent poles (thin posts so camera/people see cleanly under the open canopy)
  [FARM_X - 3.0, FARM_X - 2.8, 0, 2.7, FARM_Z - 4.1, FARM_Z - 3.9, 'tent pole NW'],
  [FARM_X + 2.8, FARM_X + 3.0, 0, 2.7, FARM_Z - 4.1, FARM_Z - 3.9, 'tent pole NE'],
  [FARM_X - 3.0, FARM_X - 2.8, 0, 2.7, FARM_Z + 0.5, FARM_Z + 0.7, 'tent pole SW'],
  [FARM_X + 2.8, FARM_X + 3.0, 0, 2.7, FARM_Z + 0.5, FARM_Z + 0.7, 'tent pole SE'],
  // Tent canopy roof (above eye height so cameras at y<2.5 stay clear)
  [FARM_X - 3.2, FARM_X + 3.2, 2.65, 4.4, FARM_Z - 4.2, FARM_Z + 0.8, 'tent roof'],
  // Ticket barrel/stand outside front-left of pit
  [FARM_X - 3.85, FARM_X - 3.15, 0, 1.05, FARM_Z + 0.9, FARM_Z + 1.5, 'ticket stand'],
];

// Interior room outer shell (x=-85.5..-74.5, z=5.2..15.8) + plinth/bench
const interiorSolids: Box[] = [
  [INT_X - 6.0, INT_X - 5.5, 0, 4.8, INT_Z - 5.0, INT_Z + 6.0, 'interior wall L'],
  [INT_X + 5.5, INT_X + 6.0, 0, 4.8, INT_Z - 5.0, INT_Z + 6.0, 'interior wall R'],
  [INT_X - 5.6, INT_X + 5.6, 0, 4.8, INT_Z - 5.2, INT_Z - 4.7, 'interior wall back'],
  [INT_X - 5.6, INT_X + 5.6, 4.6, 5.0, INT_Z - 5.0, INT_Z + 6.0, 'interior ceiling'],
  // Display/carving plinth & courtroom bench footprint (characters stand clear at z>=9.5 or behind bench)
  [INT_X - 1.75, INT_X + 1.75, 0, 0.85, INT_Z - 2.1, INT_Z - 0.9, 'display plinth'],
];

// Keep logic solids free of giant pit/tent roof for LOGIC, while checking walls, barn, silo, poles, ticket stand, and plinth
export const SOLIDS: Box[] = [...townSolids(), ...museumSolids, ...farmSolids, ...interiorSolids];

export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...museumSolids.filter((b) => b[2] < 1.0),
  ...farmSolids.filter((b) => b[2] < 1.0),
  // Pit bed footprint so people don't walk through the lying giant
  [FARM_X - 1.75, FARM_X + 1.75, 0, 0.6, FARM_Z - 2.55, FARM_Z - 1.05, 'excavation pit'],
  ...interiorSolids.filter((b) => b[2] < 1.0),
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
