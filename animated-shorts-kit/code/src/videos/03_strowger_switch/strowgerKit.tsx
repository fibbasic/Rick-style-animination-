// Custom props & storefront sets for "The Petty Revenge That Invented Phone Dialing" (Almon Strowger).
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
const CIRCLE = new THREE.CircleGeometry(0.5, 24);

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
  g.fillStyle = '#d4be96'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#c4ab82';
  for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256);
  g.fillStyle = '#6f472b'; g.fillRect(0, 196, 256, 60);
  g.fillStyle = INK; g.fillRect(0, 192, 256, 4);
  const t = tex(c, true); t.repeat.set(4, 1); return t;
}

function switchboardFaceTex() {
  const c = cv(512, 384), g = c.getContext('2d')!;
  g.fillStyle = '#3a2722'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 502, 374);
  g.fillStyle = '#241726';
  g.fillRect(36, 32, 190, 56);
  g.fillRect(286, 32, 190, 56);
  g.fillStyle = '#f2e3c0'; g.font = `900 32px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('STROWGER', 131, 60);
  g.fillStyle = '#f2c23a';
  g.fillText('RIVAL CO.', 381, 60);
  for (let r = 0; r < 4; r++) {
    for (let col = 0; col < 4; col++) {
      const lx = 64 + col * 42, ly = 128 + r * 54;
      g.beginPath(); g.arc(lx, ly, 12, 0, 7); g.fillStyle = '#18101a'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#9a8255'; g.stroke();
      const rx = 314 + col * 42;
      g.beginPath(); g.arc(rx, ly, 12, 0, 7); g.fillStyle = col === 1 && r === 1 ? '#e9483a' : '#2a1d18'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#f2c23a'; g.stroke();
    }
  }
  return tex(c);
}

function rotaryDialFaceTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#f6efd8';
  g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill();
  g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI * 0.35 + i * 0.48;
    const hx = 128 + Math.cos(a) * 84, hy = 128 + Math.sin(a) * 84;
    g.beginPath(); g.arc(hx, hy, 18, 0, 7);
    g.fillStyle = '#241726'; g.fill();
    g.fillStyle = '#f6efd8'; g.font = `900 20px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String((i + 1) % 10), hx, hy + 1);
  }
  g.beginPath(); g.arc(128, 128, 36, 0, 7); g.fillStyle = '#d93829'; g.fill();
  g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  return tex(c);
}

let _M: ReturnType<typeof buildMats> | null = null;
function buildMats() {
  void ramp;
  return {
    ink: toon({color: INK}),
    parlorWall: toon({color: '#2c3a4e'}),
    parlorTrim: toon({color: '#e8d8b8'}),
    awnTeal: toon({map: stripeTex('#1b6b5f', '#f4ead6')}),
    wood: toon({color: '#8f5f35'}),
    woodDark: toon({color: '#4e311d'}),
    brass: toon({color: '#e9b64a'}),
    copper: toon({color: '#c85a32'}),
    cardboard: toon({color: '#f2e3c0'}),
    cardboardStripe: toon({color: '#d93829'}),
    bakelite: toon({color: '#1f1b24'}),
    redCord: toon({color: '#d93829'}),
    spark: new THREE.MeshBasicMaterial({color: '#ffe26a'}),
    woodFloor: toon({map: woodFloorTex()}),
    intWall: toon({map: intWallTex()}),
    windowSky: new THREE.MeshBasicMaterial({color: '#8fb4dc'}),
    switchFace: new THREE.MeshBasicMaterial({map: switchboardFaceTex()}),
    dialFace: new THREE.MeshBasicMaterial({map: rotaryDialFaceTex()}),
    strowgerSign: new THREE.MeshBasicMaterial({map: boardSignTex(['STROWGER PARLOR'], '#1b6b5f', '#f6e7b4')}),
    strowgerSub: new THREE.MeshBasicMaterial({map: boardSignTex(['QUIET & DIGNIFIED'], '#241726', '#f2c23a')}),
    rivalSign: new THREE.MeshBasicMaterial({map: boardSignTex(['RIVAL PARLOR'], '#b2391f', '#fbf3e0')}),
    closedSign: new THREE.MeshBasicMaterial({map: boardSignTex(['OUT OF BUSINESS'], '#241726', '#e9483a')}),
    exchSign: new THREE.MeshBasicMaterial({map: boardSignTex(['CITY SWITCHBOARD'], '#241726', '#f2c23a')}),
  };
}
const M = () => (_M ??= buildMats());

