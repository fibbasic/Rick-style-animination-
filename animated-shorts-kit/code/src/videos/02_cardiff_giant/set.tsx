// Set assembly for "The Giant That Fooled America" (1869 Cardiff Giant hoax).
// Combines Downtown kit (NYC streets & props) with custom Farm, Barnum Museum, and Interior rooms.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {FarmBack, FarmScene, BarnumMuseumFront, InteriorScene} from './giantKit';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: '02_cardiff_giant_bed.mp3'};

export const useSetData = () => ({});

type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({st, tod}) => (<>
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  <BarnumMuseumFront showHannumBooth={st.showHannumBooth} />
  {st.farmPhase ? <FarmScene phase={st.farmPhase} reveal={st.reveal} /> : <FarmBack />}
  {st.intMode && <InteriorScene mode={st.intMode} />}
</>);

export const SetAfter: React.FC<P> = ({f, st, cam}) => (
  <ThingsView t={st.things} f={f} cam={cam} />
);
