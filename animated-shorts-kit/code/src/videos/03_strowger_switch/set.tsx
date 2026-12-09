// Set assembly for "The Petty Revenge That Invented Phone Dialing" (Almon Strowger).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {ParlorsStreetSet, InteriorScene} from './strowgerKit';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: '03_strowger_switch_bed.mp3'};

export const useSetData = () => ({});

type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({st, tod}) => (<>
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  <ParlorsStreetSet rivalClosed={st.rivalClosed} />
  {st.intMode && (
    <InteriorScene
      mode={st.intMode}
      wiperAngle={st.wiperAngle}
      spark={st.spark}
      showRotary={st.showRotary}
      dialSpin={st.dialSpin}
      plugSteal={st.plugSteal}
    />
  )}
</>);

export const SetAfter: React.FC<P> = ({f, st, cam}) => (
  <ThingsView t={st.things} f={f} cam={cam} />
);
