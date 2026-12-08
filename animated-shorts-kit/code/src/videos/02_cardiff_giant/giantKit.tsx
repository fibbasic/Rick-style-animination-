// Custom 1869 Cardiff Giant kit: GiantStatue, FarmBack, FarmScene, BarnumMuseumFront, and InteriorScene
// Built in the kit's flat toon + #241726 ink outline style with Canvas2D procedural textures.
import React from 'react';
import * as THREE from 'three';
import '@react-three/fiber';
import {LOOK_RAMP as ramp, lookToon} from '../../engine/look/look';
import {FARM_X, FARM_Z, INT_X, INT_Z} from './solids';
import type {V3} from '../../engine/core/clock';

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

// Shared primitive geometries
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 18);
const SPH = new THREE.SphereGeometry(1, 16, 12);
const CONE = new THREE.ConeGeometry(1, 1, 4);
const PLANE = new THREE.PlaneGeometry(1, 1);
const CIRC = new THREE.CircleGeometry(1, 24);

// ---------- painted procedural textures ----------
function stoneTex(plaster: boolean) {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = plaster ? '#f4f0e6' : '#8d8578';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < (plaster ? 80 : 280); i++) {
    const x = (i * 73) % 256, y = (i * 137) % 256, r = 1 + (i % 3);
    g.fillStyle = plaster
      ? (i % 2 ? 'rgba(220,214,202,0.5)' : 'rgba(255,255,255,0.4)')
      : (i % 3 === 0 ? '#5c554b' : i % 3 === 1 ? '#a49b8d' : '#3d3730');
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  if (!plaster) {
    g.strokeStyle = 'rgba(36,23,38,0.22)';
    g.lineWidth = 2;
    for (let i = 0; i < 18; i++) {
      const x = (i * 47) % 240, y = (i * 89) % 240;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 14, y + 8); g.stroke();
    }
  }
  return tex(c, true);
}

function giantFaceTex(plaster: boolean) {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = plaster ? '#f6f2e8' : '#948b7d';
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = INK; g.fillStyle = INK; g.lineCap = 'round';
  g.lineWidth = 10;
  g.beginPath(); g.moveTo(58, 92); g.lineTo(112, 98); g.moveTo(144, 98); g.lineTo(198, 92); g.stroke();
  g.lineWidth = 7;
  g.beginPath(); g.arc(85, 118, 16, 0.15, Math.PI - 0.15); g.stroke();
  g.beginPath(); g.arc(171, 118, 16, 0.15, Math.PI - 0.15); g.stroke();
  g.lineWidth = 7;
  g.beginPath(); g.moveTo(128, 102); g.lineTo(124, 152); g.lineTo(138, 154); g.stroke();
  g.lineWidth = 8;
  g.beginPath(); g.moveTo(96, 184); g.quadraticCurveTo(128, 178, 160, 184); g.stroke();
  g.lineWidth = 5; g.strokeStyle = plaster ? '#c9c2b4' : '#585046';
  for (let i = 0; i < 5; i++) {
    g.beginPath(); g.moveTo(86 + i * 20, 198); g.lineTo(86 + i * 20, 236); g.stroke();
  }
  if (!plaster) {
    g.fillStyle = 'rgba(36,23,38,0.28)';
    for (let i = 0; i < 36; i++) { g.beginPath(); g.arc((i * 59) % 256, (i * 97) % 256, 2.2, 0, 7); g.fill(); }
  }
  return tex(c);
}

function boardSignTex(lines: string[], bg: string, fg: string, border = INK, w = 1024, h = 256) {
  const c = cv(w, h), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.lineWidth = 14; g.strokeStyle = border; g.strokeRect(7, 7, w - 14, h - 14);
  g.lineWidth = 5; g.strokeStyle = fg; g.strokeRect(20, 20, w - 40, h - 40);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((t, i) => {
    let fs = (h * 0.64) / lines.length;
    g.font = `900 ${fs}px ${FONT}`;
    while (g.measureText(t).width > w * 0.82) { fs *= 0.92; g.font = `900 ${fs}px ${FONT}`; }
    g.fillText(t, w / 2, (h / lines.length) * (i + 0.5) + 4);
  });
  return tex(c);
}

function grassTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#6c8f46'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 160; i++) {
    const x = (i * 67) % 256, y = (i * 113) % 256;
    g.fillStyle = i % 2 ? '#5a7a38' : '#7ea252';
    g.fillRect(x, y, 8, 4);
  }
  const t = tex(c, true); t.repeat.set(14, 14); return t;
}

function dirtTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#7c5638'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 140; i++) {
    g.fillStyle = i % 3 ? '#65442b' : '#946a47';
    g.beginPath(); g.arc((i * 83) % 256, (i * 41) % 256, 3 + (i % 5), 0, 7); g.fill();
  }
  const t = tex(c, true); t.repeat.set(4, 4); return t;
}

function barnWallTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#a83624'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = 'rgba(36,23,38,0.22)';
  for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 4, 256);
  const t = tex(c, true); t.repeat.set(3, 2); return t;
}

function stripeTentTex() {
  const c = cv(512, 256), g = c.getContext('2d')!;
  for (let i = 0; i < 16; i++) {
    g.fillStyle = i % 2 ? '#f4ead6' : '#c8432a';
    g.fillRect(i * 32, 0, 32, 256);
  }
  g.fillStyle = 'rgba(36,23,38,0.12)';
  for (let i = 0; i < 16; i++) g.fillRect(i * 32 + 27, 0, 5, 256);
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
  g.fillStyle = '#d4be96'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#c4ab82';
  for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256);
  g.fillStyle = '#6f472b'; g.fillRect(0, 196, 256, 60);
  g.fillStyle = INK; g.fillRect(0, 192, 256, 4);
  const t = tex(c, true); t.repeat.set(4, 1); return t;
}

// ---------- lazy shared materials ----------
let _M: ReturnType<typeof buildMats> | null = null;
function buildMats() {
  void ramp;
  return {
    stone: toon({map: stoneTex(false)}),
    stoneDark: toon({color: '#6b6357'}),
    plaster: toon({map: stoneTex(true)}),
    plasterShade: toon({color: '#e0dbd0'}),
    faceStone: toon({map: giantFaceTex(false)}),
    facePlaster: toon({map: giantFaceTex(true)}),
    ink: new THREE.MeshBasicMaterial({color: INK}),
    grass: toon({map: grassTex()}),
    hillFar: toon({color: '#5a7f46'}),
    hillNear: toon({color: '#4f733d'}),
    dirt: toon({map: dirtTex()}),
    pitBed: toon({color: '#3f2a1d'}),
    barn: toon({map: barnWallTex()}),
    trim: toon({color: '#f2e3c0'}),
    roof: toon({color: '#4d4347'}),
    wood: toon({color: '#8a5832'}),
    woodDark: toon({color: '#5a3820'}),
    gold: toon({color: '#e9b64a'}, 1),
    hay: toon({color: '#dba944'}),
    leaf: toon({color: '#467042'}),
    leaf2: toon({color: '#59874e'}),
    tent: toon({map: stripeTentTex(), side: THREE.DoubleSide}),
    tentSign: toon({map: boardSignTex(['SEE THE GIANT!', '50¢ ADMISSION'], '#27493f', '#f6e7b4')}),
    museumWall: toon({color: '#8f2d22'}),
    museumTrim: toon({color: '#f2c23a'}),
    museumSign: toon({map: boardSignTex(["BARNUM'S MUSEUM"], '#241726', '#f2c23a')}),
    museumSub: toon({map: boardSignTex(['THE REAL CARDIFF GIANT!', '50¢  ·  8TH WONDER'], '#b2391f', '#fbf3e0')}),
    hannumSign: toon({map: boardSignTex(['ORIGINAL GIANT', '50¢'], '#4a4a58', '#f4ead6', INK, 512, 256)}),
    velvet: toon({color: '#b2391f'}),
    woodFloor: toon({map: woodFloorTex()}),
    intWall: toon({map: intWallTex()}),
    windowSky: new THREE.MeshBasicMaterial({color: '#a8ccf0'}),
    courtSign: toon({map: boardSignTex(['SUPREME COURT · N.Y.'], '#241726', '#f2e3c0')}),
    crateSign: toon({map: boardSignTex(['P.T. BARNUM', 'PRIVATE'], '#c79a5c', '#241726', INK, 512, 256)}),
    bucketWhite: toon({color: '#f6f3ec'}),
    silver: toon({color: '#b8bec8'}, 1.2),
    blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.28, depthWrite: false}),
  };
}
const M = () => (_M ??= buildMats());

