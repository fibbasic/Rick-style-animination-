// 3D set wrapper for 08_midnight_sedan: downtown midnight avenue, driverless phantom sedan FX, pocket watch, ledger & flashlight.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView, type CarP} from '../../engine/kits/downtown/street';
import {LAMPS_N, LAMPS_F} from '../../engine/kits/downtown/townData';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: null,
  bed: '08_midnight_sedan_bed.mp3',
};

const cv = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
const toTex = (c: HTMLCanvasElement) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const glowTex = (() => {
  if (typeof document === 'undefined') return null as any;
  const c = cv(128, 128);
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.35, 'rgba(255,255,255,0.48)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return toTex(c);
})();

const coneTex = (() => {
  if (typeof document === 'undefined') return null as any;
  const c = cv(128, 256);
  const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, 'rgba(255,255,255,0.85)');
  gr.addColorStop(0.55, 'rgba(255,255,255,0.22)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 256);
  g.globalCompositeOperation = 'destination-in';
  const h = g.createLinearGradient(0, 0, 128, 0);
  h.addColorStop(0, 'rgba(0,0,0,0)');
  h.addColorStop(0.5, 'rgba(0,0,0,1)');
  h.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = h;
  g.fillRect(0, 0, 128, 256);
  return toTex(c);
})();

const watchDialTex = (() => {
  if (typeof document === 'undefined') return null as any;
  const c = cv(256, 256);
  const g = c.getContext('2d')!;
  g.beginPath();
  g.arc(128, 128, 120, 0, Math.PI * 2);
  g.fillStyle = '#efe6ce';
  g.fill();
  g.lineWidth = 10;
  g.strokeStyle = '#241726';
  g.stroke();
  g.fillStyle = '#241726';
  g.font = '900 28px "Archivo Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.fillText(String(i), 128 + Math.sin(a) * 88, 128 - Math.cos(a) * 88);
  }
  return toTex(c);
})();

const ledgerTex = (() => {
  if (typeof document === 'undefined') return null as any;
  const c = cv(256, 256);
  const g = c.getContext('2d')!;
  g.fillStyle = '#f2e8cf';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#241726';
  g.fillRect(125, 0, 6, 256);
  g.font = '900 32px "Archivo Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillStyle = '#9e2824';
  g.fillText('1929', 64, 72);
  g.fillText('GONE', 192, 72);
  g.fillStyle = '#7a6e5c';
  for (let r = 0; r < 6; r++) {
    g.fillRect(20, 108 + r * 20, 88, 6);
    g.fillRect(148, 108 + r * 20, 88, 6);
  }
  return toTex(c);
})();

const newsTex = (() => {
  if (typeof document === 'undefined') return null as any;
  const c = cv(256, 320);
  const g = c.getContext('2d')!;
  g.fillStyle = '#f2e8cf';
  g.fillRect(0, 0, 256, 320);
  g.strokeStyle = '#241726';
  g.lineWidth = 8;
  g.strokeRect(8, 8, 240, 304);
  g.fillStyle = '#241726';
  g.font = '900 22px "Archivo Black", Impact, sans-serif';
  g.textAlign = 'center';
  g.fillText('OKLAHOMA NEWS', 128, 42);
  g.fillRect(24, 54, 208, 4);
  g.fillStyle = '#9e2824';
  g.font = '900 34px "Archivo Black", Impact, sans-serif';
  g.fillText('GHOST CAR', 128, 102);
  g.fillText('AT 11:59!', 128, 142);
  g.fillStyle = '#241726';
  g.font = '900 20px "Archivo Black", Impact, sans-serif';
  g.fillText('NO DRIVER', 128, 184);
  g.fillStyle = '#6c6252';
  for (let r = 0; r < 4; r++) g.fillRect(28, 206 + r * 20, 200, 7);
  return toTex(c);
})();

