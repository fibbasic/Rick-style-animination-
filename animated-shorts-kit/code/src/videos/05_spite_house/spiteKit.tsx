// Custom 3D buildings & props for "The Petty Brother Who Built a 10-Foot Spite House".
import React from 'react';
import * as THREE from 'three';
import '@react-three/fiber';
import {LOOK_RAMP as ramp, lookToon} from '../../engine/look/look';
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

function brickWallTex(colA = '#b2391f', colB = '#962e18', mortar = '#dfd2bc') {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = mortar;
  g.fillRect(0, 0, 256, 256);
  const rows = 8, cols = 4, rh = 256 / rows, cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      g.fillStyle = (r + col) % 2 === 0 ? colA : colB;
      g.fillRect(col * cw + off + 3, r * rh + 3, cw - 6, rh - 6);
    }
  }
  const t = tex(c, true);
  t.repeat.set(2, 4);
  return t;
}

function blueprintTex() {
  const c = cv(512, 320), g = c.getContext('2d')!;
  g.fillStyle = '#1b5086';
  g.fillRect(0, 0, 512, 320);
  g.strokeStyle = 'rgba(220,242,255,0.22)';
  g.lineWidth = 2;
  for (let x = 0; x < 512; x += 32) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 320); g.stroke();
  }
  for (let y = 0; y < 320; y += 32) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke();
  }
  g.strokeStyle = '#eef8ff';
  g.lineWidth = 6;
  g.strokeRect(196, 36, 120, 240);
  for (let y = 96; y < 270; y += 60) {
    g.beginPath(); g.moveTo(196, y); g.lineTo(316, y); g.stroke();
  }
  g.fillStyle = '#f2c23a';
  g.font = `900 32px ${FONT}`;
  g.textAlign = 'center';
  g.fillText('10 FT', 256, 26);
  g.fillText('4 FLOORS', 412, 165);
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

function intWallTex(darkMood = false) {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = darkMood ? '#564c5a' : '#f2e4c8';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = darkMood ? '#493f4d' : '#e4cfac';
  for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256);
  g.fillStyle = darkMood ? '#35222c' : '#2f5f57';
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
  const brickTex = brickWallTex();
  return {
    ink: toon({color: INK}),
    grass: toon({color: '#6b9448'}),
    brick: toon({map: brickTex}),
    brickFlat: toon({color: '#b2391f'}),
    brickBlocked: new THREE.MeshBasicMaterial({map: brickWallTex('#8c2b18', '#732111', '#483b36')}),
    mansionWall: toon({color: '#efe3c6'}),
    mansionWallDark: toon({color: '#6e6573'}),
    mansionTrim: toon({color: '#d8b778'}),
    roofSlate: toon({color: '#2e3445'}),
    wood: toon({color: '#8f5f35'}),
    woodDark: toon({color: '#4e311d'}),
    linen: toon({color: '#f6efe0'}),
    steel: toon({color: '#cfd6e0'}),
    brass: toon({color: '#e9b64a'}),
    winSunny: new THREE.MeshBasicMaterial({color: '#ffe894'}),
    winSky: new THREE.MeshBasicMaterial({color: '#8fd0f5'}),
    winDark: new THREE.MeshBasicMaterial({color: '#1b1721'}),
    beamLit: new THREE.MeshBasicMaterial({color: '#ffe37a', transparent: true, opacity: 0.45}),
    beamShadow: new THREE.MeshBasicMaterial({color: '#221c29', transparent: true, opacity: 0.65}),
    coffee: toon({color: '#3a2216'}),
    mug: toon({color: '#fbf7ee'}),
    woodFloor: toon({map: woodFloorTex()}),
    intWall: toon({map: intWallTex(false)}),
    intWallDark: toon({map: intWallTex(true)}),
    windowSky: new THREE.MeshBasicMaterial({color: '#8fb4dc'}),
    blueprintMat: new THREE.MeshBasicMaterial({map: blueprintTex()}),
    lotSign: new THREE.MeshBasicMaterial({map: boardSignTex(['SHARED LOT'], '#27493f', '#f6e7b4')}),
    stripSign: new THREE.MeshBasicMaterial({map: boardSignTex(['10 FT STRIP'], '#f2c23a', '#241726')}),
    mansionSign: new THREE.MeshBasicMaterial({map: boardSignTex(["BROTHER'S", 'MANSION'], '#241726', '#f2c23a', INK, 1024, 340)}),
    spiteSign: new THREE.MeshBasicMaterial({map: boardSignTex(['SPITE HOUSE', '10 FT WIDE!'], '#b2391f', '#fbf3e0', INK, 1024, 340)}),
    testSign: new THREE.MeshBasicMaterial({map: boardSignTex(['SUNLIGHT TEST'], '#241726', '#f2c23a')}),
    planSign: new THREE.MeshBasicMaterial({map: boardSignTex(['4-STORY PLAN'], '#1b5086', '#eef8ff')}),
    morningSign: new THREE.MeshBasicMaterial({map: boardSignTex(['8:00 AM · COFFEE'], '#35222c', '#f2c23a')}),
    blockedBadge: new THREE.MeshBasicMaterial({map: boardSignTex(['* BLOCKED! *'], '#f2c23a', '#b2391f')}),
  };
}
const M = () => (_M ??= buildMats());

