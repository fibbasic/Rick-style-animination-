// Time-of-day lighting and twilight-to-golden mood story for 09_yellow_light.
// Workshop uses warm practical lamp + cool street daylight; 4:55 PM worry shifts to golden sunset;
// boom lights up twilight blue so amber traffic lights and $40k gold coins glow vividly.
import type {Tod} from '../../engine/look/look';
import {shotAt, cl} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.turn, 'workshop'],
  [R.analogy, 'day'],
  [R.worry, 'golden'],
  [R.boom, 'day'],
  [R.karma, 'golden'],
];

export const INTERIOR = {
  shots: ['turn'] as string[],
  centre: [12.0, 0.2] as [number, number],
  pool: [11.95, 0, 0.2] as [number, number, number],
  lamp: [11.7, 2.45, -0.4] as [number, number, number],
  lampPt: [11.7, 2.35, -0.4] as [number, number, number],
  cool: [12.8, 2.2, 2.4] as [number, number, number],
  warm: [11.8, 2.7, -0.2] as [number, number, number],
};

/** Evening mood (0 = warm day/golden, 0.55 = rich twilight contrast for glowing amber traffic signals). */
export const MOOD = (f: number): number => {
  const s = shotAt(f);
  switch (s.name) {
    case 'worry':
      return 0.14 + 0.16 * cl(s.t);
    case 'test':
      return 0.28 + 0.14 * cl(s.t);
    case 'boom':
      return 0.45 + 0.12 * cl(s.t);
    case 'karma':
      return 0.06;
    default:
      return 0;
  }
};
