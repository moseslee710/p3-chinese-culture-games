// Lifelike Traditional 3D Dragon Boat & Picture-Book Panda Asset Factory
// Uses procedural lofted hull curves, S-curved tube sculpture, Lathe drums/baskets, and rich CanvasTextures!

import * as THREE from '../../vendor/three/three.module.js';

function mat(color, roughness = 0.52, metalness = 0.08, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    flatShading: false,
    ...extra
  });
}

// === PROCEDURAL ARTISAN TEXTURES (Zero external image requests, instant offline rendering) ===

export function createHullScaleTexture(paintHex = 0x2f7d6d) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const baseColor = '#' + new THREE.Color(paintHex).getHexString();
  const darkColor = '#' + new THREE.Color(paintHex).multiplyScalar(0.68).getHexString();
  const lightColor = '#' + new THREE.Color(paintHex).lerp(new THREE.Color(0xffffff), 0.22).getHexString();

  // Rich lacquered gradient base
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, lightColor);
  grad.addColorStop(0.5, baseColor);
  grad.addColorStop(1, darkColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Overlapping hand-painted golden Dragon Scales (描金龍鱗紋)
  const rows = 5;
  const cols = 12;
  const rW = 512 / cols;
  const rH = 190 / rows;
  ctx.lineWidth = 2.4;

  for (let row = 0; row < rows; row++) {
    const cy = 42 + row * rH;
    const offset = (row % 2) * (rW * 0.5);
    for (let col = -1; col <= cols; col++) {
      const cx = col * rW + offset;
      ctx.beginPath();
      ctx.arc(cx, cy, rW * 0.52, 0.08 * Math.PI, 0.92 * Math.PI);
      ctx.strokeStyle = 'rgba(255, 222, 130, 0.72)';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy - 2, rW * 0.36, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.strokeStyle = 'rgba(255, 245, 200, 0.28)';
      ctx.stroke();
    }
  }

  // Top & bottom traditional auspicious lacquer trim bands
  ctx.fillStyle = '#b83227';
  ctx.fillRect(0, 0, 512, 24);
  ctx.fillStyle = '#f4b942';
  ctx.fillRect(0, 22, 512, 6);
  ctx.fillRect(0, 242, 512, 14);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(2.2, 1);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

let cachedWoodTex = null;
function getTeakWoodTexture() {
  if (cachedWoodTex) return cachedWoodTex;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#9e683f';
  ctx.fillRect(0, 0, 256, 256);

  // Plank seams & warm wood grain fibers
  for (let i = 0; i < 8; i++) {
    const y = i * 32;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 220, 175, 0.08)' : 'rgba(60, 30, 10, 0.08)';
    ctx.fillRect(0, y, 256, 30);
    ctx.fillStyle = 'rgba(58, 32, 14, 0.42)';
    ctx.fillRect(0, y, 256, 2);
  }
  ctx.strokeStyle = 'rgba(72, 38, 16, 0.18)';
  ctx.lineWidth = 1.2;
  for (let g = 0; g < 45; g++) {
    const gy = Math.random() * 256;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.bezierCurveTo(85, gy + (Math.random() - 0.5) * 8, 170, gy + (Math.random() - 0.5) * 8, 256, gy);
    ctx.stroke();
  }

  cachedWoodTex = new THREE.CanvasTexture(canvas);
  cachedWoodTex.wrapS = THREE.RepeatWrapping;
  cachedWoodTex.wrapT = THREE.RepeatWrapping;
  cachedWoodTex.repeat.set(2, 3);
  if ('colorSpace' in cachedWoodTex) cachedWoodTex.colorSpace = THREE.SRGBColorSpace;
  return cachedWoodTex;
}

let cachedBasketTex = null;
function getBambooWeaveTexture() {
  if (cachedBasketTex) return cachedBasketTex;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c89656';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) {
    for (let x = 0; x < 128; x += 16) {
      const alt = ((x + y) / 16) % 2 === 0;
      ctx.fillStyle = alt ? '#d9ab6c' : '#ab793c';
      ctx.fillRect(x + 1, y + 1, 14, 14);
      ctx.strokeStyle = 'rgba(70, 42, 14, 0.35)';
      ctx.strokeRect(x + 1, y + 1, 14, 14);
    }
  }
  cachedBasketTex = new THREE.CanvasTexture(canvas);
  cachedBasketTex.wrapS = THREE.RepeatWrapping;
  cachedBasketTex.wrapT = THREE.RepeatWrapping;
  cachedBasketTex.repeat.set(3, 2);
  if ('colorSpace' in cachedBasketTex) cachedBasketTex.colorSpace = THREE.SRGBColorSpace;
  return cachedBasketTex;
}

let cachedLeafTex = null;
function getBambooLeafTexture() {
  if (cachedLeafTex) return cachedLeafTex;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 128, 128);
  g.addColorStop(0, '#2d7a53');
  g.addColorStop(0.5, '#3d9968');
  g.addColorStop(1, '#235e3f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(210, 245, 190, 0.25)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 128; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 18, 128);
    ctx.stroke();
  }
  cachedLeafTex = new THREE.CanvasTexture(canvas);
  if ('colorSpace' in cachedLeafTex) cachedLeafTex.colorSpace = THREE.SRGBColorSpace;
  return cachedLeafTex;
}

// === HULL PROFILE FUNCTIONS (Authentic Swept Traditional Chinese Dragon Boat!) ===
function hullHalfBeam(u) {
  // Narrow sleek racing hull tapering to carved bow (-1) and stern (+1) stems
  return 0.96 * Math.pow(Math.max(0.003, 1 - u * u * 0.985), 0.56);
}
function hullSheerY(u) {
  // Classic upturned sheer line at prow & stern
  return 0.66 + 0.58 * Math.pow(Math.abs(u), 2.35);
}
function hullKeelY(u) {
  // Rocker rises smoothly at both stems
  return 0.03 + 0.44 * Math.pow(Math.abs(u), 2.65);
}

