// 3D set wrapper for 07_shopping_cart: 1930s grocery store, workshop, downtown street, carts, story extras, suitcase & coins.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {useMats, Set, Cart, Extras, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: null,
  bed: '07_shopping_cart_bed.mp3',
};

export const useSetData = () => {
  const mats = useMats();
  const extraMats = useMemo(() => ({
    leather: lookToon({color: '#6b3e24'}),
    strap: lookToon({color: '#3a2114'}),
    brass: lookToon({color: '#d8a63c'}, 1.2),
  }), []);
  return useMemo(() => ({...mats, extraMats}), [mats, extraMats]);
};

type SetData = Mats & {extraMats: {leather: THREE.MeshToonMaterial; strap: THREE.MeshToonMaterial; brass: THREE.MeshToonMaterial}};
type P = {d: SetData; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const planeGeo = new THREE.PlaneGeometry(1, 1);

const Suitcase: React.FC<{em: SetData['extraMats']; p: [number, number, number]; ry?: number}> = ({em, p, ry = 0.25}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.22, 0]} castShadow receiveShadow material={em.leather}>
      <boxGeometry args={[0.56, 0.38, 0.22]} />
    </mesh>
    {[-0.18, 0.18].map((x) => (
      <mesh key={x} position={[x, 0.22, 0]} castShadow material={em.strap}>
        <boxGeometry args={[0.045, 0.395, 0.235]} />
      </mesh>
    ))}
    {[-0.18, 0.18].map((x) => (
      <mesh key={'b' + x} position={[x, 0.25, 0.118]} material={em.brass}>
        <boxGeometry args={[0.055, 0.04, 0.015]} />
      </mesh>
    ))}
    <mesh position={[0, 0.44, 0]} castShadow material={em.strap}>
      <boxGeometry args={[0.16, 0.05, 0.04]} />
    </mesh>
  </group>
);

export const SetBefore: React.FC<P> = ({d, f, st, tod, cam}) => {
  const s = shotAt(f);
  const ryBulb = Math.atan2(cam.x - 10.95, cam.z - (-0.25));
  return (
    <>
      <Set m={d} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => <Car key={i} c={c} />)}
      {st.carts.map((c, i) => <Cart key={i} m={d} c={c} f={f} />)}
      <Extras m={d} f={f} x={st.extra} />

      {/* Vintage heavy suitcase on the tile floor during the analogy beat */}
      {st.suitcase && <Suitcase em={d.extraMats} p={st.suitcase} ry={0.35} />}

      {/* Workshop idea lightbulb floating smoothly above Goldman once bolted starts */}
      {st.workshopBulb > 0 && (
        <mesh
          geometry={planeGeo}
          material={d.bulb}
          position={[10.95, 1.98 + Math.sin(s.lf * 0.24) * 0.035, -0.25]}
          rotation={[0, ryBulb, 0]}
          scale={0.38 * st.workshopBulb}
        />
      )}

      {/* Sparkling gold coins overflowing above the brass checkout register during boom */}
      {st.registerCoins && Array.from({length: 8}, (_, i) => {
        const cy = ((s.lf * 0.038 + i * 0.125) % 1);
        const cx = -2.6 + Math.sin(i * 2.1 + cy * 3.0) * 0.28;
        const cz = 1.6 + Math.cos(i * 1.7) * 0.16;
        return (
          <mesh
            key={'rc' + i}
            geometry={planeGeo}
            material={d.coin}
            position={[cx, 1.48 + cy * 0.95, cz]}
            rotation={[0, Math.atan2(cam.x - cx, cam.z - cz), cy * 5.0]}
            scale={0.13 * (1 - cy * 0.25)}
          />
        );
      })}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
