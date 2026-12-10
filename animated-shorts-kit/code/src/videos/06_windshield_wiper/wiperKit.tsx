// Custom 3D props & interiors for "The Woman Who Invented Windshield Wipers" (Mary Anderson).
import React from 'react';
import * as THREE from 'three';
import '@react-three/fiber';
import {LOOK_RAMP as ramp, lookToon} from '../../engine/look/look';
import {Paper, Calendar} from '../../engine/kits/streetcar/streetcar';
import {INT_X, INT_Z} from './solids';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
const toon = lookToon;

const cv = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
const tex = (c: HTMLCanvasElement, rep = false) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 20);
const CONE = new THREE.ConeGeometry(1, 1, 16);
const PLANE = new THREE.PlaneGeometry(1, 1);

function boardSignTex(lines: string[], bg: string, fg: string, border = INK, w = 1024, h = 256) {
  const c = cv(w, h), g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.lineWidth = 14;
  g.strokeStyle = border;
  g.strokeRect(7, 7, w - 14, h - 14);
  g.lineWidth = 5;
  g.strokeStyle = fg;
  g.strokeRect(20, 20, w - 40, h - 40);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  lines.forEach((t, i) => {
    let fs = (h * 0.62) / lines.length;
    g.font = `900 ${fs}px ${FONT}`;
    while (g.measureText(t).width > w * 0.84) {
      fs *= 0.92;
      g.font = `900 ${fs}px ${FONT}`;
    }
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
  g.fillStyle = '#9b6b3e';
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    g.fillStyle = y % 64 === 0 ? '#8c5f35' : '#a67445';
    g.fillRect(0, y, 256, 30);
    g.fillStyle = 'rgba(36,23,38,0.28)';
    g.fillRect(0, y + 30, 256, 2);
  }
  const t = tex(c, true);
  t.repeat.set(5, 5);
  return t;
}

function intWallTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#f2e4c8';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#e4cfac';
  for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256);
  g.fillStyle = '#2f5f57';
  g.fillRect(0, 196, 256, 60);
  g.fillStyle = INK;
  g.fillRect(0, 192, 256, 4);
  const t = tex(c, true);
  t.repeat.set(4, 1);
  return t;
}

let _M: ReturnType<typeof buildMats> | null = null;
function buildMats() {
  void ramp;
  return {
    ink: toon({color: INK}),
    hallWall: toon({color: '#2e6862'}),
    hallTrim: toon({color: '#f4ead6'}),
    awnTeal: toon({map: stripeTex('#27493f', '#f4ead6')}),
    wood: toon({color: '#8f5f35'}),
    woodDark: toon({color: '#4e311d'}),
    brass: toon({color: '#e9b64a'}),
    rubber: toon({color: '#1e1a22'}),
    steel: toon({color: '#cfd6e0'}),
    fogGlass: new THREE.MeshBasicMaterial({color: '#d8e9f5', transparent: true, opacity: 0.78}),
    clearGlass: new THREE.MeshBasicMaterial({color: '#89c7f0'}),
    woodFloor: toon({map: woodFloorTex()}),
    intWall: toon({map: intWallTex()}),
    windowSky: new THREE.MeshBasicMaterial({color: '#8fb4dc'}),
    hallSign: new THREE.MeshBasicMaterial({map: boardSignTex(['BROADWAY ARCADE'], '#241726', '#f2c23a')}),
    hallSub: new THREE.MeshBasicMaterial({map: boardSignTex(['INVENTIONS & MOTORS'], '#b2391f', '#fbf3e0')}),
    sketchSign: new THREE.MeshBasicMaterial({map: boardSignTex(['WIPER SKETCH'], '#241726', '#f2c23a')}),
    rejectSign: new THREE.MeshBasicMaterial({map: boardSignTex(['INVESTOR OFFICE'], '#8b2f24', '#f6e7b4')}),
    demoSign: new THREE.MeshBasicMaterial({map: boardSignTex(['CLEAR GLASS DEMO'], '#241726', '#f2c23a')}),
    patentSign: new THREE.MeshBasicMaterial({map: boardSignTex(['U.S. PATENT 743,801'], '#1b6b5f', '#fbf3e0')}),
    rejectedBadge: new THREE.MeshBasicMaterial({map: boardSignTex(['* REJECTED! *'], '#f2c23a', '#b2391f')}),
  };
}
const M = () => (_M ??= buildMats());

