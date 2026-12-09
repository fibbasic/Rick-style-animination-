// Custom props & lodge sets for "The Spiteful Chef Who Invented the Potato Chip" (George Crum, 1853).
import React from 'react';
import * as THREE from 'three';
import '@react-three/fiber';
import {LOOK_RAMP as ramp, lookToon} from '../../engine/look/look';
import {INT_X, INT_Z} from './solids';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const toon = lookToon;

const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 20);
const SPH = new THREE.SphereGeometry(1, 16, 12);
const CONE = new THREE.ConeGeometry(1, 1, 16);
const PLANE = new THREE.PlaneGeometry(1, 1);

function boardSignTex(lines: string[], bg: string, fg: string, border = INK, w = 1024, h = 256) {
  const c = cv(w, h), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.lineWidth = 14; g.strokeStyle = border; g.strokeRect(7, 7, w - 14, h - 14);
  g.lineWidth = 5; g.strokeStyle = fg; g.strokeRect(20, 20, w - 40, h - 40);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((t, i) => {
    let fs = (h * 0.62) / lines.length;
    g.font = `900 ${fs}px ${FONT}`;
    while (g.measureText(t).width > w * 0.84) { fs *= 0.92; g.font = `900 ${fs}px ${FONT}`; }
    g.fillText(t, w / 2, (h / lines.length) * (i + 0.5) + 4);
  });
  return tex(c);
}

function stripeTex(c1: string, c2: string) {
  const c = cv(512, 256), g = c.getContext('2d')!;
  for (let i = 0; i < 16; i++) {
    g.fillStyle = i % 2 ? c2 : c1;
    g.fillRect(i * 32, 0, 32, 256);
  }
  return tex(c);
}

function woodFloorTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#9b6b3e'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    g.fillStyle = y % 64 === 0 ? '#8c5f35' : '#a67445';
    g.fillRect(0, y, 256, 30);
    g.fillStyle = 'rgba(36,23,38,0.28)';
    g.fillRect(0, y + 30, 256, 2);
  }
  const t = tex(c, true); t.repeat.set(5, 5); return t;
}

function intWallTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#f2e4c8'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#e4cfac';
  for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256);
  g.fillStyle = '#8b2f24'; g.fillRect(0, 196, 256, 60);
  g.fillStyle = INK; g.fillRect(0, 192, 256, 4);
  const t = tex(c, true); t.repeat.set(4, 1); return t;
}

let _M: ReturnType<typeof buildMats> | null = null;
function buildMats() {
  void ramp;
  return {
    ink: toon({color: INK}),
    lodgeWall: toon({color: '#a8443a'}),
    lodgeTrim: toon({color: '#f4ead6'}),
    awnRed: toon({map: stripeTex('#b2391f', '#f4ead6')}),
    wood: toon({color: '#8f5f35'}),
    woodDark: toon({color: '#4e311d'}),
    linen: toon({color: '#f6efe0'}),
    castIron: toon({color: '#222029'}),
    copper: toon({color: '#d4743b'}),
    steel: toon({color: '#cfd6e0'}),
    goldOil: toon({color: '#f2b234'}),
    chipGold: toon({color: '#f4c542'}),
    frySoggy: toon({color: '#c9a66b'}),
    potatoSkin: toon({color: '#9c6c44'}),
    potatoFlesh: toon({color: '#f3e5b8'}),
    salt: new THREE.MeshBasicMaterial({color: '#ffffff'}),
    steam: new THREE.MeshBasicMaterial({color: '#fff6e8', transparent: true, opacity: 0.72}),
    plate: toon({color: '#fbf7ee'}),
    bowlRed: toon({color: '#b2391f'}),
    woodFloor: toon({map: woodFloorTex()}),
    intWall: toon({map: intWallTex()}),
    windowSky: new THREE.MeshBasicMaterial({color: '#8fb4dc'}),
    lodgeSign: new THREE.MeshBasicMaterial({map: boardSignTex(['MOON LAKE LODGE'], '#241726', '#f2c23a')}),
    lodgeSub: new THREE.MeshBasicMaterial({map: boardSignTex(['CRISPY CHIPS!'], '#1b6b5f', '#fbf3e0')}),
    friesSub: new THREE.MeshBasicMaterial({map: boardSignTex(['FINE DINING'], '#b2391f', '#fbf3e0')}),
    kitchenSign: new THREE.MeshBasicMaterial({map: boardSignTex(['CHEF GEORGE KITCHEN'], '#241726', '#f2c23a')}),
    diningSign: new THREE.MeshBasicMaterial({map: boardSignTex(['MOON LAKE DINING'], '#8b2f24', '#f6e7b4')}),
    crunchBadge: new THREE.MeshBasicMaterial({map: boardSignTex(['* CRUNCH! *'], '#f2c23a', '#b2391f')}),
  };
}
const M = () => (_M ??= buildMats());

