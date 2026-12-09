// Light story for "The Petty Revenge That Invented Phone Dialing" (Almon Strowger).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'workshop'],
  [R.shop, 'day'],
  [R.worse, 'golden'],
  [R.switchboard, 'workshop'],
  [R.karma, 'golden'],
];

export const INTERIOR = {
  shots: ['hook', 'switchboard', 'steal', 'workshop', 'analogy', 'dial'],
  centre: [-80, 10] as [number, number],
  pool: [-80, 0, 8.8] as [number, number, number],
  lamp: [-80, 3.6, 9.6] as [number, number, number],
  lampPt: [-80, 3.3, 9.6] as [number, number, number],
  cool: [-80, 2.5, 6.0] as [number, number, number],
  warm: [-80, 2.8, 11.2] as [number, number, number],
};

export const MOOD = (f: number) => {
  const t = f / 30;
  if (t >= R.worse && t < R.switchboard) return 0.18;
  return 0;
};
