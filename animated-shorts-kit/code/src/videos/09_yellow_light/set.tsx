// 3D set wrapper for 09_yellow_light: 1930s downtown street, workshop interior,
// 3-light brass traffic signal (Red/Amber/Green), old 2-light signal, prototype stand, runner rug & patent coins.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {useMats, Set} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {drawBulb, drawCoin, drawPlaque} from '../../engine/look/draw';
import {LAMPS_N, LAMPS_F, type V3} from '../../engine/kits/downtown/townData';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: null,
  bed: '09_yellow_light_bed.mp3',
};

const cv = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

const glowTex = (() => {
  if (typeof document === 'undefined') return null as any;
  const c = cv(128, 128);
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
})();

export const useSetData = () => {
  const storeMats = useMats();
  const propMats = useMemo(() => {
    const add = (color: string, opacity: number) =>
      new THREE.MeshBasicMaterial({
        color,
        map: glowTex,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        fog: false,
      });

    return {
      iron: lookToon({color: '#24222c'}),
      brass: lookToon({color: '#d8a63c'}, 1.25),
      ink: new THREE.MeshBasicMaterial({color: '#241726'}),
      redOff: lookToon({color: '#5a1e1c'}),
      amberOff: lookToon({color: '#634818'}),
      greenOff: lookToon({color: '#1d4438'}),
      redOn: new THREE.MeshBasicMaterial({color: new THREE.Color(1.95, 0.35, 0.25), toneMapped: true}),
      amberOn: new THREE.MeshBasicMaterial({color: new THREE.Color(2.15, 1.55, 0.28), toneMapped: true}),
      greenOn: new THREE.MeshBasicMaterial({color: new THREE.Color(0.35, 1.75, 0.95), toneMapped: true}),
      redGlow: add('#ff4433', 0.65),
      amberGlow: add('#ffcc38', 0.82),
      greenGlow: add('#40e090', 0.65),
      lampHalo: add('#ffb864', 0.45),
      rug: lookToon({color: '#b2391f'}),
      rugTrim: lookToon({color: '#f2e3c0'}),
      smoke: new THREE.MeshBasicMaterial({color: '#ebe4d6', transparent: true, opacity: 0.78, depthWrite: false}),
      woodStand: lookToon({color: '#8a5a32'}),
      bulbMat: new THREE.MeshBasicMaterial({map: drawBulb(), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide}),
      coinMat: new THREE.MeshBasicMaterial({map: drawCoin(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide}),
      patentMat: lookToon({
        map: drawPlaque(
          [
            ['U.S. PATENT 1923', 0.8, '#241726'],
            ['3-WAY SIGNAL', 1.25, '#b2391f'],
            ['$40,000', 1.4, '#27493f'],
          ],
          {w: 512, h: 320, bg: '#f6e7b4', border: '#241726', inner: '#d8a63c', rivets: true},
        ),
        emissive: '#3a2c14',
      }),
    };
  }, []);
  return useMemo(() => ({storeMats, propMats}), [storeMats, propMats]);
};

type SetData = ReturnType<typeof useSetData>;
type P = {d: SetData; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const cylGeo = new THREE.CylinderGeometry(0.55, 0.85, 1, 14);
const flareGeo = new THREE.CylinderGeometry(0.45, 1, 1, 14);
const sphGeo = new THREE.SphereGeometry(0.5, 14, 10);
const planeGeo = new THREE.PlaneGeometry(1, 1);

const TrafficSignal: React.FC<{
  m: SetData['propMats'];
  pos: V3;
  lit: 'red' | 'yellow' | 'green' | 'none';
  threeLight: boolean;
  armUp: number;
  cam: THREE.Vector3;
  tabletop?: boolean;
}> = ({m, pos, lit, threeLight, armUp, cam, tabletop = false}) => {
  const ry = Math.atan2(cam.x - pos[0], cam.z - pos[2]);
  const headY = tabletop ? 1.28 : 2.85;
  const poleH = tabletop ? 0.92 : 2.48;
  const hBox = threeLight ? 0.72 : 0.52;
  const lensOffsets: {key: 'red' | 'yellow' | 'green'; y: number}[] = threeLight
    ? [
        {key: 'red', y: 0.21},
        {key: 'yellow', y: 0.0},
        {key: 'green', y: -0.21},
      ]
    : [
        {key: 'red', y: 0.12},
        {key: 'green', y: -0.12},
      ];

  const lensMat = (k: 'red' | 'yellow' | 'green') => {
    const active = lit === k;
    if (k === 'red') return active ? m.redOn : m.redOff;
    if (k === 'yellow') return active ? m.amberOn : m.amberOff;
    return active ? m.greenOn : m.greenOff;
  };
  const glowMat = (k: 'red' | 'yellow' | 'green') =>
    k === 'red' ? m.redGlow : k === 'yellow' ? m.amberGlow : m.greenGlow;

  return (
    <group position={pos}>
      {/* Flared cast-iron/wood base & tapered pole */}
      <mesh geometry={flareGeo} material={tabletop ? m.woodStand : m.iron} position={[0, 0.14, 0]} scale={[tabletop ? 0.22 : 0.28, 0.28, tabletop ? 0.22 : 0.28]} castShadow />
      <mesh geometry={cylGeo} material={m.iron} position={[0, poleH / 2, 0]} scale={[tabletop ? 0.06 : 0.09, poleH, tabletop ? 0.06 : 0.09]} castShadow />

      {/* Brass 3-light or 2-light beacon housing */}
      <group position={[0, headY, 0]} rotation={[0, ry * 0.25, 0]}>
        {/* Dark ink outline shell + brass body */}
        <mesh geometry={boxGeo} material={m.ink} scale={[0.31, hBox + 0.05, 0.31]} />
        <mesh geometry={boxGeo} material={m.brass} scale={[0.27, hBox, 0.27]} castShadow />
        {/* Finial cap */}
        <mesh geometry={sphGeo} material={m.brass} position={[0, hBox / 2 + 0.06, 0]} scale={[0.14, 0.12, 0.14]} />

        {/* Lenses on all 4 sides or front+sides for crystal-clear silhouette */}
        {lensOffsets.map(({key, y}) => {
          const isLit = lit === key;
          return (
            <group key={key} position={[0, y, 0]}>
              {[
                [0, 0, 0.14, 0],
                [0, 0, -0.14, Math.PI],
                [-0.14, 0, 0, -Math.PI / 2],
                [0.14, 0, 0, Math.PI / 2],
              ].map(([lx, ly, lz, lry], idx) => (
                <group key={idx} position={[lx, ly, lz]} rotation={[0, lry, 0]}>
                  <mesh geometry={sphGeo} material={lensMat(key)} scale={[0.14, 0.14, 0.06]} />
                  {isLit && (
                    <mesh geometry={planeGeo} material={glowMat(key)} position={[0, 0, 0.05]} scale={0.55} renderOrder={3} />
                  )}
                </group>
              ))}
            </group>
          );
        })}

        {/* Mechanical swinging CAUTION semaphore arm when 3-light signal is active */}
        {threeLight && (
          <group position={[0.15, 0.04, 0]} rotation={[0, 0, -1.35 + armUp * 1.15]}>
            <mesh geometry={boxGeo} material={m.ink} position={[0.2, 0, 0]} scale={[0.42, 0.09, 0.04]} />
            <mesh geometry={boxGeo} material={m.amberOn} position={[0.2, 0, 0]} scale={[0.39, 0.065, 0.045]} />
          </group>
        )}
      </group>
    </group>
  );
};

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => {
  const {storeMats, propMats} = d;
  const ryLam = (x: number, z: number) => Math.atan2(cam.x - x, cam.z - z);

  return (
    <>
      <Set m={storeMats} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}
      <ThingsView t={st.things} f={f} cam={cam} />

      {/* Warm amber lamp halos along street */}
      {LAMPS_N.map((x) => (
        <mesh
          key={'ln' + x}
          geometry={planeGeo}
          material={propMats.lampHalo}
          position={[x, 3.32, 7.9]}
          rotation={[0, ryLam(x, 7.9), 0]}
          scale={1.4}
          renderOrder={2}
        />
      ))}
      {LAMPS_F.map((x) => (
        <mesh
          key={'lf' + x}
          geometry={planeGeo}
          material={propMats.lampHalo}
          position={[x, 3.32, 18.5]}
          rotation={[0, ryLam(x, 18.5), 0]}
          scale={1.4}
          renderOrder={2}
        />
      ))}

      {/* Hero street traffic signals */}
      {st.signal && (
        <TrafficSignal
          m={propMats}
          pos={st.signal.p}
          lit={st.signal.lit}
          threeLight={st.signal.threeLight}
          armUp={st.signal.armUp}
          cam={cam}
        />
      )}

      {/* Extra street signals visible down the avenue in boom */}
      {st.extraSignals.map((p, idx) => (
        <TrafficSignal
          key={'es' + idx}
          m={propMats}
          pos={p}
          lit="yellow"
          threeLight
          armUp={1}
          cam={cam}
        />
      ))}

      {/* Workshop prototype signal (turn beat) */}
      {st.protoSignal && (
        <TrafficSignal
          m={propMats}
          pos={st.protoSignal.p}
          lit={st.protoSignal.lit}
          threeLight
          armUp={st.protoSignal.armUp}
          cam={cam}
          tabletop
        />
      )}

      {/* Workshop floating idea lightbulb */}
      {st.workshopBulb && st.bulbScale > 0.02 && (
        <mesh
          geometry={planeGeo}
          material={propMats.bulbMat}
          position={st.workshopBulb}
          rotation={[0, ryLam(st.workshopBulb[0], st.workshopBulb[2]), 0]}
          scale={0.44 * st.bulbScale}
          renderOrder={4}
        />
      )}

      {/* Analogy: crimson wool runner rug yanked out on the sidewalk */}
      {st.rug && (
        <group position={st.rug}>
          <mesh geometry={boxGeo} material={propMats.ink} position={[0, 0.015, 0]} scale={[1.18, 0.025, 0.62]} />
          <mesh geometry={boxGeo} material={propMats.rug} position={[0, 0.024, 0]} scale={[1.12, 0.022, 0.56]} castShadow />
          <mesh geometry={boxGeo} material={propMats.rugTrim} position={[-0.58, 0.02, 0]} scale={[0.07, 0.018, 0.54]} />
          <mesh geometry={boxGeo} material={propMats.rugTrim} position={[0.58, 0.02, 0]} scale={[0.07, 0.018, 0.54]} />
        </group>
      )}

      {/* Crash smoke puffs above piled-up cars outside RIALTO */}
      {st.smokes.map((sp, i) => (
        <group key={'sm' + i} position={sp}>
          <mesh geometry={sphGeo} material={propMats.smoke} position={[0, 0.1 * Math.sin(f * 0.14 + i), 0]} scale={[0.55, 0.42, 0.55]} />
          <mesh geometry={sphGeo} material={propMats.smoke} position={[0.24, 0.28 + 0.08 * Math.cos(f * 0.18 + i), 0.1]} scale={[0.42, 0.34, 0.42]} />
          <mesh geometry={sphGeo} material={propMats.smoke} position={[-0.2, 0.44 + 0.07 * Math.sin(f * 0.16 + i), -0.05]} scale={[0.32, 0.28, 0.32]} />
        </group>
      ))}

      {/* Boom: $40,000 Patent Plaque + cascading brass coins */}
      {st.patent && (
        <group position={st.patent} rotation={[0, ryLam(st.patent[0], st.patent[2]), 0]}>
          <mesh geometry={boxGeo} material={propMats.woodStand} position={[0, 0.42, 0]} scale={[0.16, 0.84, 0.16]} castShadow />
          <mesh geometry={boxGeo} material={propMats.brass} position={[0, 0.96, 0]} scale={[0.68, 0.44, 0.06]} castShadow />
          <mesh geometry={planeGeo} material={propMats.patentMat} position={[0, 0.96, 0.036]} scale={[0.62, 0.38, 1]} />
          {Array.from({length: 9}, (_, i) => {
            const x = ((i % 3) - 1) * 0.26 + Math.sin(f * 0.09 + i) * 0.05;
            const y = 1.28 + ((i * 0.18 + (f % 45) / 45) % 0.72);
            const z = ((i % 2) - 0.5) * 0.12;
            return (
              <mesh
                key={'cn' + i}
                geometry={planeGeo}
                material={propMats.coinMat}
                position={[x, y, z]}
                rotation={[0, (f * 0.12 + i) % (Math.PI * 2), 0]}
                scale={0.14}
              />
            );
          })}
        </group>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
