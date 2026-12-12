// Collision solids and gate waivers for 09_yellow_light (1920s downtown street + Garrett Morgan's workshop).
import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

const EXTRA_SOLIDS: Box[] = [
  // Store front & workshop room (store.tsx set)
  [-4.1, 4.1, 0, 4.7, 3.98, 4.25, 'grocery facade'],
  [-4.1, 4.1, 2.25, 3.15, 4.12, 5.22, 'grocery awning'],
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
  ...EXTRA_SOLIDS,
];

export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  ...EXTRA_SOLIDS.filter((b) => b[2] < 1.0),
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
