// Collision solids and gate waivers for 07_shopping_cart (1937 grocery store, workshop & downtown street).
import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

const GROCERY_SOLIDS: Box[] = [
  // Exterior front wall of grocery store (leaving center doorway x = -1.15..+1.15 open below y = 2.6)
  [-4.1, -1.18, 0, 4.7, 3.98, 4.25, 'grocery facade L'],
  [1.18, 4.1, 0, 4.7, 3.98, 4.25, 'grocery facade R'],
  [-1.2, 1.2, 2.6, 4.7, 3.98, 4.25, 'grocery lintel'],
  [-4.1, 4.1, 2.25, 3.15, 4.12, 5.22, 'grocery awning'],
  [-2.95, -2.35, 0, 0.95, 4.55, 5.1, 'sidewalk sign L'],
  [2.3, 2.9, 0, 0.95, 4.55, 5.1, 'sidewalk sign R'],
  [-3.95, -3.45, 0, 1.2, 4.5, 5.0, 'sidewalk post'],
  // Store shell side/back/ceiling
  [-4.1, -3.92, 0, 3.65, -14.1, 4.1, 'store wall L'],
  [3.92, 4.1, 0, 3.65, -14.1, 4.1, 'store wall R'],
  [-4.1, 4.1, 0, 3.65, -14.1, -13.92, 'store wall B'],
  [-4.1, 4.1, 3.55, 3.88, -14.1, 4.15, 'store ceiling'],
  // Store fixtures: checkout counter, aisle shelves, barrel, produce crates
  [-3.28, -1.52, 0, 1.55, 1.15, 2.05, 'checkout counter'],
  [-1.82, -1.1, 0, 2.35, -11.95, -2.15, 'aisle shelf L'],
  [1.1, 1.82, 0, 2.35, -11.95, -2.15, 'aisle shelf R'],
  [-3.95, -3.5, 0, 2.35, 0.5, 2.7, 'side shelf L'],
  [3.25, 3.92, 0, 0.65, 3.2, 3.9, 'pickle barrel'],
  [-3.8, -3.05, 0, 0.65, 2.8, 3.8, 'produce crates'],
  [-2.55, -1.85, 0, 0.85, -1.75, -1.05, 'can pyramid L'],
  [1.85, 2.55, 0, 0.85, -1.75, -1.05, 'can pyramid R'],
  // Workshop room (x = 10..14, z = -1.5..4.05 behind THE OKLAHOMA NEWS facade)
  [9.88, 10.06, 0, 3.25, -1.55, 4.05, 'workshop wall L'],
  [13.94, 14.12, 0, 3.25, -1.55, 4.05, 'workshop wall R'],
  [9.9, 14.1, 0, 3.25, -1.6, -1.42, 'workshop wall B'],
  [9.9, 14.1, 3.08, 3.35, -1.55, 4.05, 'workshop ceiling'],
  [10.22, 12.58, 0, 1.08, -1.48, -0.72, 'workbench'],
  [12.72, 13.88, 0, 1.75, -1.45, -0.88, 'workshop rack'],
  [10.05, 11.15, 0, 0.82, 0.68, 1.12, 'sawhorse'],
  [13.2, 13.88, 0, 0.72, 0.65, 1.18, 'workshop crates'],
];

export const SOLIDS: Box[] = [
  ...townSolids(),
  ...GROCERY_SOLIDS,
];

export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...GROCERY_SOLIDS.filter((b) => b[2] < 1.0),
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
