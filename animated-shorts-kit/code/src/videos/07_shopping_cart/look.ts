// Lighting & atmosphere story for 07_shopping_cart ("indoor" grocery, warm "workshop", golden-hour finale).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],
  [R.turn, 'workshop'],
  [R.trap, 'indoor'],
  [R.karma, 'golden'],
];

// Workshop at x = 12, z = 0..1 has a practical overhead lamp illuminating Goldman & the morphing chair/cart.
export const INTERIOR = {
  shots: ['turn'],
  centre: [12.0, 0.5] as [number, number],
  pool: [11.7, 0, -0.2] as [number, number, number],
  lamp: [11.7, 2.45, -0.4] as [number, number, number],
  lampPt: [11.7, 2.25, -0.4] as [number, number, number],
  cool: [12.0, 2.1, 3.2] as [number, number, number],
  warm: [12.0, 2.6, 0.3] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