/** Hero lot: empty grass lot -> Greedy Cream Mansion -> Skinny 4-Story Brick Spite House blocking Mansion windows */
export const EstateLotSet: React.FC<{
  mansionScale: number; // 0..1
  spiteFloors: number;  // 0..4
  mansionDark: boolean;
}> = ({mansionScale, spiteFloors, mansionDark}) => {
  const m = M();
  const showMansion = mansionScale > 0.02;
  const showSpite = spiteFloors > 0.05;
  const spiteH = Math.max(0.2, spiteFloors * 2.25);

  return (
    <group position={[0, 0, 0]}>
      {/* Base lot turf (-3.9..4.1, z=1.2..4.2) */}
      <mesh geometry={BOX} material={m.grass} position={[0.1, 0.02, 2.7]} scale={[8.0, 0.04, 3.05]} receiveShadow />

      {!showMansion && (
        <group position={[0.3, 0, 4.35]}>
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.65, 0]} scale={[0.1, 1.3, 0.1]} />
          <mesh geometry={BOX} material={m.ink} position={[0, 1.35, 0]} scale={[2.3, 0.64, 0.08]} />
          <mesh geometry={PLANE} material={m.lotSign} position={[0, 1.35, 0.05]} scale={[2.2, 0.56, 1]} />
        </group>
      )}

      {showMansion && !showSpite && (
        <group position={[-1.5, 0, 4.35]}>
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.58, 0]} scale={[0.08, 1.16, 0.08]} />
          <mesh geometry={BOX} material={m.ink} position={[0, 1.2, 0]} scale={[1.65, 0.48, 0.07]} />
          <mesh geometry={PLANE} material={m.stripSign} position={[0, 1.2, 0.04]} scale={[1.55, 0.42, 1]} />
        </group>
      )}

      {/* Greedy Brother's Big Mansion (x = -0.3..3.9, center x = 1.8) */}
      {showMansion && (
        <group position={[1.8, 0, 2.7]} scale={[1, mansionScale, 1]}>
          <mesh
            geometry={BOX}
            material={mansionDark ? m.mansionWallDark : m.mansionWall}
            position={[0, 4.1, 0]}
            scale={[4.2, 8.2, 3.0]}
            castShadow
            receiveShadow
          />
          <mesh geometry={BOX} material={m.roofSlate} position={[0, 8.35, 0]} scale={[4.4, 0.45, 3.2]} />
          <mesh geometry={BOX} material={m.mansionTrim} position={[0, 7.95, 0.06]} scale={[4.3, 0.25, 3.06]} />
          {/* Grand porch entrance */}
          <mesh geometry={BOX} material={m.ink} position={[0.4, 1.3, 1.52]} scale={[1.45, 2.6, 0.08]} />
          <mesh geometry={BOX} material={m.mansionTrim} position={[-0.4, 1.35, 1.58]} scale={[0.2, 2.7, 0.2]} />
          <mesh geometry={BOX} material={m.mansionTrim} position={[1.2, 1.35, 1.58]} scale={[0.2, 2.7, 0.2]} />
          <mesh geometry={BOX} material={m.roofSlate} position={[0.4, 2.78, 1.85]} scale={[2.2, 0.22, 0.85]} />
          {/* Mansion Sign */}
          <mesh geometry={BOX} material={m.ink} position={[0.35, 3.55, 1.55]} scale={[2.55, 0.88, 0.1]} />
          <mesh geometry={PLANE} material={m.mansionSign} position={[0.35, 3.55, 1.61]} scale={[2.45, 0.8, 1]} />

          {/* Front Upper Sunny / Dark Windows (2x2 grid) */}
          {[-1.1, 1.1].map((wx, c) =>
            [4.8, 6.7].map((wy, r) => (
              <group key={`mw${c}_${r}`} position={[wx, wy, 1.52]}>
                <mesh geometry={BOX} material={m.woodDark} scale={[0.92, 1.18, 0.08]} />
                <mesh geometry={PLANE} material={mansionDark ? m.winDark : m.winSunny} position={[0, 0, 0.05]} scale={[0.76, 1.0, 1]} />
              </group>
            ))
          )}

          {/* Left-facing Bay Windows right along x = -2.11 (facing the 10-ft strip!) */}
          {[2.2, 4.7, 6.8].map((wy, r) => (
            <group key={`mlw${r}`} position={[-2.12, wy, 0.2]}>
              <mesh geometry={BOX} material={m.woodDark} scale={[0.08, 1.28, 1.5]} />
              <mesh
                geometry={PLANE}
                material={mansionDark ? m.winDark : m.winSunny}
                position={[-0.05, 0, 0]}
                rotation={[0, -Math.PI / 2, 0]}
                scale={[1.3, 1.08, 1]}
              />
            </group>
          ))}
        </group>
      )}

      {/* Skinny 4-Story Brick Spite House (x = -2.45..-0.55, center x = -1.5, width = 1.9m) */}
      {showSpite && (
        <group position={[-1.5, 0, 2.7]}>
          <mesh geometry={BOX} material={m.brick} position={[0, spiteH / 2, 0]} scale={[1.9, spiteH, 3.0]} castShadow receiveShadow />
          <mesh geometry={BOX} material={m.mansionTrim} position={[0, spiteH + 0.15, 0]} scale={[2.04, 0.3, 3.14]} />
          <mesh geometry={BOX} material={m.roofSlate} position={[0, spiteH + 0.36, 0]} scale={[2.08, 0.18, 3.18]} />
          {/* Tiny front door */}
          <mesh geometry={BOX} material={m.ink} position={[0, 1.1, 1.52]} scale={[0.82, 2.2, 0.08]} />
          <mesh geometry={BOX} material={m.mansionTrim} position={[0, 2.25, 1.54]} scale={[1.0, 0.14, 0.12]} />
          {/* Narrow 1-per-floor windows */}
          {[1, 2, 3].map(
            (fl) =>
              spiteH >= fl * 2.25 + 1.1 && (
                <group key={'sw' + fl} position={[0, fl * 2.25 + 0.45, 1.52]}>
                  <mesh geometry={BOX} material={m.mansionTrim} scale={[0.74, 1.04, 0.08]} />
                  <mesh geometry={PLANE} material={m.winSky} position={[0, 0, 0.05]} scale={[0.58, 0.88, 1]} />
                </group>
              )
          )}
          {/* Bold SPITE HOUSE sign at height 2.95m */}
          {spiteH >= 3.2 && (
            <group position={[0, 2.95, 1.58]}>
              <mesh geometry={BOX} material={m.ink} scale={[1.82, 0.72, 0.1]} />
              <mesh geometry={PLANE} material={m.spiteSign} position={[0, 0, 0.06]} scale={[1.72, 0.64, 1]} />
            </group>
          )}
        </group>
      )}
    </group>
  );
};