export const CollarBoxSwitch: React.FC<{p: [number, number, number]; wiperAngle?: number; spark?: boolean}> = ({
  p,
  wiperAngle = 0,
  spark = false,
}) => {
  const m = M();
  return (
    <group position={p} scale={0.78}>
      <mesh geometry={CYL} material={m.cardboard} position={[0, 0.16, 0]} scale={[0.42, 0.32, 0.42]} castShadow receiveShadow />
      <mesh geometry={CYL} material={m.cardboardStripe} position={[0, 0.29, 0]} scale={[0.435, 0.06, 0.435]} />
      <mesh geometry={CYL} material={m.ink} position={[0, 0.015, 0]} scale={[0.44, 0.03, 0.44]} />
      {Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, a, 0]}>
            <mesh geometry={CYL} material={m.brass} position={[0.31, 0.36, 0]} scale={[0.014, 0.12, 0.014]} castShadow />
            <mesh geometry={SPH} material={m.brass} position={[0.31, 0.43, 0]} scale={0.022} />
            <mesh geometry={CYL} material={m.brass} position={[0.21, 0.35, 0]} scale={[0.012, 0.09, 0.012]} />
            <mesh geometry={CYL} material={m.copper} position={[0.44, 0.24, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.008, 0.12, 0.008]} />
          </group>
        );
      })}
      <mesh geometry={CYL} material={m.bakelite} position={[0, 0.36, 0]} scale={[0.07, 0.12, 0.07]} castShadow />
      <group position={[0, 0.4, 0]} rotation={[0, wiperAngle, 0]}>
        <mesh geometry={BOX} material={m.brass} position={[0.16, 0, 0]} scale={[0.34, 0.025, 0.04]} castShadow />
        <mesh geometry={SPH} material={m.redCord} position={[0.31, 0.02, 0]} scale={0.03} />
        {spark && <mesh geometry={SPH} material={m.spark} position={[0.31, 0.05, 0]} scale={0.055} />}
      </group>
    </group>
  );
};

export const PhoneProp: React.FC<{p: [number, number, number]; rotary?: boolean; spin?: number; scale?: number}> = ({
  p,
  rotary = false,
  spin = 0,
  scale = 1,
}) => {
  const m = M();
  return (
    <group position={p} scale={scale}>
      {!rotary ? (
        <>
          <mesh geometry={CYL} material={m.bakelite} position={[0, 0.04, 0]} scale={[0.14, 0.08, 0.14]} castShadow />
          <mesh geometry={CYL} material={m.brass} position={[0, 0.24, 0]} scale={[0.04, 0.34, 0.04]} castShadow />
          <mesh geometry={CONE} material={m.brass} position={[0, 0.38, 0.08]} rotation={[Math.PI / 2, 0, 0]} scale={[0.07, 0.1, 0.07]} />
          <mesh geometry={CYL} material={m.bakelite} position={[-0.14, 0.3, 0]} rotation={[0, 0, 0.2]} scale={[0.035, 0.22, 0.035]} />
        </>
      ) : (
        <>
          <mesh geometry={BOX} material={m.bakelite} position={[0, 0.09, 0]} scale={[0.36, 0.16, 0.32]} castShadow />
          <mesh geometry={BOX} material={m.bakelite} position={[0, 0.2, -0.05]} scale={[0.28, 0.1, 0.18]} />
          <mesh geometry={CYL} material={m.bakelite} position={[0, 0.3, -0.04]} rotation={[0, 0, Math.PI / 2]} scale={[0.045, 0.36, 0.045]} castShadow />
          <mesh geometry={CYL} material={m.bakelite} position={[-0.19, 0.28, -0.04]} scale={[0.065, 0.08, 0.065]} />
          <mesh geometry={CYL} material={m.bakelite} position={[0.19, 0.28, -0.04]} scale={[0.065, 0.08, 0.065]} />
          <group position={[0, 0.17, 0.12]} rotation={[-0.75, 0, 0]}>
            <mesh geometry={CYL} material={m.brass} rotation={[Math.PI / 2, 0, 0]} scale={[0.125, 0.02, 0.125]} />
            <mesh geometry={CIRCLE} material={m.dialFace} position={[0, 0, 0.015]} rotation={[0, 0, spin]} scale={[0.23, 0.23, 1]} />
          </group>
        </>
      )}
    </group>
  );
};

