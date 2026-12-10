// Set assembly for "The Petty Brother Who Built a 10-Foot Spite House".
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {EstateLotSet, InteriorScene} from './spiteKit';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: '05_spite_house_bed.mp3'};

export const useSetData = () => ({});

type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => (<>
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  <EstateLotSet
    mansionScale={st.mansionScale}
    spiteFloors={st.spiteFloors}
    mansionDark={st.mansionDark}
  />
  {st.intMode && (
    <InteriorScene
      mode={st.intMode}
      t={f / 30}
      showBlocked={st.showBlocked}
    />
  )}
</>);

export const SetAfter: React.FC<P> = ({f, st, cam}) => (
  <ThingsView t={st.things} f={f} cam={cam} />
);