// ---------- 1. GiantStatue: the iconic 10-foot (3.0m) Cardiff Giant ----------
export type GiantProps = {
  p: V3;
  ry?: number;
  rx?: number;
  rz?: number;
  mode?: 'stone' | 'plaster';
  reveal?: number;
};

export const GiantStatue: React.FC<GiantProps> = ({p, ry = 0, rx = -Math.PI / 2, rz = 0, mode = 'stone', reveal = 1}) => {
  const m = M();
  const body = mode === 'plaster' ? m.plaster : m.stone;
  const shade = mode === 'plaster' ? m.plasterShade : m.stoneDark;
  const face = mode === 'plaster' ? m.facePlaster : m.faceStone;
  return (
    <group position={p} rotation={[rx, ry, rz]}>
      {[-0.17, 0.17].map((x, i) => (
        <group key={'f' + i} position={[x, 0.14, 0.08]}>
          <mesh geometry={BOX} material={body} scale={[0.22, 0.28, 0.34]} castShadow receiveShadow />
          <mesh geometry={BOX} material={shade} position={[0, -0.05, 0.16]} scale={[0.2, 0.14, 0.06]} />
        </group>
      ))}
      {reveal >= 0.35 && [-0.17, 0.17].map((x, i) => (
        <group key={'l' + i}>
          <mesh geometry={CYL} material={body} position={[x, 0.68, 0]} scale={[0.135, 0.86, 0.125]} castShadow receiveShadow />
          <mesh geometry={SPH} material={shade} position={[x, 1.06, 0.03]} scale={[0.14, 0.13, 0.13]} />
          <mesh geometry={CYL} material={body} position={[x, 1.38, 0]} scale={[0.16, 0.62, 0.14]} castShadow receiveShadow />
        </group>
      ))}
      {reveal >= 0.7 && <>
        <mesh geometry={BOX} material={shade} position={[0, 1.66, 0]} scale={[0.64, 0.28, 0.32]} castShadow receiveShadow />
        <mesh geometry={BOX} material={body} position={[0, 2.08, 0]} scale={[0.74, 0.68, 0.34]} castShadow receiveShadow />
        {[-0.17, 0.17].map((x, i) => (
          <mesh key={'p' + i} geometry={BOX} material={shade} position={[x, 2.22, 0.16]} scale={[0.28, 0.22, 0.06]} />
        ))}
        {[-0.44, 0.44].map((x, i) => (
          <group key={'a' + i}>
            <mesh geometry={CYL} material={body} position={[x, 2.08, 0.02]} scale={[0.12, 0.62, 0.12]} castShadow />
            <mesh geometry={CYL} material={body} position={[x * 0.72, 1.72, 0.14]} rotation={[0.1, 0, i ? 0.55 : -0.55]} scale={[0.1, 0.44, 0.1]} castShadow />
            <mesh geometry={SPH} material={shade} position={[x * 0.35, 1.6, 0.18]} scale={[0.11, 0.09, 0.09]} />
          </group>
        ))}
        <mesh geometry={CYL} material={shade} position={[0, 2.48, 0]} scale={[0.16, 0.18, 0.15]} />
        <group position={[0, 2.78, 0.02]}>
          <mesh geometry={SPH} material={body} scale={[0.27, 0.31, 0.26]} castShadow receiveShadow />
          <mesh geometry={PLANE} material={face} position={[0, 0, 0.255]} scale={[0.42, 0.48, 1]} />
        </group>
      </>}
    </group>
  );
};