/**
 * Lofts a smooth curved multi-station U/V-bilge Dragon Boat hull surface.
 */
function buildLoftedHullGeometry({ lengthHalf = 4.85, radialScale = 1.0, yOffset = 0 } = {}) {
  const stations = 32;
  const ribs = 14;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= stations; i++) {
    const u = -1 + (2 * i) / stations; // -1 (bow) .. +1 (stern)
    const z = u * lengthHalf;
    const beam = hullHalfBeam(u) * radialScale;
    const sheer = hullSheerY(u) + yOffset;
    const keel = hullKeelY(u) + yOffset;

    for (let j = 0; j <= ribs; j++) {
      const s = -1 + (2 * j) / ribs; // -1 (port) .. 0 (keel) .. +1 (starboard)
      const absS = Math.abs(s);
      // Realistic rounded bilge cross-section: gentle V at keel, rounded turn of bilge, flared topsides
      const x = Math.sign(s) * Math.pow(absS, 0.86) * beam;
      const yProfile = Math.pow(absS, 1.72);
      const y = keel + (sheer - keel) * yProfile;

      positions.push(x, y, z);
      uvs.push(((u + 1) * 0.5), 1 - absS);
    }
  }

  const stride = ribs + 1;
  for (let i = 0; i < stations; i++) {
    for (let j = 0; j < ribs; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a single realistic 3D Bamboo-Wrapped Pyramid Zongzi with red cotton twine knot!
 */
export function createDetailedZongziMesh(scale = 1) {
  const g = new THREE.Group();
  const leafMat = new THREE.MeshStandardMaterial({
    map: getBambooLeafTexture(),
    roughness: 0.58,
    metalness: 0.04
  });
  const stringMat = mat(0xd93829, 0.5, 0.05);
  const goldCordMat = mat(0xf4b942, 0.4, 0.2);

  // Plump rounded tetrahedral bamboo-wrapped dumpling
  const bodyGeo = new THREE.TetrahedronGeometry(0.28, 1);
  bodyGeo.scale(1.05, 0.92, 1.15);
  const body = new THREE.Mesh(bodyGeo, leafMat);
  body.castShadow = true;
  g.add(body);

  // Overlapping folded bamboo-leaf ridge wrap
  const wrapBand = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.028, 6, 14), stringMat);
  wrapBand.rotation.x = Math.PI / 2.3;
  g.add(wrapBand);

  const crossBand = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.024, 6, 14), goldCordMat);
  crossBand.rotation.y = Math.PI / 2.4;
  g.add(crossBand);

  // Top twine knot loop
  const knot = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.016, 6, 10), stringMat);
  knot.position.set(0, 0.23, 0);
  g.add(knot);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Creates an adorable 3D Giant Panda character (either Bow Drummer or Seated Paddler).
 */
export function create3DPanda({ isDrummer = false, side = 1, headbandColor = 0xd9483b, scale = 1 } = {}) {
  const group = new THREE.Group();
  const whiteMat = mat(0xfffdf8, 0.68);
  const darkMat = mat(0x262322, 0.74);
  const blushMat = mat(0xf4979c, 0.65);
  const bandMat = mat(headbandColor, 0.48);
  const goldMat = mat(0xf4b942, 0.32, 0.35);
  const woodMat = mat(0x9c6644, 0.7);

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 14), whiteMat);
  body.scale.set(1, 1.05, 0.92);
  body.position.y = 0.35;
  body.castShadow = true;
  group.add(body);

  const vest = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.43, 0.24, 16), darkMat);
  vest.position.y = 0.52;
  group.add(vest);

  const head = new THREE.Group();
  head.position.set(0, 0.98, 0.02);
  group.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 16), whiteMat);
  skull.scale.set(1.06, 0.95, 0.98);
  skull.castShadow = true;
  head.add(skull);

  [-0.28, 0.28].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), darkMat);
    ear.position.set(ex, 0.29, -0.02);
    head.add(ear);
  });

  [-0.14, 0.14].forEach((ex) => {
    const patch = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), darkMat);
    patch.scale.set(0.9, 1.15, 0.45);
    patch.position.set(ex, 0.03, 0.33);
    patch.rotation.z = ex < 0 ? 0.22 : -0.22;
    head.add(patch);

    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), whiteMat);
    eye.position.set(ex * 0.95, 0.06, 0.38);
    head.add(eye);
  });

  [-0.24, 0.24].forEach((cx) => {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), blushMat);
    cheek.scale.set(1.1, 0.7, 0.4);
    cheek.position.set(cx, -0.09, 0.31);
    head.add(cheek);
  });

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), darkMat);
  nose.scale.set(1.2, 0.8, 0.7);
  nose.position.set(0, -0.05, 0.37);
  head.add(nose);

  const headband = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.045, 10, 24), bandMat);
  headband.rotation.x = Math.PI / 2 - 0.18;
  headband.position.y = 0.16;
  head.add(headband);

  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.07), goldMat);
  gem.position.set(0, 0.2, 0.36);
  head.add(gem);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.38, 0.54, 0.08);
  const leftLimb = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.26, 8, 10), darkMat);
  leftLimb.position.set(0, -0.14, 0.08);
  leftLimb.rotation.x = -0.6;
  leftArm.add(leftLimb);
  group.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.38, 0.54, 0.08);
  const rightLimb = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.26, 8, 10), darkMat);
  rightLimb.position.set(0, -0.14, 0.08);
  rightLimb.rotation.x = -0.6;
  rightArm.add(rightLimb);
  group.add(rightArm);

  let paddle = null;

  if (isDrummer) {
    [leftArm, rightArm].forEach((arm) => {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.45, 8), woodMat);
      stick.rotation.x = Math.PI / 2.2;
      stick.position.set(0, -0.16, 0.32);
      arm.add(stick);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), bandMat);
      tip.position.set(0, -0.14, 0.55);
      arm.add(tip);
    });
  } else {
    paddle = new THREE.Group();
    paddle.position.set(side * 0.42, 0.46, 0.12);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.52, 10), woodMat);
    shaft.position.set(side * 0.25, -0.35, 0);
    shaft.rotation.z = side * 0.48;
    paddle.add(shaft);

    // Tapered traditional wooden racing paddle blade with golden tip stripe
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 0.04), bandMat);
    blade.position.set(side * 0.57, -0.94, 0);
    blade.rotation.z = side * 0.48;
    paddle.add(blade);

    const bladeTip = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.1, 0.045), goldMat);
    bladeTip.position.set(side * 0.66, -1.14, 0);
    bladeTip.rotation.z = side * 0.48;
    paddle.add(bladeTip);
    group.add(paddle);
  }

  group.scale.setScalar(scale);
  return { group, head, leftArm, rightArm, paddle, side };
}

