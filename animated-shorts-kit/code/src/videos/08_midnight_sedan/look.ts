// Lighting & Cinematic Twilight-to-Midnight Mood for 08_midnight_sedan.
// Keeps warm amber practical streetlamp contrast early before sinking into 12:00 midnight chill.
import type {Tod} from '../../engine/look/look';
import {shotAt, cl} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.karma, 'day'],
];

export const INTERIOR: {
  shots: string[];
  centre: [number, number];
  pool: [number, number, number];
  lamp: [number, number, number];
  lampPt: [number, number, number];
  cool: [number, number, number];
  warm: [number, number, number];
} = {
  shots: [],
  centre: [0, 6],
  pool: [0, 0, 6],
  lamp: [0, 3.2, 7.9],
  lampPt: [0, 2.8, 7.5],
  cool: [0, 2.4, 10],
  warm: [0, 2.6, 6.2],
};

// Gradual dusk-to-midnight progression so warm brick/amber lamps pop against cool horror shadows.
export const MOOD = (f: number): number => {
  const s = shotAt(f);
  switch (s.name) {
    case 'hook':
      return 0.76;
    case 'setup':
      return 0.68 + 0.1 * cl(s.t);
    case 'worry':
      return 0.78;
    case 'worse':
      return 0.84;
    case 'analogy':
      return 0.88;
    case 'turn':
    case 'trap':
    case 'flip':
    case 'chase':
    case 'karma':
      return 0.96;
    default:
      return 0.82;
  }
};