// ---------- 2. FarmBack: rolling green hills, barn, silo, fence, trees ----------
export const FarmBack: React.FC = () => {
  const m = M();
  return (
    <group position={[FARM_X, 0, FARM_Z]}>
      <mesh geometry={PLANE} material={m.grass} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} scale={[72, 64, 1]} receiveShadow />
      <mesh geometry={CIRC} material={m.dirt} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, -2.5]} scale={[6.5, 5.2, 1]} receiveShadow />
      {[[-16, -20, 18, 5.5], [0, -22, 22, 6.8], [18, -19, 17, 5.0], [-26, -6, 14, 4.8], [26, -6, 14, 4.8]].map(([x, z, r, h], i) => (
        <mesh key={'h' + i} geometry={SPH} material={i % 2 ? m.hillFar : m.hillNear} position={[x, -0.4, z]} scale={[r, h, 8]} />
      ))}
      <group position={[0, 0, -8.8]}>
        <mesh geometry={BOX} material={m.barn} position={[0, 2.0, 0]} scale={[8.2, 4.0, 5.2]} castShadow receiveShadow />
        <mesh geometry={CONE} material={m.roof} position={[0, 4.9, 0]} rotation={[0, Math.PI / 4, 0]} scale={[6.2, 1.9, 4.2]} castShadow />
        <mesh geometry={BOX} material={m.trim} position={[0, 1.35, 2.63]} scale={[2.6, 2.7, 0.08]} />
        <mesh geometry={BOX} material={m.barn} position={[-0.62, 1.35, 2.68]} scale={[1.1, 2.45, 0.06]} />
        <mesh geometry={BOX} material={m.barn} position={[0.62, 1.35, 2.68]} scale={[1.1, 2.45, 0.06]} />
        <mesh geometry={BOX} material={m.trim} position={[0, 3.25, 2.63]} scale={[1.1, 0.9, 0.08]} />
        <mesh geometry={BOX} material={m.woodDark} position={[0, 3.25, 2.67]} scale={[0.9, 0.7, 0.06]} />
      </group>
      <group position={[5.7, 0, -9.4]}>
        <mesh geometry={CYL} material={m.barn} position={[0, 2.8, 0]} scale={[1.15, 5.6, 1.15]} castShadow />
        <mesh geometry={SPH} material={m.roof} position={[0, 5.6, 0]} scale={[1.2, 0.9, 1.2]} />
      </group>
      {[-14, -10.5, -7, 7, 10.5, 14].map((x, i) => (
        <group key={'fn' + i} position={[x, 0, -5.8]}>
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.52, 0]} scale={[0.12, 1.04, 0.12]} castShadow />
          <mesh geometry={BOX} material={m.wood} position={[1.7, 0.78, 0]} scale={[3.4, 0.1, 0.07]} castShadow />
          <mesh geometry={BOX} material={m.wood} position={[1.7, 0.42, 0]} scale={[3.4, 0.1, 0.07]} castShadow />
        </group>
      ))}
      {[[-10.5, -3.5, 1.1], [10.5, -3.8, 1.2], [-12.5, 3.2, 0.95], [12.5, 2.5, 1.0]].map(([x, z, s], i) => (
        <group key={'tr' + i} position={[x, 0, z]} scale={s}>
          <mesh geometry={CYL} material={m.woodDark} position={[0, 1.1, 0]} scale={[0.18, 2.2, 0.18]} castShadow />
          <mesh geometry={SPH} material={m.leaf} position={[0, 2.7, 0]} scale={[1.2, 1.1, 1.1]} castShadow />
          <mesh geometry={SPH} material={m.leaf2} position={[0.45, 2.4, 0.3]} scale={[0.8, 0.75, 0.8]} />
        </group>
      ))}
      {[[-5.8, -4.4], [-4.9, -4.4], [6.2, -3.6]].map(([x, z], i) => (
        <mesh key={'hb' + i} geometry={BOX} material={m.hay} position={[x, 0.35, z]} rotation={[0, i * 0.3, 0]} scale={[0.95, 0.7, 0.65]} castShadow />
      ))}
    </group>
  );
};