/** Hero object: cast-iron skillet / kettle with either thick soggy fries or curled golden chips + knife + salt shaker */
export const ChefSkilletStation: React.FC<{
  p: [number, number, number];
  mode: 'soggy' | 'slice' | 'fry' | 'salt';
  t: number;
}> = ({p, mode, t}) => {
  const m = M();
  const sizzle = Math.sin(t * 14) * 0.015;
  const knifeY = mode === 'slice' ? 0.14 + Math.abs(Math.sin(t * 9)) * 0.12 : 0.08;
  const saltTilt = mode === 'salt' ? -2.2 : 0;
  return (
    <group position={p}>
      <mesh geometry={CYL} material={m.castIron} position={[0, 0.03, 0]} scale={[0.42, 0.06, 0.42]} castShadow />
      <mesh geometry={CYL} material={m.copper} position={[0, 0.1, 0]} scale={[0.38, 0.09, 0.38]} castShadow />
      <mesh geometry={BOX} material={m.castIron} position={[0.46, 0.13, 0]} rotation={[0, 0, 0.12]} scale={[0.28, 0.035, 0.055]} />
      <mesh geometry={CYL} material={m.goldOil} position={[0, 0.145, 0]} scale={[0.35, 0.02, 0.35]} />

      {mode === 'slice' && (
        <group position={[-0.48, 0.03, 0.08]}>
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0, 0]} scale={[0.42, 0.04, 0.28]} castShadow />
          <mesh geometry={SPH} material={m.potatoSkin} position={[-0.08, 0.07, 0]} scale={[0.11, 0.075, 0.08]} />
          {[0, 1, 2, 3].map((i) => (
            <mesh
              key={i}
              geometry={CYL}
              material={m.potatoFlesh}
              position={[0.06 + i * 0.032, 0.04, (i % 2 ? 0.02 : -0.02)]}
              scale={[0.055, 0.008, 0.055]}
            />
          ))}
          <mesh geometry={BOX} material={m.steel} position={[0.02, knifeY, 0]} scale={[0.24, 0.05, 0.012]} />
          <mesh geometry={BOX} material={m.woodDark} position={[-0.14, knifeY, 0]} scale={[0.1, 0.03, 0.024]} />
        </group>
      )}

      {(mode === 'fry' || mode === 'salt') &&
        Array.from({length: 11}, (_, i) => {
          const a = (i / 11) * Math.PI * 2;
          const r = 0.09 + (i % 3) * 0.08;
          return (
            <mesh
              key={i}
              geometry={CYL}
              material={m.chipGold}
              position={[Math.cos(a) * r, 0.17 + (i % 2) * 0.02 + Math.abs(sizzle), Math.sin(a) * r]}
              rotation={[0.35 * Math.sin(i + t), a, 0.28]}
              scale={[0.072, 0.012, 0.058]}
              castShadow
            />
          );
        })}

      {mode === 'soggy' &&
        Array.from({length: 8}, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              geometry={BOX}
              material={m.frySoggy}
              position={[Math.cos(a) * 0.11, 0.16, Math.sin(a) * 0.11]}
              rotation={[0.1, a + 0.4, 0.12]}
              scale={[0.19, 0.04, 0.045]}
            />
          );
        })}

      {(mode === 'fry' || mode === 'soggy') &&
        [0, 1, 2].map((i) => {
          const phase = (t * 0.9 + i * 0.33) % 1;
          return (
            <mesh
              key={'st' + i}
              geometry={SPH}
              material={m.steam}
              position={[Math.sin(i * 2.1 + t * 2) * 0.12, 0.24 + phase * 0.42, Math.cos(i * 1.7) * 0.09]}
              scale={0.055 * (1 - phase * 0.4)}
            />
          );
        })}

      {mode === 'salt' && (
        <group position={[0.14, 0.45, 0.05]} rotation={[0, 0, saltTilt]}>
          <mesh geometry={CYL} material={m.plate} position={[0, 0, 0]} scale={[0.065, 0.16, 0.065]} />
          <mesh geometry={SPH} material={m.steel} position={[0, 0.09, 0]} scale={0.068} />
          {[0, 1, 2, 3, 4].map((i) => {
            const p0 = (t * 2.2 + i * 0.2) % 1;
            return <mesh key={i} geometry={SPH} material={m.salt} position={[-0.12 - p0 * 0.18, 0.08 + i * 0.02, (i - 2) * 0.03]} scale={0.014} />;
          })}
        </group>
      )}
    </group>
  );
};