export const ParlorsStreetSet: React.FC<{rivalClosed?: boolean}> = ({rivalClosed = false}) => {
  const m = M();
  return (<>
    <group position={[0, 0, 4.12]}>
      <mesh geometry={BOX} material={m.parlorWall} position={[0, 4.5, -1.45]} scale={[8.1, 9.0, 2.9]} castShadow receiveShadow />
      {[-3.85, 3.85].map((x, i) => <mesh key={'sp' + i} geometry={BOX} material={m.parlorTrim} position={[x, 4.5, 0.05]} scale={[0.36, 9.0, 0.16]} />)}
      <mesh geometry={BOX} material={m.parlorTrim} position={[0, 8.85, 0.14]} scale={[8.2, 0.34, 0.36]} />
      <mesh geometry={BOX} material={m.ink} position={[0, 1.35, 0.03]} scale={[2.2, 2.7, 0.08]} />
      <mesh geometry={BOX} material={m.parlorTrim} position={[-1.18, 1.35, 0.06]} scale={[0.16, 2.75, 0.14]} />
      <mesh geometry={BOX} material={m.parlorTrim} position={[1.18, 1.35, 0.06]} scale={[0.16, 2.75, 0.14]} />
      <mesh geometry={BOX} material={m.awnTeal} position={[0, 2.85, 0.62]} rotation={[0.35, 0, 0]} scale={[7.6, 0.1, 1.3]} castShadow />
      <mesh geometry={BOX} material={m.ink} position={[0, 4.05, 0.08]} scale={[7.1, 1.25, 0.14]} />
      <mesh geometry={PLANE} material={m.strowgerSign} position={[0, 4.05, 0.16]} scale={[6.9, 1.12, 1]} />
      <mesh geometry={BOX} material={m.ink} position={[0, 5.45, 0.08]} scale={[6.2, 1.25, 0.14]} />
      <mesh geometry={PLANE} material={m.strowgerSub} position={[0, 5.45, 0.16]} scale={[6.0, 1.12, 1]} />
    </group>

    <group position={[-1.0, 0, 5.7]}>
      <mesh geometry={BOX} material={m.woodDark} position={[0, 0.42, 0]} scale={[0.78, 0.84, 0.52]} castShadow receiveShadow />
      <mesh geometry={BOX} material={m.wood} position={[0, 0.86, 0]} scale={[0.88, 0.06, 0.6]} castShadow />
      <PhoneProp p={[0, 0.89, 0]} rotary={rivalClosed} spin={0.4} />
    </group>

    <group position={[6.85, 0, 4.12]}>
      <mesh geometry={BOX} material={m.ink} position={[0, 3.62, 0.1]} scale={[4.45, 0.92, 0.12]} />
      <mesh geometry={PLANE} material={m.rivalSign} position={[0, 3.62, 0.17]} scale={[4.3, 0.78, 1]} />
      {rivalClosed && (
        <mesh geometry={PLANE} material={m.closedSign} position={[0, 1.45, 0.16]} rotation={[0, 0, -0.06]} scale={[1.85, 0.65, 1]} />
      )}
    </group>
  </>);
};

export const InteriorScene: React.FC<{
  mode: 'workshop' | 'switchboard';
  wiperAngle?: number;
  spark?: boolean;
  showRotary?: boolean;
  dialSpin?: number;
  plugSteal?: number;
}> = ({mode, wiperAngle = 0, spark = false, showRotary = false, dialSpin = 0, plugSteal = 0}) => {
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

      {mode === 'workshop' && (
        <group position={[0, 0, -1.5]}>
          <mesh geometry={BOX} material={m.wood} position={[0, 0.31, 0]} scale={[3.4, 0.62, 1.1]} castShadow receiveShadow />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.65, 0]} scale={[3.5, 0.07, 1.2]} castShadow />
          <CollarBoxSwitch p={[showRotary ? -0.68 : 0.38, 0.685, 0.05]} wiperAngle={wiperAngle} spark={spark} />
          {showRotary && <PhoneProp p={[0.72, 0.685, 0.1]} rotary spin={dialSpin} scale={1.45} />}
        </group>
      )}

      {mode === 'switchboard' && (
        <group position={[0, 0, -1.5]}>
          <mesh geometry={PLANE} material={m.exchSign} position={[0, 2.85, -3.28]} scale={[3.2, 0.8, 1]} />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.42, 0]} scale={[3.3, 0.84, 1.05]} castShadow receiveShadow />
          <mesh geometry={BOX} material={m.wood} position={[0, 0.86, 0.1]} scale={[3.4, 0.08, 1.15]} castShadow />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 1.55, -0.22]} scale={[2.6, 1.4, 0.4]} castShadow />
          <mesh geometry={PLANE} material={m.switchFace} position={[0, 1.56, -0.01]} scale={[2.35, 1.25, 1]} />
          <mesh
            geometry={CYL}
            material={m.redCord}
            position={[THREE.MathUtils.lerp(-0.55, 0.55, plugSteal), 1.18, 0.12]}
            rotation={[0.25, 0, THREE.MathUtils.lerp(0.6, -0.55, plugSteal)]}
            scale={[0.025, 0.65, 0.025]}
          />
          <mesh
            geometry={SPH}
            material={m.brass}
            position={[THREE.MathUtils.lerp(-0.35, 0.65, plugSteal), 1.44, 0.04]}
            scale={0.045}
          />
        </group>
      )}
    </group>
  );
};