// ---------- 3. FarmScene ----------
export type FarmSceneProps = {
  phase: 'hook' | 'bury' | 'dig' | 'shock' | 'tent' | 'tickets';
  reveal?: number;
};

export const FarmScene: React.FC<FarmSceneProps> = ({phase, reveal = 1}) => {
  const m = M();
  const showTent = phase === 'tent' || phase === 'tickets';
  const buriedMound = phase === 'hook' || phase === 'bury';
  const showStatue = phase === 'shock' || phase === 'tent' || phase === 'tickets';
  return (<>
    <FarmBack />
    <group position={[FARM_X, 0, FARM_Z]}>
      <group position={[0, 0, -1.8]}>
        <mesh geometry={BOX} material={m.pitBed} position={[0, 0.01, 0]} scale={[3.5, 0.03, 1.55]} receiveShadow />
        <mesh geometry={BOX} material={m.dirt} position={[0, 0.09, -0.88]} scale={[3.9, 0.18, 0.28]} castShadow receiveShadow />
        <mesh geometry={BOX} material={m.dirt} position={[0, 0.09, 0.88]} scale={[3.9, 0.18, 0.28]} castShadow receiveShadow />
        <mesh geometry={BOX} material={m.dirt} position={[-1.85, 0.09, 0]} scale={[0.28, 0.18, 1.65]} castShadow receiveShadow />
        <mesh geometry={BOX} material={m.dirt} position={[1.85, 0.09, 0]} scale={[0.28, 0.18, 1.65]} castShadow receiveShadow />
        {buriedMound && (
          <group>
            <mesh geometry={SPH} material={m.dirt} position={[0, 0.04, 0]} scale={[1.65, 0.34, 0.68]} castShadow receiveShadow />
            <mesh geometry={SPH} material={m.pitBed} position={[-0.6, 0.05, 0.1]} scale={[0.8, 0.26, 0.48]} />
          </group>
        )}
        {phase === 'dig' && (
          <mesh geometry={SPH} material={m.dirt} position={[-0.2, 0.05, 0]} scale={[1.4, 0.24, 0.58]} />
        )}
        {phase === 'shock' && reveal < 0.35 && (
          <mesh geometry={SPH} material={m.dirt} position={[0.05, 0.06, 0]} scale={[1.15, 0.24, 0.56]} />
        )}
        {phase === 'shock' && reveal >= 0.35 && reveal < 0.7 && (
          <mesh geometry={SPH} material={m.dirt} position={[0.72, 0.06, 0]} scale={[0.85, 0.22, 0.52]} />
        )}
        {(phase === 'bury' || phase === 'dig') && (
          <group position={[1.45, 0.1, 0.45]} rotation={[0.15, 0.2, -0.35]}>
            <mesh geometry={CYL} material={m.wood} position={[0, 0.55, 0]} scale={[0.03, 1.1, 0.03]} castShadow />
            <mesh geometry={BOX} material={m.silver} position={[0, 0.05, 0]} scale={[0.2, 0.24, 0.03]} />
          </group>
        )}
        {showStatue && <GiantStatue p={[-1.48, 0.12, 0]} rx={-Math.PI / 2} rz={-Math.PI / 2} mode="stone" reveal={reveal} />}
      </group>
      {showTent && (
        <group>
          {[[-2.9, -4.0], [2.9, -4.0], [-2.9, 0.6], [2.9, 0.6]].map(([x, z], i) => (
            <mesh key={'tp' + i} geometry={CYL} material={m.wood} position={[x, 1.35, z]} scale={[0.06, 2.7, 0.06]} castShadow />
          ))}
          <mesh geometry={CONE} material={m.tent} position={[0, 3.55, -1.7]} rotation={[0, Math.PI / 4, 0]} scale={[4.4, 1.85, 3.6]} castShadow />
          <mesh geometry={BOX} material={m.tent} position={[0, 2.68, 0.65]} scale={[5.9, 0.26, 0.08]} />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 3.32, 0.78]} scale={[3.3, 0.85, 0.09]} castShadow />
          <mesh geometry={PLANE} material={m.tentSign} position={[0, 3.32, 0.835]} scale={[3.15, 0.76, 1]} />
          <group position={[-3.5, 0, 1.2]}>
            <mesh geometry={CYL} material={m.wood} position={[0, 0.48, 0]} scale={[0.32, 0.96, 0.32]} castShadow />
            <mesh geometry={BOX} material={m.woodDark} position={[0, 0.98, 0]} scale={[0.74, 0.08, 0.56]} castShadow />
          </group>
        </group>
      )}
    </group>
  </>);
};