export const ChipBowlPlate: React.FC<{p: [number, number, number]; crispy?: boolean; scale?: number}> = ({
  p,
  crispy = true,
  scale = 1,
}) => {
  const m = M();
  return (
    <group position={p} scale={scale}>
      <mesh geometry={CYL} material={crispy ? m.bowlRed : m.plate} position={[0, 0.045, 0]} scale={[0.24, 0.075, 0.24]} castShadow />
      {crispy ? (
        Array.from({length: 12}, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const r = 0.05 + (i % 3) * 0.048;
          return (
            <mesh
              key={i}
              geometry={CYL}
              material={m.chipGold}
              position={[Math.cos(a) * r, 0.1 + (i % 3) * 0.026, Math.sin(a) * r]}
              rotation={[0.45, a, 0.35]}
              scale={[0.065, 0.011, 0.05]}
            />
          );
        })
      ) : (
        Array.from({length: 7}, (_, i) => (
          <mesh
            key={i}
            geometry={BOX}
            material={m.frySoggy}
            position={[(i - 3) * 0.042, 0.095 + (i % 2) * 0.022, (i % 3 - 1) * 0.03]}
            rotation={[0.12, i * 0.4, 0.18]}
            scale={[0.16, 0.038, 0.04]}
          />
        ))
      )}
    </group>
  );
};

export const LodgeStreetSet: React.FC<{chipsOut?: boolean}> = ({chipsOut = false}) => {
  const m = M();
  return (<>
    <group position={[0, 0, 4.12]}>
      <mesh geometry={BOX} material={m.lodgeWall} position={[0, 4.5, -1.45]} scale={[8.1, 9.0, 2.9]} castShadow receiveShadow />
      {[-3.85, 3.85].map((x, i) => <mesh key={'lp' + i} geometry={BOX} material={m.lodgeTrim} position={[x, 4.5, 0.05]} scale={[0.36, 9.0, 0.16]} />)}
      <mesh geometry={BOX} material={m.lodgeTrim} position={[0, 8.85, 0.14]} scale={[8.2, 0.34, 0.36]} />
      <mesh geometry={BOX} material={m.ink} position={[0, 1.35, 0.03]} scale={[2.2, 2.7, 0.08]} />
      <mesh geometry={BOX} material={m.lodgeTrim} position={[-1.18, 1.35, 0.06]} scale={[0.16, 2.75, 0.14]} />
      <mesh geometry={BOX} material={m.lodgeTrim} position={[1.18, 1.35, 0.06]} scale={[0.16, 2.75, 0.14]} />
      <mesh geometry={BOX} material={m.awnRed} position={[0, 2.85, 0.62]} rotation={[0.35, 0, 0]} scale={[7.6, 0.1, 1.3]} castShadow />
      <mesh geometry={BOX} material={m.ink} position={[0, 4.05, 0.08]} scale={[7.1, 1.25, 0.14]} />
      <mesh geometry={PLANE} material={m.lodgeSign} position={[0, 4.05, 0.16]} scale={[6.9, 1.12, 1]} />
      <mesh geometry={BOX} material={m.ink} position={[0, 5.45, 0.08]} scale={[6.2, 1.25, 0.14]} />
      <mesh geometry={PLANE} material={chipsOut ? m.lodgeSub : m.friesSub} position={[0, 5.45, 0.16]} scale={[6.0, 1.12, 1]} />
    </group>

    <group position={[-1.0, 0, 5.7]}>
      <mesh geometry={BOX} material={m.woodDark} position={[0, 0.34, 0]} scale={[0.78, 0.68, 0.52]} castShadow receiveShadow />
      <mesh geometry={BOX} material={m.linen} position={[0, 0.7, 0]} scale={[0.88, 0.05, 0.6]} castShadow />
      <ChipBowlPlate p={[0, 0.725, 0]} crispy={chipsOut} scale={1.35} />
    </group>
  </>);
};