/**
 * Builds an Artisan-Crafted Lifelike Traditional 3D Chinese Dragon Boat!
 */
export function create3DDragonBoat({
  paintColor = 0x2f7d6d,
  accentColor = 0xf4b942,
  allAssembled = false,
  withCrew = true
} = {}) {
  const root = new THREE.Group();

  const hullScaleTex = createHullScaleTexture(paintColor);
  const hullExteriorMat = new THREE.MeshStandardMaterial({
    map: hullScaleTex,
    roughness: 0.34,
    metalness: 0.14,
    side: THREE.DoubleSide
  });
  const hullSolidTintMat = mat(paintColor, 0.38, 0.15);
  const teakInteriorMat = new THREE.MeshStandardMaterial({
    map: getTeakWoodTexture(),
    roughness: 0.68,
    metalness: 0.05,
    side: THREE.DoubleSide
  });
  const trimGoldMat = mat(accentColor, 0.28, 0.48);
  const darkWoodMat = mat(0x5e371d, 0.76);
  const warmWoodMat = mat(0x8f5b34, 0.7);
  const redLacquerMat = mat(0xc93b2b, 0.35, 0.12);
  const jadeMat = mat(0x2f855a, 0.52);
  const sageMat = mat(0x58a773, 0.62);
  const creamMat = mat(0xfff5dc, 0.7);

  // =========================================================================
  // 1. SLEEK CURVED WOODEN HULL (Exterior Dragon-Scale Skin + Hollow Teak Interior + Ribs + Benches)
  // =========================================================================
  const hullGroup = new THREE.Group();
  root.add(hullGroup);

  const outerGeo = buildLoftedHullGeometry({ lengthHalf: 4.85, radialScale: 1.0, yOffset: 0 });
  const outerHull = new THREE.Mesh(outerGeo, hullExteriorMat);
  outerHull.castShadow = true;
  outerHull.receiveShadow = true;
  hullGroup.add(outerHull);

  const innerGeo = buildLoftedHullGeometry({ lengthHalf: 4.72, radialScale: 0.91, yOffset: 0.038 });
  const innerHull = new THREE.Mesh(innerGeo, teakInteriorMat);
  innerHull.receiveShadow = true;
  hullGroup.add(innerHull);

  // Swept Golden Gunwale Mouldings (船舷描金壓條) tracing exact left & right sheer curves!
  [-1, 1].forEach((side) => {
    const gunwalePts = [];
    for (let i = 0; i <= 24; i++) {
      const u = -1 + (2 * i) / 24;
      gunwalePts.push(new THREE.Vector3(side * hullHalfBeam(u) * 0.98, hullSheerY(u) + 0.015, u * 4.85));
    }
    const gunwaleCurve = new THREE.CatmullRomCurve3(gunwalePts);
    const gunwaleMesh = new THREE.Mesh(
      new THREE.TubeGeometry(gunwaleCurve, 32, 0.055, 10, false),
      trimGoldMat
    );
    gunwaleMesh.castShadow = true;
    hullGroup.add(gunwaleMesh);
  });

  // Brass-sheathed Curved Keel & Upturned Prow/Stern Stems (包銅龍骨與破浪船首柱)
  const keelPts = [];
  for (let i = 0; i <= 24; i++) {
    const u = -1 + (2 * i) / 24;
    keelPts.push(new THREE.Vector3(0, hullKeelY(u) - 0.01, u * 4.88));
  }
  const keelSpine = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(keelPts), 28, 0.055, 8, false),
    trimGoldMat
  );
  hullGroup.add(keelSpine);

  // Interior Slatted Teak Floorboards (船艙底踏板) & Central Keelson
  const floorboard = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.05, 6.6), teakInteriorMat);
  floorboard.position.set(0, 0.22, 0);
  floorboard.receiveShadow = true;
  hullGroup.add(floorboard);

  const innerKeelson = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 7.2), darkWoodMat);
  innerKeelson.position.set(0, 0.24, 0);
  hullGroup.add(innerKeelson);

  // Curved Interior Timber Ribs (船艙彎肋骨)
  for (let rz = -3.4; rz <= 3.4; rz += 0.85) {
    const u = rz / 4.85;
    const b = hullHalfBeam(u) * 0.9;
    const sy = hullSheerY(u);
    const ky = hullKeelY(u) + 0.06;
    const ribCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-b, sy - 0.03, rz),
      new THREE.Vector3(-b * 0.72, ky + 0.14, rz),
      new THREE.Vector3(0, ky, rz),
      new THREE.Vector3(b * 0.72, ky + 0.14, rz),
      new THREE.Vector3(b, sy - 0.03, rz)
    ]);
    const ribMesh = new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 14, 0.034, 6, false), darkWoodMat);
    hullGroup.add(ribMesh);
  }

  // Polished Teak Rower Thwarts / Benches (划手橫坐板) fitted cleanly to exact hull width
  [-2.55, -1.55, -0.55, 0.55, 1.55, 2.45].forEach((bz, idx) => {
    const u = bz / 4.85;
    const span = hullHalfBeam(u) * 1.82;
    const by = hullSheerY(u) - 0.09;
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(span, 0.075, idx === 0 || idx === 5 ? 0.52 : 0.36),
      warmWoodMat
    );
    bench.position.set(0, by, bz);
    bench.castShadow = true;
    bench.receiveShadow = true;
    hullGroup.add(bench);
  });

  // =========================================================================
  // 2. MODULAR PART 1: Masterpiece Sculpted 3D Dragon Head & Coiling Tail (`head`)
  // =========================================================================
  const partHead = new THREE.Group();

  // Muscular S-Curved Scaled Dragon Neck at Prow (-Z)
  const neckCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.05, -4.55),
    new THREE.Vector3(0, 1.38, -4.98),
    new THREE.Vector3(0, 1.82, -5.18),
    new THREE.Vector3(0, 2.12, -5.35)
  ]);
  const neckMesh = new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 18, 0.27, 14, false), hullSolidTintMat);
  neckMesh.castShadow = true;
  partHead.add(neckMesh);

  // Golden Under-Throat Belly Plates along Neck
  const throatCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.96, -4.68),
    new THREE.Vector3(0, 1.32, -5.12),
    new THREE.Vector3(0, 1.78, -5.32)
  ]);
  partHead.add(new THREE.Mesh(new THREE.TubeGeometry(throatCurve, 14, 0.19, 10, false), trimGoldMat));

  // Dorsal Golden Spine Fins up the Dragon Neck
  for (let k = 0; k < 5; k++) {
    const pt = neckCurve.getPoint(0.18 + k * 0.18);
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 5), trimGoldMat);
    fin.position.set(0, pt.y + 0.16, pt.z + 0.18);
    fin.rotation.x = 0.55;
    partHead.add(fin);
  }

  // Sculpted Dragon Head Assembly
  const headCenter = new THREE.Group();
  headCenter.position.set(0, 2.18, -5.45);
  partHead.add(headCenter);

  // Cranium / Forehead Dome
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 14), hullSolidTintMat);
  cranium.scale.set(1.05, 0.88, 1.15);
  cranium.castShadow = true;
  headCenter.add(cranium);

  // Contoured Upper Snout Bridge & Flared Snout Tip
  const upperSnout = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.58, 10, 14), redLacquerMat);
  upperSnout.rotation.x = Math.PI / 2 + 0.12;
  upperSnout.scale.set(1.15, 1, 0.78);
  upperSnout.position.set(0, -0.02, -0.48);
  upperSnout.castShadow = true;
  headCenter.add(upperSnout);

  // Twin Sculpted Nostrils (捲曲龍鼻)
  [-0.14, 0.14].forEach((nx) => {
    const nostril = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.032, 8, 14), trimGoldMat);
    nostril.position.set(nx, 0.1, -0.82);
    nostril.rotation.y = nx < 0 ? 0.4 : -0.4;
    headCenter.add(nostril);
  });

  // Open Roaring Lower Jaw + Golden Chin Tuft
  const lowerJaw = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.52, 8, 12), hullSolidTintMat);
  lowerJaw.rotation.x = Math.PI / 2 - 0.36;
  lowerJaw.scale.set(1.05, 1, 0.58);
  lowerJaw.position.set(0, -0.32, -0.42);
  headCenter.add(lowerJaw);

  const chinBeard = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 7), trimGoldMat);
  chinBeard.position.set(0, -0.54, -0.58);
  chinBeard.rotation.x = -2.6;
  headCenter.add(chinBeard);

  // Curled Vermilion Tongue + Glowing Golden Dragon Pearl in Mouth! (口銜發光金龍珠)
  const pearl = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 16),
    mat(0xffe066, 0.18, 0.35, { emissive: 0xffaa00, emissiveIntensity: 0.65 })
  );
  pearl.position.set(0, -0.17, -0.56);
  headCenter.add(pearl);

  // Gleaming White Carved Fangs (上下龍牙)
  const fangMat = mat(0xfffdf5, 0.3);
  [-0.17, 0.17].forEach((fx) => {
    const upperFang = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.16, 7), fangMat);
    upperFang.position.set(fx, -0.11, -0.74);
    upperFang.rotation.x = Math.PI;
    headCenter.add(upperFang);

    const lowerFang = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.13, 7), fangMat);
    lowerFang.position.set(fx * 0.88, -0.27, -0.68);
    headCenter.add(lowerFang);
  });

  // Pronounced Golden Brow Ridges & Piercing Dragon Eyes
  [-1, 1].forEach((side) => {
    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.12, 0.24, -0.42),
      new THREE.Vector3(side * 0.34, 0.3, -0.22),
      new THREE.Vector3(side * 0.44, 0.36, 0.05)
    ]);
    headCenter.add(new THREE.Mesh(new THREE.TubeGeometry(browCurve, 10, 0.055, 8, false), trimGoldMat));

    const eyeBall = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 12), creamMat);
    eyeBall.position.set(side * 0.31, 0.14, -0.25);
    headCenter.add(eyeBall);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), mat(0xe85d04, 0.25));
    iris.position.set(side * 0.36, 0.14, -0.3);
    headCenter.add(iris);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), mat(0x141212, 0.15));
    pupil.position.set(side * 0.39, 0.14, -0.33);
    headCenter.add(pupil);

    // Sweeping S-Curved Golden Whiskers (飄逸長龍鬚)
    const whiskerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.22, 0.02, -0.76),
      new THREE.Vector3(side * 0.58, 0.08, -0.92),
      new THREE.Vector3(side * 0.88, -0.06, -0.58),
      new THREE.Vector3(side * 1.05, 0.12, -0.15)
    ]);
    headCenter.add(new THREE.Mesh(new THREE.TubeGeometry(whiskerCurve, 18, 0.026, 7, false), trimGoldMat));

    // Branched Golden Deer-Antler Dragon Horns (分叉鹿角龍角)
    const hornMain = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.2, 0.32, 0.02),
      new THREE.Vector3(side * 0.34, 0.68, 0.28),
      new THREE.Vector3(side * 0.26, 0.98, 0.62)
    ]);
    headCenter.add(new THREE.Mesh(new THREE.TubeGeometry(hornMain, 14, 0.052, 8, false), trimGoldMat));

    const hornBranch = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.31, 0.62, 0.22),
      new THREE.Vector3(side * 0.48, 0.82, 0.12)
    ]);
    headCenter.add(new THREE.Mesh(new THREE.TubeGeometry(hornBranch, 8, 0.034, 7, false), trimGoldMat));
  });

  // Radiant Layered Fiery Dragon Mane Plumes around Crown & Cheeks (立體火焰龍鬃)
  for (let m = 0; m < 9; m++) {
    const ang = -Math.PI * 0.72 + (m / 8) * Math.PI * 1.44;
    const plume = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.52, 6),
      m % 2 === 0 ? redLacquerMat : trimGoldMat
    );
    plume.position.set(Math.sin(ang) * 0.42, Math.cos(ang) * 0.34 + 0.04, 0.26);
    plume.rotation.x = -0.85;
    plume.rotation.z = -ang * 0.75;
    headCenter.add(plume);
  }

  // Sculpted S-Curved Coiling Dragon Tail & 5-Plume Flame Fin at Stern (+Z)
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.04, 4.52),
    new THREE.Vector3(0, 1.48, 4.98),
    new THREE.Vector3(0, 1.98, 5.15),
    new THREE.Vector3(0, 2.38, 5.42)
  ]);
  const tailStem = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 18, 0.19, 12, false), hullSolidTintMat);
  tailStem.castShadow = true;
  partHead.add(tailStem);

  for (let f = -2; f <= 2; f++) {
    const tailPlume = new THREE.Mesh(
      new THREE.ConeGeometry(0.13, 0.72, 6),
      Math.abs(f) % 2 === 0 ? trimGoldMat : redLacquerMat
    );
    tailPlume.position.set(f * 0.13, 2.58 - Math.abs(f) * 0.08, 5.52 + Math.abs(f) * 0.04);
    tailPlume.rotation.x = 0.48;
    tailPlume.rotation.z = -f * 0.28;
    partHead.add(tailPlume);
  }

  partHead.visible = allAssembled;
  root.add(partHead);

  // =========================================================================
  // 3. MODULAR PART 2: Ornate Dragon-Gate Rack & Barrel Riveted War Drum (`drum`)
  // =========================================================================
  const partDrum = new THREE.Group();
  const drumZ = -2.55;

  // Carved Red & Gold Ceremonial Drum Rack (雕花龍門鼓架)
  [-0.54, 0.54].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 1.15, 10), redLacquerMat);
    post.position.set(px, 1.05, drumZ);
    partDrum.add(post);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), trimGoldMat);
    finial.position.set(px, 1.66, drumZ);
    partDrum.add(finial);
  });
  const crossBar = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.09, 0.1), trimGoldMat);
  crossBar.position.set(0, 1.56, drumZ);
  partDrum.add(crossBar);

  const cradleBase = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.16, 0.46), darkWoodMat);
  cradleBase.position.set(0, 0.66, drumZ);
  partDrum.add(cradleBase);

  // Bulging Barrel-Profile Tanggu War Drum via LatheGeometry (鼓腹弧形大戰鼓)
  const barrelPts = [
    new THREE.Vector2(0.01, -0.34),
    new THREE.Vector2(0.39, -0.34),
    new THREE.Vector2(0.47, -0.17),
    new THREE.Vector2(0.5, 0),
    new THREE.Vector2(0.47, 0.17),
    new THREE.Vector2(0.39, 0.34),
    new THREE.Vector2(0.01, 0.34)
  ];
  const barrelGeo = new THREE.LatheGeometry(barrelPts, 22);
  barrelGeo.rotateX(Math.PI / 2);
  const drumBarrel = new THREE.Mesh(barrelGeo, redLacquerMat);
  drumBarrel.position.set(0, 1.16, drumZ);
  drumBarrel.castShadow = true;
  partDrum.add(drumBarrel);

  // Golden Waist Ring & Stretched Rawhide Drumheads + 28 Gleaming Brass Tack Rivets (雙圈銅鉚釘)
  [-0.342, 0.342].forEach((dz) => {
    const skin = new THREE.Mesh(new THREE.CircleGeometry(0.38, 20), creamMat);
    skin.position.set(0, 1.16, drumZ + dz);
    if (dz < 0) skin.rotation.y = Math.PI;
    partDrum.add(skin);

    // Painted red & gold auspicious swirl emblem in center of drumhead
    const emblem = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.16, 16), redLacquerMat);
    emblem.position.set(0, 1.16, drumZ + dz + (dz > 0 ? 0.004 : -0.004));
    if (dz < 0) emblem.rotation.y = Math.PI;
    partDrum.add(emblem);
  });

  const tackGeo = new THREE.SphereGeometry(0.022, 6, 6);
  for (let t = 0; t < 14; t++) {
    const a = (t / 14) * Math.PI * 2;
    [-0.31, 0.31].forEach((rz) => {
      const tack = new THREE.Mesh(tackGeo, trimGoldMat);
      tack.position.set(Math.cos(a) * 0.41, 1.16 + Math.sin(a) * 0.41, drumZ + rz);
      partDrum.add(tack);
    });
  }

  const drummer = create3DPanda({ isDrummer: true, scale: 0.78 });
  drummer.group.position.set(0, 0.56, -1.72);
  drummer.group.rotation.y = Math.PI;
  partDrum.add(drummer.group);

  partDrum.visible = allAssembled;
  root.add(partDrum);

  // =========================================================================
  // 4. MODULAR PART 3: Botanical Mugwort & Calamus Bouquets, Sachets & Silk Command Flag (`flags`)
  // =========================================================================
  const partFlags = new THREE.Group();

  // Lifelike Mugwort & Calamus Herbal Bouquets + Embroidered Sachets on both Fore-Gunwales
  [-1, 1].forEach((side) => {
    const bouquet = new THREE.Group();
    bouquet.position.set(side * 0.78, 0.88, -3.25);
    bouquet.rotation.z = side * -0.28;

    // 5 Sword-shaped Calamus Blades (菖蒲劍葉)
    for (let b = -2; b <= 2; b++) {
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.68, 4), jadeMat);
      blade.scale.set(1, 1, 0.25);
      blade.position.set(b * 0.04, 0.26, b * 0.02);
      blade.rotation.z = b * 0.16;
      bouquet.add(blade);
    }
    // Clustered Fragrant Mugwort Leaves (艾草簇葉)
    for (let m = 0; m < 5; m++) {
      const sprig = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11), sageMat);
      const ma = (m / 5) * Math.PI * 2;
      sprig.position.set(Math.cos(ma) * 0.1, 0.12 + (m % 2) * 0.08, Math.sin(ma) * 0.1);
      bouquet.add(sprig);
    }
    // Crimson Silk Tie & Hanging Embroidered Herb Sachet + Golden Tassel (五彩香囊流蘇)
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 8, 14), redLacquerMat);
    tie.rotation.x = Math.PI / 2;
    bouquet.add(tie);

    const sachet = new THREE.Mesh(new THREE.OctahedronGeometry(0.13), redLacquerMat);
    sachet.position.set(side * 0.08, -0.18, 0);
    bouquet.add(sachet);

    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 8), trimGoldMat);
    tassel.position.set(side * 0.08, -0.34, 0);
    bouquet.add(tassel);

    partFlags.add(bouquet);

    // Embossed Golden Cloud & Dragon Medallions along hull sides
    for (let i = 0; i < 5; i++) {
      const zPos = -1.8 + i * 0.9;
      const u = zPos / 4.85;
      const xPos = side * (hullHalfBeam(u) + 0.015);
      const medallion = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.035, 12),
        i % 2 === 0 ? trimGoldMat : redLacquerMat
      );
      medallion.rotation.z = Math.PI / 2;
      medallion.position.set(xPos, 0.44, zPos);
      partFlags.add(medallion);
    }
  });

  // Bamboo-Jointed Stern Flagpole & Rippling Silk Dragon Command Flag (竹節旗桿與飄揚龍紋帥旗)
  const poleX = 0;
  const poleZ = 3.45;
  const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.05, 2.55, 10), warmWoodMat);
  flagPole.position.set(poleX, 1.85, poleZ);
  flagPole.rotation.x = 0.12;
  partFlags.add(flagPole);

  // Bamboo node rings & brass spear finial
  [1.0, 1.6, 2.2, 2.8].forEach((ny) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.014, 6, 12), trimGoldMat);
    ring.rotation.x = Math.PI / 2 + 0.12;
    ring.position.set(0, ny, poleZ + (ny - 1.85) * 0.12);
    partFlags.add(ring);
  });
  const spearTip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.26, 8), trimGoldMat);
  spearTip.position.set(0, 3.18, poleZ + 0.16);
  spearTip.rotation.x = 0.12;
  partFlags.add(spearTip);

  // Subdivided Silk Banner Plane for real cloth-wave animation!
  const flagClothGeo = new THREE.PlaneGeometry(1.45, 0.92, 10, 4);
  // Taper right edge (+X) into a dramatic swallowtail / triangular dragon pennant!
  const fPos = flagClothGeo.attributes.position;
  const flagBaseZ = new Float32Array(fPos.count);
  for (let i = 0; i < fPos.count; i++) {
    const fx = fPos.getX(i); // -0.725 .. +0.725
    const t = (fx + 0.725) / 1.45; // 0 at pole .. 1 at tip
    fPos.setY(i, fPos.getY(i) * (1 - t * 0.62));
    flagBaseZ[i] = fPos.getZ(i);
  }
  flagClothGeo.computeVertexNormals();

  const flagBanner = new THREE.Mesh(
    flagClothGeo,
    mat(0xd93829, 0.42, 0.08, { side: THREE.DoubleSide })
  );
  // Orient along +Z trailing aft from pole
  flagBanner.rotation.y = -Math.PI / 2;
  flagBanner.position.set(0, 2.52, poleZ + 0.82);
  flagBanner.castShadow = true;
  partFlags.add(flagBanner);

  partFlags.visible = allAssembled;
  root.add(partFlags);

  // =========================================================================
  // 5. MODULAR PART 4: Woven Rattan Basket Brimming with Tied Bamboo-Leaf Zongzi (`zongzi`)
  // =========================================================================
  const partZongzi = new THREE.Group();
  const basketZ = 2.42;

  const basketProfile = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(0.32, 0),
    new THREE.Vector2(0.45, 0.22),
    new THREE.Vector2(0.49, 0.44),
    new THREE.Vector2(0.44, 0.45),
    new THREE.Vector2(0.39, 0.06),
    new THREE.Vector2(0.01, 0.06)
  ];
  const basketMesh = new THREE.Mesh(
    new THREE.LatheGeometry(basketProfile, 18),
    new THREE.MeshStandardMaterial({
      map: getBambooWeaveTexture(),
      roughness: 0.76,
      side: THREE.DoubleSide
    })
  );
  basketMesh.position.set(0, 0.56, basketZ);
  basketMesh.castShadow = true;
  partZongzi.add(basketMesh);

  const basketRim = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.04, 8, 20), darkWoodMat);
  basketRim.rotation.x = Math.PI / 2;
  basketRim.position.set(0, 1.0, basketZ);
  partZongzi.add(basketRim);

  // Pile 6 detailed Bamboo-Leaf Pyramid Zongzi with crimson strings inside the basket!
  const zOffsets = [
    [-0.18, 0.96, basketZ - 0.12, 0.2, 0.4],
    [0.19, 0.96, basketZ - 0.1, -0.3, 1.1],
    [-0.15, 0.97, basketZ + 0.15, 0.4, 2.0],
    [0.16, 0.97, basketZ + 0.14, -0.2, 2.7],
    [0.0, 1.14, basketZ - 0.02, 0.15, 0.8],
    [0.02, 1.16, basketZ + 0.12, -0.25, 1.9]
  ];
  zOffsets.forEach(([zx, zy, zz, rx, ry]) => {
    const zMesh = createDetailedZongziMesh(0.88);
    zMesh.position.set(zx, zy, zz);
    zMesh.rotation.set(rx, ry, 0.18);
    partZongzi.add(zMesh);
  });

  partZongzi.visible = allAssembled;
  root.add(partZongzi);

  // =========================================================================
  // 6. SEATED PADDLER PANDAS (4 Cute Synchronized Rowers!)
  // =========================================================================
  const crewGroup = new THREE.Group();
  const paddlers = [];
  [-0.55, 0.55].forEach((sz) => {
    [-1, 1].forEach((side) => {
      const p = create3DPanda({ isDrummer: false, side, scale: 0.72 });
      p.group.position.set(side * 0.4, 0.56, sz);
      p.group.rotation.y = Math.PI;
      crewGroup.add(p.group);
      paddlers.push(p);
    });
  });
  crewGroup.visible = withCrew;
  root.add(crewGroup);

  // =========================================================================
  // 7. GOLDEN DRAGON WINGS (Act 3 Super Sprint Blessing!)
  // =========================================================================
  const wingsGroup = new THREE.Group();
  const wingMat = mat(0xffd166, 0.22, 0.48, {
    emissive: 0xffb703,
    emissiveIntensity: 0.7,
    transparent: true,
    opacity: 0.9
  });
  [-1, 1].forEach((side) => {
    const wingSub = new THREE.Group();
    for (let f = 0; f < 3; f++) {
      const feather = new THREE.Mesh(new THREE.ConeGeometry(0.36 - f * 0.06, 2.5 - f * 0.4, 5), wingMat);
      feather.position.set(side * (1.45 + f * 0.35), 1.05 + f * 0.22, 0.1 + f * 0.35);
      feather.rotation.z = side * (-1.18 + f * 0.14);
      feather.rotation.x = 0.28;
      wingSub.add(feather);
    }
    wingsGroup.add(wingSub);
  });
  wingsGroup.visible = false;
  root.add(wingsGroup);

  // =========================================================================
  // 8. WORKSHOP SLOT HIGHLIGHT HALO & CAMERA SHOWCASE ANGLES
  // =========================================================================
  const slotAnchors = {
    head: new THREE.Vector3(0, 1.85, -5.05),
    drum: new THREE.Vector3(0, 1.15, -2.55),
    flags: new THREE.Vector3(0, 1.65, 3.35),
    zongzi: new THREE.Vector3(0, 0.95, 2.42)
  };
  const slotRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.82, 0.065, 10, 32),
    mat(0xffd166, 0.25, 0.25, { emissive: 0xffb703, emissiveIntensity: 0.9 })
  );
  slotRing.rotation.x = Math.PI / 2;
  slotRing.visible = false;
  root.add(slotRing);

  return {
    root,
    parts: {
      head: partHead,
      drum: partDrum,
      flags: partFlags,
      zongzi: partZongzi
    },
    drummer,
    paddlers,
    crewGroup,
    flagBanner,
    wingsGroup,
    slotRing,
    slotAnchors,
    setPaint(hex) {
      const nextTex = createHullScaleTexture(hex);
      if (hullExteriorMat.map) hullExteriorMat.map.dispose();
      hullExteriorMat.map = nextTex;
      hullExteriorMat.needsUpdate = true;
      hullSolidTintMat.color.setHex(hex);
    },
    setRowCycle(phase, intensity = 1) {
      paddlers.forEach((p, idx) => {
        const offset = idx * 0.2;
        const stroke = Math.sin(phase + offset) * intensity;
        if (p.paddle) p.paddle.rotation.x = stroke * 0.72;
        p.head.rotation.x = stroke * 0.14;
      });
      drummer.leftArm.rotation.x = Math.sin(phase * 2) * 0.55 * intensity;
      drummer.rightArm.rotation.x = -Math.sin(phase * 2) * 0.55 * intensity;
      drummer.head.position.y = 0.98 + Math.abs(Math.sin(phase)) * 0.06 * intensity;

      // Realistic rippling cloth wave along the stern silk Dragon Banner!
      for (let i = 0; i < fPos.count; i++) {
        const fx = fPos.getX(i);
        const distFromPole = (fx + 0.725) / 1.45;
        const ripple = Math.sin(phase * 2.2 - distFromPole * 4.5) * 0.16 * distFromPole;
        fPos.setZ(i, flagBaseZ[i] + ripple);
      }
      fPos.needsUpdate = true;
      flagClothGeo.computeVertexNormals();
    }
  };
}

