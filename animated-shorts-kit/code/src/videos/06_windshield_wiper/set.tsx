// Set assembly for "The Woman Who Invented Windshield Wipers" (Mary Anderson).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView, type CarP} from '../../engine/kits/downtown/street';
import {
  Streetcar,
  Rails,
  SnowGround,
  Weather,
  CarGlass,
  type TramP,
  type WeatherP,
  type WiperP,
} from '../../engine/kits/streetcar/streetcar';
import {BroadwayHallSet, WiperInteriorScene} from './wiperKit';
import {TRAM_Z} from './solids';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: '06_windshield_wiper_bed.mp3'};

export const useSetData = () => ({});

type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => (<>
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  <BroadwayHallSet />
  <Rails z={TRAM_Z} />
  {st.snowK > 0.01 && <SnowGround k={st.snowK} />}
  {st.tram && <Streetcar t={st.tram} />}
  {st.cars.map((c: CarP, i: number) => (
    <Car key={i} c={c} />
  ))}
  {st.wipers.map((w: WiperP, i: number) => (
    <CarGlass key={'w' + i} w={w} />
  ))}
  {st.intMode && <WiperInteriorScene mode={st.intMode} t={f / 30} lf={st.lf} />}
</>);

export const SetAfter: React.FC<P> = ({f, st, cam}) => (
  <>
    <ThingsView t={st.things} f={f} cam={cam} />
    {st.weather && <Weather w={st.weather} f={f} cam={cam} />}
  </>
);
