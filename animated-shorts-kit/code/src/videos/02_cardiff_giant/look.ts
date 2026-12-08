// Light story for "The Giant That Fooled America" (1869 Cardiff Giant hoax):
// day outdoors -> workshop (Chicago stone carving) -> day/golden farm & NYC -> workshop (Barnum copy) -> golden twist -> workshop courtroom.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.carve, 'workshop'],
  [R.bury, 'golden'],
  [R.dig, 'day'],
  [R.tickets, 'golden'],
  [R.barnum, 'day'],
  [R.copy, 'workshop'],
  [R.twist, 'golden'],
  [R.court, 'workshop'],
];

export const INTERIOR = {
  shots: ['carve', 'copy', 'court'],
  centre: [-80, 10] as [number, number],
  pool: [-80, 0, 8.8] as [number, number, number],
  lamp: [-80, 3.6, 9.6] as [number, number, number],
  lampPt: [-80, 3.3, 9.6] as [number, number, number],
  cool: [-80, 2.5, 6.0] as [number, number, number],
  warm: [-80, 2.8, 11.2] as [number, number, number],
};

/** night mood 0..1 (subtle dusk during the secret mud burial) */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= R.bury && t < R.dig) return 0.35;
  return 0;
};