/** Classic 1903 Broadway storefront filling the Town hero slot (-4.1..4.1, z=4.12) */
export const BroadwayHallSet: React.FC = () => {
  const m = M();
  return (
    <group position={[0, 0, 4.12]}>
      <mesh geometry={BOX} material={m.hallWall} position={[0, 4.5, -1.45]} scale={[8.1, 9.0, 2.9]} castShadow receiveShadow />
      {[-3.85, 3.85].map((x, i) => (
        <mesh key={'hp' + i} geometry={BOX} material={m.hallTrim} position={[x, 4.5, 0.05]} scale={[0.36, 9.0, 0.16]} />
      ))}
      <mesh geometry={BOX} material={m.hallTrim} position={[0, 8.85, 0.14]} scale={[8.2, 0.34, 0.36]} />
      <mesh geometry={BOX} material={m.ink} position={[0, 1.35, 0.03]} scale={[2.2, 2.7, 0.08]} />
      <mesh geometry={BOX} material={m.hallTrim} position={[-1.18, 1.35, 0.06]} scale={[0.16, 2.75, 0.14]} />
      <mesh geometry={BOX} material={m.hallTrim} position={[1.18, 1.35, 0.06]} scale={[0.16, 2.75, 0.14]} />
      <mesh geometry={BOX} material={m.awnTeal} position={[0, 2.85, 0.62]} rotation={[0.35, 0, 0]} scale={[7.6, 0.1, 1.3]} castShadow />
      <mesh geometry={BOX} material={m.ink} position={[0, 4.05, 0.08]} scale={[7.1, 1.25, 0.14]} />
      <mesh geometry={PLANE} material={m.hallSign} position={[0, 4.05, 0.16]} scale={[6.9, 1.12, 1]} />
      <mesh geometry={BOX} material={m.ink} position={[0, 5.45, 0.08]} scale={[6.2, 1.25, 0.14]} />
      <mesh geometry={PLANE} material={m.hallSub} position={[0, 5.45, 0.16]} scale={[6.0, 1.12, 1]} />
    </group>
  );
};

/** Interior desk set for Sketch, Rejection Letter, Mirror Analogy Demo, and Patent + Tear-off Calendar */
export const WiperInteriorScene: React.FC<{
  mode: 'sketch' | 'worse' | 'turn' | 'patent';
  t: number;
  lf: number;
}> = ({mode, t, lf}) => {
  const m = M();
  const sweep = 0.5 + 0.5 * Math.sin(t * 4.2);
  const armAng = -0.8 + sweep * 1.6;
  const calFlip = mode === 'patent' ? Math.min(1, Math.max(0, (lf - 18) / 36)) : 0;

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
        <mesh geometry={CONE} material={m.brass} position={[0, 0.08, 0]} scale={[0.42, 0.24, 0.42]} />
      </group>

      <group position={[0, 0, -1.5]}>
        <mesh
          geometry={PLANE}
          material={
            mode === 'sketch'
              ? m.sketchSign
              : mode === 'worse'
                ? m.rejectSign
                : mode === 'turn'
                  ? m.demoSign
                  : m.patentSign
          }
          position={[0, 2.68, -3.28]}
          scale={[2.2, 0.54, 1]}
        />
        <mesh geometry={BOX} material={m.wood} position={[0, 0.31, 0]} scale={[3.3, 0.62, 1.05]} castShadow receiveShadow />
        <mesh geometry={BOX} material={m.woodDark} position={[0, 0.65, 0]} scale={[3.4, 0.07, 1.15]} castShadow />

        {mode === 'sketch' && (
          <group position={[0.42, 0.94, 0.05]}>
            <mesh geometry={BOX} material={m.woodDark} position={[0, -0.22, -0.1]} rotation={[-0.25, 0, 0]} scale={[0.78, 0.14, 0.24]} />
            <Paper q={{kind: 'sketch', p: [0, 0.06, 0.02], ry: -0.06, rx: -0.35, s: 0.66, k: 1, sweep}} />
          </group>
        )}

        {mode === 'worse' && (
          <group position={[0.05, 0.98, 0.08]}>
            <Paper q={{kind: 'letter', p: [0, 0.08, 0], ry: 0, rx: -0.25, s: 0.72, k: 1}} />
            <mesh geometry={PLANE} material={m.rejectedBadge} position={[-0.05, 1.12, -3.34]} scale={[1.45, 0.36, 1]} />
          </group>
        )}

        {mode === 'turn' && (
          <group position={[0.42, 0.98, 0.05]}>
            <mesh geometry={BOX} material={m.woodDark} position={[0, -0.27, 0]} scale={[0.98, 0.06, 0.24]} />
            <mesh geometry={BOX} material={m.woodDark} position={[0, 0.06, -0.04]} scale={[0.96, 0.62, 0.05]} />
            <mesh geometry={PLANE} material={m.clearGlass} position={[0, 0.06, 0.0]} scale={[0.84, 0.5, 1]} />
            <mesh geometry={PLANE} material={m.fogGlass} position={[-0.22, 0.06, 0.015]} scale={[0.38, 0.48, 1]} />
            {/* Sweeping rubber blade cleaning foggy glass */}
            <group position={[0, -0.16, 0.035]} rotation={[0, 0, armAng]}>
              <mesh geometry={BOX} material={m.steel} position={[0, 0.2, 0]} scale={[0.028, 0.4, 0.02]} />
              <mesh geometry={BOX} material={m.rubber} position={[0, 0.22, 0.015]} scale={[0.05, 0.36, 0.03]} />
            </group>
          </group>
        )}

        {mode === 'patent' && (
          <>
            <group position={[0.38, 0.96, 0.06]}>
              <Paper q={{kind: 'patent', p: [0, 0.08, 0], ry: -0.06, rx: -0.28, s: 0.7, k: 1}} />
            </group>
            <Calendar p={[-0.55, 2.02, -3.25]} ry={0} year={1920} prev={1903} flip={calFlip} s={0.82} />
          </>
        )}
      </group>
    </group>
  );
};