// ---------- 4. BarnumMuseumFront ----------
export const BarnumMuseumFront: React.FC<{showHannumBooth?: boolean}> = ({showHannumBooth = false}) => {
  const m = M();
  return (<>
    <group position={[0, 0, 4.12]}>
      <mesh geometry={BOX} material={m.museumWall} position={[0, 4.5, -1.45]} scale={[8.1, 9.0, 2.9]} castShadow receiveShadow />
      {[-3.85, 3.85].map((x, i) => <mesh key={'mp' + i} geometry={BOX} material={m.museumTrim} position={[x, 4.5, 0.05]} scale={[0.36, 9.0, 0.16]} />)}
      <mesh geometry={BOX} material={m.museumTrim} position={[0, 8.85, 0.14]} scale={[8.2, 0.34, 0.36]} />
      <mesh geometry={BOX} material={m.ink} position={[0, 1.35, 0.03]} scale={[2.2, 2.7, 0.08]} />
      <mesh geometry={BOX} material={m.museumTrim} position={[-1.18, 1.35, 0.06]} scale={[0.16, 2.75, 0.14]} />
      <mesh geometry={BOX} material={m.museumTrim} position={[1.18, 1.35, 0.06]} scale={[0.16, 2.75, 0.14]} />
      <mesh geometry={BOX} material={m.tent} position={[0, 2.85, 0.62]} rotation={[0.35, 0, 0]} scale={[7.6, 0.1, 1.3]} castShadow />
      <mesh geometry={BOX} material={m.ink} position={[0, 4.05, 0.08]} scale={[7.1, 1.25, 0.14]} />
      <mesh geometry={PLANE} material={m.museumSign} position={[0, 4.05, 0.16]} scale={[6.9, 1.12, 1]} />
      <mesh geometry={BOX} material={m.ink} position={[0, 5.45, 0.08]} scale={[6.2, 1.25, 0.14]} />
      <mesh geometry={PLANE} material={m.museumSub} position={[0, 5.45, 0.16]} scale={[6.0, 1.12, 1]} />
      {[-2.2, -1.1, 1.1, 2.2].map((x, i) => (
        <group key={'st' + i} position={[x, 0, 1.35]}>
          <mesh geometry={CYL} material={m.gold} position={[0, 0.45, 0]} scale={[0.045, 0.9, 0.045]} castShadow />
          <mesh geometry={SPH} material={m.gold} position={[0, 0.93, 0]} scale={0.075} />
          <mesh geometry={CYL} material={m.ink} position={[0, 0.03, 0]} scale={[0.14, 0.06, 0.14]} />
        </group>
      ))}
      <mesh geometry={CYL} material={m.velvet} position={[-1.65, 0.78, 1.35]} rotation={[0, 0, Math.PI / 2]} scale={[0.03, 1.1, 0.03]} />
      <mesh geometry={CYL} material={m.velvet} position={[1.65, 0.78, 1.35]} rotation={[0, 0, Math.PI / 2]} scale={[0.03, 1.1, 0.03]} />
    </group>
    {showHannumBooth && (
      <group position={[17.6, 0, 5.4]}>
        <mesh geometry={BOX} material={m.woodDark} position={[0, 0.52, 0]} scale={[1.6, 1.04, 0.65]} castShadow />
        <mesh geometry={CYL} material={m.wood} position={[0, 1.35, -0.22]} scale={[0.05, 1.1, 0.05]} />
        <mesh geometry={PLANE} material={m.hannumSign} position={[0, 1.72, -0.155]} scale={[1.65, 0.82, 1]} />
      </group>
    )}
  </>);
};