/**
 * Creates wooden boatyard keel cradles (木船托架) for the Act 1 Workshop Turntable!
 */
export function createWorkshopCradles() {
  const g = new THREE.Group();
  const timberMat = mat(0x6d4226, 0.85);
  [-2.1, 2.1].forEach((cz) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.22, 0.34), timberMat);
    beam.position.set(0, 0.42, cz);
    beam.castShadow = true;
    g.add(beam);
    [-0.78, 0.78].forEach((cx) => {
      const chock = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.32), timberMat);
      chock.position.set(cx, 0.62, cz);
      chock.rotation.z = cx < 0 ? -0.45 : 0.45;
      g.add(chock);
    });
  });
  return g;
}

/**
 * Creates a floating 3D Zongzi pickup, Emerald Speed Current, Wooden Log, or Practice Buoy.
 */
export function create3DTrackObject(type) {
  const g = new THREE.Group();
  if (type === 'zongzi') {
    const zMesh = createDetailedZongziMesh(1.9);
    g.add(zMesh);
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.055, 8, 22),
      mat(0xffd166, 0.3, 0.3, { emissive: 0xffb703, emissiveIntensity: 0.75 })
    );
    halo.rotation.x = Math.PI / 2;
    g.add(halo);
    g.position.y = 0.78;
  } else if (type === 'boost') {
    const matGlow = mat(0x52b788, 0.3, 0.1, {
      emissive: 0x40c9a2,
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.78
    });
    for (let i = 0; i < 3; i++) {
      const chev = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.7, 3), matGlow);
      chev.rotation.x = -Math.PI / 2;
      chev.scale.set(1.2, 1, 0.2);
      chev.position.set(0, 0.14, i * 1.15 - 1.15);
      g.add(chev);
    }
  } else if (type === 'log') {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 2.35, 12), mat(0x6d4226, 0.85));
    log.rotation.z = Math.PI / 2;
    log.position.y = 0.25;
    log.castShadow = true;
    g.add(log);
  } else if (type === 'buoy') {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.15, 10, 24),
      mat(0xffd166, 0.35, 0.2, { emissive: 0xffb703, emissiveIntensity: 0.6 })
    );
    ring.position.y = 1.25;
    g.add(ring);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 0.35, 12), mat(0xd9483b, 0.5));
    base.position.y = 0.15;
    g.add(base);
  }
  return g;
}