/** Workshop/Interior scenes: 'lamp' (brick blocking lamp analogy), 'plan' (blueprint), 'mansionDark' (8am coffee facing solid brick wall) */
export const InteriorScene: React.FC<{
  mode: 'lamp' | 'plan' | 'mansionDark';
  t: number;
  showBlocked?: boolean;
}> = ({mode, t, showBlocked = false}) => {
  const m = M();
  const isDarkRoom = mode === 'mansionDark';
  // Brick slides into the lamp light beam smoothly during 'turn'
  const brickSlide = mode === 'lamp' ? Math.min(1, Math.max(0, (t % 4.5) / 1.8)) : 1;
  const brickZ = 0.55 - brickSlide * 0.55;
  const lightBlocked = brickSlide > 0.55;

  return (
    <group position={[INT_X, 0, INT_Z]}>
      <mesh geometry={PLANE} material={m.woodFloor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} scale={[11.2, 10.6, 1]} receiveShadow />
      <mesh geometry={BOX} material={isDarkRoom ? m.intWallDark : m.intWall} position={[0, 2.3, -5.0]} scale={[11.2, 4.6, 0.25]} receiveShadow />
      <mesh geometry={BOX} material={isDarkRoom ? m.intWallDark : m.intWall} position={[-5.6, 2.3, 0.3]} scale={[0.25, 4.6, 10.8]} receiveShadow />
      <mesh geometry={BOX} material={isDarkRoom ? m.intWallDark : m.intWall} position={[5.6, 2.3, 0.3]} scale={[0.25, 4.6, 10.8]} receiveShadow />
      <mesh geometry={BOX} material={m.woodDark} position={[0, 4.65, 0.3]} scale={[11.4, 0.2, 10.8]} />

      {/* Back Windows: sunny blue sky in workshop, OR solid red brick wall sealing the mansion! */}
      {[-3.4, 3.4].map((x, i) => (
        <group key={'iw' + i} position={[x, 2.4, -4.85]}>
          <mesh geometry={PLANE} material={isDarkRoom ? m.brickBlocked : m.windowSky} scale={[1.5, 2.2, 1]} />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0, 0.02]} scale={[1.65, 0.08, 0.08]} />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0, 0.02]} scale={[0.08, 2.3, 0.08]} />
        </group>
      ))}

      {/* Central ceiling lamp */}
      <group position={[0, 3.6, -0.4]}>
        <mesh geometry={CYL} material={m.ink} position={[0, 0.55, 0]} scale={[0.02, 1.1, 0.02]} />
        <mesh geometry={CONE} material={m.brass} position={[0, 0.08, 0]} scale={[0.42, 0.24, 0.42]} />
      </group>

      {mode === 'lamp' && (
        <group position={[0, 0, -1.5]}>
          <mesh geometry={PLANE} material={m.testSign} position={[0, 2.68, -3.28]} scale={[2.1, 0.54, 1]} />
          <mesh geometry={BOX} material={m.wood} position={[0, 0.31, 0]} scale={[3.3, 0.62, 1.05]} castShadow receiveShadow />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.65, 0]} scale={[3.4, 0.07, 1.15]} castShadow />
          {/* Left: glowing brass desk lamp */}
          <group position={[-0.25, 0.685, 0.05]}>
            <mesh geometry={CYL} material={m.woodDark} position={[0, 0.03, 0]} scale={[0.16, 0.06, 0.16]} />
            <mesh geometry={CYL} material={m.brass} position={[0, 0.2, 0]} scale={[0.03, 0.34, 0.03]} />
            <mesh geometry={CONE} material={m.brass} position={[0.08, 0.36, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[0.16, 0.22, 0.16]} />
            <mesh geometry={BOX} material={lightBlocked ? m.beamShadow : m.beamLit} position={[0.62, 0.28, 0]} scale={[0.92, 0.28, 0.28]} />
          </group>
          {/* Center: Red Brick sliding into light beam */}
          <mesh geometry={BOX} material={m.brickFlat} position={[0.35, 0.85, brickZ]} scale={[0.24, 0.32, 0.42]} castShadow />
          {/* Right: Miniature Window turning dark when blocked */}
          <group position={[0.98, 0.94, 0.05]}>
            <mesh geometry={BOX} material={m.woodDark} scale={[0.1, 0.5, 0.54]} />
            <mesh geometry={PLANE} material={lightBlocked ? m.winDark : m.winSunny} position={[-0.06, 0, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[0.42, 0.4, 1]} />
          </group>
        </group>
      )}

      {mode === 'plan' && (
        <group position={[0, 0, -1.5]}>
          <mesh geometry={PLANE} material={m.planSign} position={[0, 2.68, -3.28]} scale={[2.1, 0.54, 1]} />
          <mesh geometry={BOX} material={m.wood} position={[0, 0.31, 0]} scale={[3.3, 0.62, 1.05]} castShadow receiveShadow />
          <mesh geometry={BOX} material={m.woodDark} position={[0, 0.65, 0]} scale={[3.4, 0.07, 1.15]} castShadow />
          {/* Unrolled blueprint + stacked red bricks */}
          <mesh geometry={PLANE} material={m.blueprintMat} position={[0.05, 0.695, 0.06]} rotation={[-Math.PI / 2, 0, -0.05]} scale={[0.98, 0.64, 1]} />
          {[0, 1, 2].map((i) => (
            <mesh key={'bk' + i} geometry={BOX} material={m.brickFlat} position={[0.68, 0.76 + i * 0.12, -0.04 + (i % 2) * 0.04]} rotation={[0, 0.2 * i, 0]} scale={[0.28, 0.11, 0.16]} castShadow />
          ))}
        </group>
      )}

      {mode === 'mansionDark' && (
        <group position={[0, 0, -1.5]}>
          {/* Center tall Mansion window SEALED BY RED BRICK WALL */}
          <group position={[-0.4, 2.15, -3.32]}>
            <mesh geometry={PLANE} material={m.brickBlocked} scale={[2.2, 2.25, 1]} />
            <mesh geometry={BOX} material={m.woodDark} position={[0, 0, 0.04]} scale={[2.38, 0.1, 0.1]} />
            <mesh geometry={BOX} material={m.woodDark} position={[0, 0, 0.04]} scale={[0.1, 2.4, 0.1]} />
            <mesh geometry={BOX} material={m.mansionTrim} position={[0, 1.24, 0.08]} scale={[2.6, 0.16, 0.16]} />
          </group>
          <mesh geometry={PLANE} material={m.morningSign} position={[1.35, 3.15, -3.28]} scale={[1.95, 0.5, 1]} />
          {/* Breakfast coffee table */}
          <mesh geometry={BOX} material={m.woodDark} position={[0.5, 0.32, 0]} scale={[1.8, 0.64, 0.95]} castShadow receiveShadow />
          <mesh geometry={BOX} material={m.linen} position={[0.5, 0.665, 0]} scale={[1.95, 0.07, 1.06]} castShadow />
          {/* Coffee mug + saucer */}
          <group position={[0.2, 0.72, 0.05]}>
            <mesh geometry={CYL} material={m.mug} position={[0, 0, 0]} scale={[0.14, 0.025, 0.14]} />
            <mesh geometry={CYL} material={m.mug} position={[0, 0.09, 0]} scale={[0.08, 0.16, 0.08]} />
            <mesh geometry={CYL} material={m.coffee} position={[0, 0.172, 0]} scale={[0.072, 0.01, 0.072]} />
          </group>
          {showBlocked && (
            <mesh geometry={PLANE} material={m.blockedBadge} position={[-1.52, 2.02, -0.25]} rotation={[0, 0, -0.06]} scale={[1.1, 0.35, 1]} />
          )}
        </group>
      )}
    </group>
  );
};