// ---------- 5. InteriorScene ----------
export const InteriorScene: React.FC<{mode: 'carve' | 'copy' | 'court'}> = ({mode}) => {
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
        <mesh geometry={CONE} material={m.woodDark} position={[0, 0.08, 0]} scale={[0.42, 0.24, 0.42]} />
      </group>
      {(mode === 'carve' || mode === 'copy') && (
        <group position={[0, 0, -1.5]}>
          <mesh geometry={BOX} material={m.wood} position={[0, 0.38, 0]} scale={[3.4, 0.76, 1.1]} castShadow receiveShadow />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.78, 0]} scale={[3.5, 0.08, 1.2]} castShadow />
          <GiantStatue p={[-1.48, 0.84, 0]} rx={-Math.PI / 2} rz={-Math.PI / 2} mode={mode === 'copy' ? 'plaster' : 'stone'} reveal={1} />
          {mode === 'copy' && <>
            {[[-2.8, -1.2], [2.7, -1.1]].map(([x, z], i) => (
              <group key={'cr' + i} position={[x, 0, z]}>
                <mesh geometry={BOX} material={m.wood} position={[0, 0.45, 0]} scale={[0.9, 0.9, 0.9]} castShadow />
                <mesh geometry={PLANE} material={m.crateSign} position={[0, 0.45, 0.46]} scale={[0.78, 0.4, 1]} />
              </group>
            ))}
            {[[-2.3, 0.4], [2.2, 0.3]].map(([x, z], i) => (
              <mesh key={'bk' + i} geometry={CYL} material={m.bucketWhite} position={[x, 0.22, z]} scale={[0.2, 0.44, 0.2]} castShadow />
            ))}
          </>}
        </group>
      )}
      {mode === 'court' && (
        <group position={[0, 0, -2.1]}>
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.52, 0]} scale={[3.6, 1.04, 1.0]} castShadow receiveShadow />
          <mesh geometry={BOX} material={m.wood} position={[0, 1.07, 0]} scale={[3.76, 0.1, 1.14]} castShadow />
          <mesh geometry={CYL} material={m.woodDark} position={[0.7, 1.15, 0.35]} scale={[0.09, 0.05, 0.09]} />
          <mesh geometry={CYL} material={m.wood} position={[0.72, 1.2, 0.32]} rotation={[0, 0.4, Math.PI / 2]} scale={[0.03, 0.24, 0.03]} />
          <mesh geometry={PLANE} material={m.courtSign} position={[0, 2.85, -2.72]} scale={[3.4, 0.85, 1]} />
        </group>
      )}
    </group>
  );
};
