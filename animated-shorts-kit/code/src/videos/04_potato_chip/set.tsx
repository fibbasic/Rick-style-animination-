// Set assembly for "The Spiteful Chef Who Invented the Potato Chip" (George Crum).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {LodgeStreetSet, InteriorScene} from './chipKit';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: '04_potato_chip_bed.mp3'};

export const useSetData = () => ({});

type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => (<>
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  <LodgeStreetSet chipsOut={st.chipsOut} />
  {st.intMode && (
    <InteriorScene
      mode={st.intMode}
      panMode={st.panMode}
      t={f / 30}
      crispyBowl={st.crispyBowl}
      showCrunch={st.showCrunch}
    />
  )}
</>);

export const SetAfter: React.FC<P> = ({f, st, cam}) => (
  <ThingsView t={st.things} f={f} cam={cam} />
);