export const useSetData = () => {
  return useMemo(() => {
    const add = (color: string, opacity: number, map: THREE.Texture) =>
      new THREE.MeshBasicMaterial({
        color,
        map,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        fog: false,
      });

    return {
      brass: lookToon({color: '#d8a63c'}, 1.3),
      darkWood: lookToon({color: '#4e3120'}),
      crimsonBook: lookToon({color: '#6e2024'}),
      moon: new THREE.MeshBasicMaterial({color: '#dfe9ff', fog: false}),
      moonHalo: add('#9ab8ff', 0.32, glowTex),
      headCone: add('#dbe8ff', 0.42, coneTex),
      headPool: add('#c4d8ff', 0.36, glowTex),
      tailGlow: add('#ff2e2e', 0.72, glowTex),
      tailCore: new THREE.MeshBasicMaterial({color: '#ff3630'}),
      ghostMist: add('#78a6ff', 0.32, glowTex),
      frostMat: new THREE.MeshBasicMaterial({
        color: '#d8eeff',
        map: glowTex,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      lampHalo: add('#ffb562', 0.52, glowTex),
      flashBeam: add('#fff4c4', 0.68, coneTex),
      watchDial: new THREE.MeshBasicMaterial({map: watchDialTex, transparent: true, alphaTest: 0.1, side: THREE.DoubleSide}),
      handInk: new THREE.MeshBasicMaterial({color: '#241726'}),
      ledgerPage: new THREE.MeshBasicMaterial({map: ledgerTex, side: THREE.DoubleSide}),
      newsPage: new THREE.MeshBasicMaterial({map: newsTex, side: THREE.DoubleSide}),
      shadowPool: new THREE.MeshBasicMaterial({color: '#06091a', map: glowTex, transparent: true, opacity: 0.72, depthWrite: false}),
    };
  }, []);
};

type SetData = ReturnType<typeof useSetData>;
type P = {d: SetData; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const planeGeo = new THREE.PlaneGeometry(1, 1);
const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 20);
const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const sphGeo = new THREE.SphereGeometry(1, 12, 10);

const PhantomFX: React.FC<{d: SetData; c: CarP; st: Stage; f: number; cam: THREE.Vector3}> = ({d, c, st, f, cam}) => {
  const ry = c.ry ?? 0;
  const rx = Math.cos(ry);
  const rz = -Math.sin(ry);
  const fogPhase = f * 0.04;
  return (
    <group position={c.p} rotation={[0, ry, 0]}>
      {/* Twin volumetric headlight cones & ground spill */}
      {st.headlightCone > 0.05 &&
        [-0.5, 0.5].map((z) => (
          <group key={'hl' + z}>
            <mesh
              geometry={planeGeo}
              material={d.headCone}
              position={[2.14 + 2.6, 0.85, z]}
              rotation={[-Math.PI / 2, 0, Math.PI / 2]}
              scale={[0.85, 5.2, 1]}
              renderOrder={2}
            />
            <mesh
              geometry={planeGeo}
              material={d.headPool}
              position={[2.14 + 3.4, 0.025, z]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[5.6, 1.35 * st.headlightCone, 1]}
              renderOrder={2}
            />
            <mesh
              geometry={planeGeo}
              material={d.headPool}
              position={[2.16, 1.02, z]}
              rotation={[0, Math.PI / 2, 0]}
              scale={0.75 * st.headlightCone}
              renderOrder={2}
            />
          </group>
        ))}

      {/* Crimson tail-light flare on flip / chase */}
      {st.tailFlare > 0.02 &&
        [-0.58, 0.58].map((z) => (
          <group key={'tl' + z}>
            <mesh geometry={sphGeo} material={d.tailCore} position={[-2.07, 0.72, z]} scale={0.09} />
            <mesh
              geometry={planeGeo}
              material={d.tailGlow}
              position={[-2.14, 0.72, z]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={1.3 * st.tailFlare}
              renderOrder={3}
            />
            <mesh
              geometry={planeGeo}
              material={d.tailGlow}
              position={[-2.9, 0.03, z]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[2.2 * st.tailFlare, 1.2 * st.tailFlare, 1]}
              renderOrder={2}
            />
          </group>
        ))}

      {/* Empty driver seat eerie spectral aura & frosted glass */}
      <mesh
        geometry={planeGeo}
        material={d.ghostMist}
        position={[-0.2, 1.32, 0]}
        rotation={[0, Math.atan2(cam.x - (c.p[0] - 0.2 * rx), cam.z - (c.p[2] - 0.2 * rz)) - ry, 0]}
        scale={[1.15, 0.78, 1]}
        renderOrder={2}
      />
      {st.frost > 0.05 &&
        [-0.78, 0.78].map((z) => (
          <mesh
            key={'fr' + z}
            geometry={planeGeo}
            material={d.frostMat}
            position={[-0.18, 1.32, z]}
            scale={[1.15, 0.34, 1]}
            renderOrder={3}
          />
        ))}

      {/* Low ground mist puffs curling around the phantom tires */}
      {st.mist > 0.05 &&
        [-1.3, 0, 1.3].map((x, idx) => (
          <mesh
            key={'ms' + idx}
            geometry={planeGeo}
            material={d.ghostMist}
            position={[x + Math.sin(fogPhase + idx) * 0.22, 0.14, Math.cos(fogPhase + idx * 1.4) * 0.95]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[1.8 * st.mist, 1.2 * st.mist, 1]}
            renderOrder={2}
          />
        ))}
    </group>
  );
};

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => {
  const s = shotAt(f);
  const ryLam = (x: number, z: number) => Math.atan2(cam.x - x, cam.z - z);

  return (
    <>
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => (
        <Car key={i} c={c} />
      ))}
      <ThingsView t={st.things} f={f} cam={cam} />

      {/* Pale silver midnight moon & halo high above the silhouette skyline */}
      <group position={[-18, 22, -32]}>
        <mesh geometry={planeGeo} material={d.moonHalo} rotation={[0, ryLam(-18, -32), 0]} scale={10.5} />
        <mesh geometry={sphGeo} material={d.moon} scale={1.9} />
      </group>

      {/* Practical warm amber lamp pools along Oklahoma Avenue */}
      {LAMPS_N.map((x) => (
        <mesh
          key={'ln' + x}
          geometry={planeGeo}
          material={d.lampHalo}
          position={[x, 3.32, 7.9]}
          rotation={[0, ryLam(x, 7.9), 0]}
          scale={1.55}
          renderOrder={2}
        />
      ))}
      {LAMPS_F.map((x) => (
        <mesh
          key={'lf' + x}
          geometry={planeGeo}
          material={d.lampHalo}
          position={[x, 3.32, 18.5]}
          rotation={[0, ryLam(x, 18.5), 0]}
          scale={1.55}
          renderOrder={2}
        />
      ))}

      {/* Subtle warm-amber practical light pooling on the current sidewalk action */}
      <pointLight position={[cam.x, 3.1, 7.5]} intensity={3.2} distance={10} decay={1.6} color="#ffbf70" />

      {/* Story-car spectral & headlight effects */}
      {st.nStoryCars > 0 && st.cars[0] && <PhantomFX d={d} c={st.cars[0]} st={st} f={f} cam={cam} />}

      {/* Analogy: Giant golden pocket watch ticking over an ink-black shadow pool */}
      {st.watch && (
        <group position={st.watch.p} rotation={[0, ryLam(st.watch.p[0], st.watch.p[2]), 0]}>
          <mesh geometry={planeGeo} material={d.shadowPool} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[1.45, 0.9, 1]} />
          <group position={[0, 0.48 + Math.sin(s.lf * 0.1) * 0.03, 0]}>
            <mesh geometry={cylGeo} material={d.brass} rotation={[Math.PI / 2, 0, 0]} scale={[0.38, 0.1, 0.38]} castShadow />
            <mesh geometry={cylGeo} material={d.brass} position={[0, 0.44, 0]} scale={[0.055, 0.12, 0.055]} />
            <mesh geometry={planeGeo} material={d.watchDial} position={[0, 0, 0.055]} scale={[0.64, 0.64, 1]} />
            <group position={[0, 0, 0.062]} rotation={[0, 0, -st.watch.sec * Math.PI * 2]}>
              <mesh geometry={boxGeo} material={d.handInk} position={[0, 0.11, 0]} scale={[0.02, 0.22, 0.01]} />
            </group>
            <mesh geometry={boxGeo} material={d.handInk} position={[0.07, 0.04, 0.062]} rotation={[0, 0, -1.05]} scale={[0.026, 0.15, 0.01]} />
          </group>
        </group>
      )}

      {/* Turn: Wooden pedestal with dusty open 1929 Town Ledger */}
      {st.ledger && (
        <group position={st.ledger.p} rotation={[0, ryLam(st.ledger.p[0], st.ledger.p[2]), 0]}>
          <mesh geometry={boxGeo} material={d.darkWood} position={[0, 0.38, 0]} scale={[0.24, 0.76, 0.24]} castShadow />
          <mesh geometry={boxGeo} material={d.crimsonBook} position={[0, 0.8, 0]} rotation={[0.35, 0, 0]} scale={[0.56, 0.05, 0.4]} castShadow />
          <mesh
            geometry={planeGeo}
            material={d.ledgerPage}
            position={[0, 0.83, 0.01]}
            rotation={[-Math.PI / 2 + 0.35, 0, 0]}
            scale={[0.5 * (0.4 + 0.6 * st.ledger.open), 0.34, 1]}
          />
        </group>
      )}

      {/* Diegetic 1937 world headline tucked outside THE OKLAHOMA NEWS facade */}
      <group position={[9.8, 0, 4.45]} rotation={[0, 0.18, 0]}>
        <mesh geometry={boxGeo} material={d.darkWood} position={[0, 0.45, 0]} scale={[0.54, 0.9, 0.06]} castShadow />
        <mesh geometry={planeGeo} material={d.newsPage} position={[0, 0.47, 0.035]} scale={[0.46, 0.58, 1]} />
      </group>
    </>
  );
};

export const SetAfter: React.FC<P> = ({d, st}) => {
  if (!st.flashlight) return null;
  const {from, to, shake} = st.flashlight;
  const fx = from[0] + shake;
  const tx = to[0] + shake * 2.2;
  const mx = (fx + tx) / 2;
  const my = (from[1] + to[1]) / 2;
  const mz = (from[2] + to[2]) / 2;
  const dx = tx - fx;
  const dy = to[1] - from[1];
  const dz = to[2] - from[2];
  const len = Math.hypot(dx, dy, dz);
  return (
    <mesh
      geometry={planeGeo}
      material={d.flashBeam}
      position={[mx, my, mz]}
      rotation={[Math.PI / 2 - Math.atan2(dy, Math.hypot(dx, dz)), 0, Math.atan2(dx, dz)]}
      scale={[1.05, len, 1]}
      renderOrder={3}
    />
  );
};