/**
 * Builds the scenic sunlit watercolor 3D River Valley & Crimson Finish Line Arch.
 */
export function create3DRiverScenery(courseLength = 340) {
  const group = new THREE.Group();

  const waterGeo = new THREE.PlaneGeometry(90, courseLength + 160, 26, 70);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x26929b,
    roughness: 0.32,
    metalness: 0.15,
    flatShading: true
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.position.set(0, 0, -courseLength / 2);
  water.receiveShadow = true;
  group.add(water);

  const guideMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.18
  });
  [-2.25, 2.25].forEach((gx) => {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.16, courseLength + 80), guideMat);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(gx, 0.06, -courseLength / 2);
    group.add(strip);
  });

  const hillMatA = mat(0x529b7e, 0.85, 0.02, { flatShading: true });
  const hillMatB = mat(0x74b49b, 0.88, 0.02, { flatShading: true });
  const bankMat = mat(0x8bc389, 0.85);
  const flagColors = [0xd9483b, 0xf4b942, 0x3a9d78, 0xe76f51];

  [-1, 1].forEach((side) => {
    const bank = new THREE.Mesh(new THREE.BoxGeometry(16, 1.4, courseLength + 140), bankMat);
    bank.position.set(side * 17.5, 0.3, -courseLength / 2);
    group.add(bank);

    for (let z = 25; z >= -courseLength - 50; z -= 22) {
      const hRadius = 9 + ((Math.abs(z) * 7) % 8);
      const hHeight = 9 + ((Math.abs(z) * 13) % 12);
      const hill = new THREE.Mesh(
        new THREE.ConeGeometry(hRadius, hHeight, 7),
        (Math.abs(z) / 22) % 2 === 0 ? hillMatA : hillMatB
      );
      hill.position.set(side * (23 + ((Math.abs(z) * 3) % 7)), hHeight / 2 - 0.5, z);
      group.add(hill);

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.2, 6), mat(0x7f4f24));
      pole.position.set(side * 10.6, 2.3, z);
      group.add(pole);

      const pennant = new THREE.Mesh(
        new THREE.ConeGeometry(0.55, 1.4, 3),
        mat(flagColors[Math.abs(z) % flagColors.length], 0.55)
      );
      pennant.rotation.z = side * Math.PI / 2;
      pennant.position.set(side * 9.9, 3.8, z);
      group.add(pennant);
    }
  });

  const finishArch = new THREE.Group();
  finishArch.position.set(0, 0, -courseLength);
  const pillarMat = mat(0xc94a38, 0.45);
  const goldMat = mat(0xf4b942, 0.35, 0.3);

  [-8.5, 8.5].forEach((px) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 9.5, 12), pillarMat);
    pillar.position.set(px, 4.5, 0);
    finishArch.add(pillar);
  });

  const beam = new THREE.Mesh(new THREE.BoxGeometry(19, 1.3, 1.2), pillarMat);
  beam.position.set(0, 8.8, 0);
  finishArch.add(beam);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(20.6, 0.55, 1.8), goldMat);
  roof.position.set(0, 9.7, 0);
  finishArch.add(roof);

  const ribbon = new THREE.Mesh(
    new THREE.BoxGeometry(16.2, 0.45, 0.12),
    mat(0xff4d4f, 0.4, 0.1, { emissive: 0xc94a38, emissiveIntensity: 0.45 })
  );
  ribbon.position.set(0, 1.3, 0);
  finishArch.add(ribbon);

  group.add(finishArch);

  return { group, water, waterGeo, ribbon };
}