export const InteriorScene: React.FC<{
  mode: 'kitchen' | 'dining';
  panMode?: 'soggy' | 'slice' | 'fry' | 'salt';
  t?: number;
  crispyBowl?: boolean;
  showCrunch?: boolean;
}> = ({mode, panMode = 'fry', t = 0, crispyBowl = false, showCrunch = false}) => {
  const m = M();
  return (
    <group position={[INT_X, 0, INT_Z]}>
      <mesh geometry={PLANE} material={m.woodFloor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} scale={[11.2, 10.6, 1]} receiveShadow />
      <mesh geometry={BOX} material={m.intWall} position={[0, 2.3, -5.0]} scale={[11.2, 4.6, 0.25]} receiveShadow />
      <mesh geometry={BOX} material={m.intWall} position={[-5.6, 2.3, 0.3]} scale={[0.25, 4.6, 10.8]} receiveShadow />
      <mesh geometry={BOX} material={m.intWall} position={[5.6, 2.3, 0.3]} scale={[0.25, 4.6, 10.8]} receiveShadow />
      <mesh geometry={BOX} material={m.woodDark} position={[0, 4.65, 0.3]} scale={[11.4, 0.2, 10.8]} />
      {[-3.4, 3.4].map((x, i) => (
        <group key={'iw' + i} position={[x, 2.4, -4.85]}>
          <mesh geometry={PLANE} material={m.windowSky} scale={[1.5, 2.2, 1]} />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0, 0.02]} scale={[1.65, 0.08, 0.08]} />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0, 0.02]} scale={[0.08, 2.3, 0.08]} />
        </group>
      ))}
      <group position={[0, 3.6, -0.4]}>
        <mesh geometry={CYL} material={m.ink} position={[0, 0.55, 0]} scale={[0.02, 1.1, 0.02]} />
        <mesh geometry={CONE} material={m.copper} position={[0, 0.08, 0]} scale={[0.42, 0.24, 0.42]} />
      </group>

      {mode === 'kitchen' && (
        <group position={[0, 0, -1.5]}>
          <mesh geometry={PLANE} material={m.kitchenSign} position={[0, 2.68, -3.28]} scale={[2.1, 0.54, 1]} />
          <mesh geometry={BOX} material={m.wood} position={[0, 0.31, 0]} scale={[3.3, 0.62, 1.05]} castShadow receiveShadow />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.65, 0]} scale={[3.4, 0.07, 1.15]} castShadow />
          <ChefSkilletStation p={[0.45, 0.685, 0.05]} mode={panMode} t={t} />
        </group>
      )}

      {mode === 'dining' && (
        <group position={[0, 0, -1.5]}>
          <mesh geometry={PLANE} material={m.diningSign} position={[0, 2.85, -3.28]} scale={[3.0, 0.72, 1]} />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.32, 0]} scale={[2.6, 0.64, 1.0]} castShadow receiveShadow />
          <mesh geometry={BOX} material={m.linen} position={[0, 0.665, 0]} scale={[2.75, 0.07, 1.12]} castShadow />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.706, 0.05]} scale={[0.68, 0.018, 0.52]} />
          <ChipBowlPlate p={[0, 0.715, 0.05]} crispy={crispyBowl} scale={1.4} />
          {showCrunch && (
            <mesh geometry={PLANE} material={m.crunchBadge} position={[-1.0, 1.82, 0.2]} rotation={[0, 0, -0.07]} scale={[1.45, 0.44, 1]} />
          )}
        </group>
      )}
    </group>
  );
};
