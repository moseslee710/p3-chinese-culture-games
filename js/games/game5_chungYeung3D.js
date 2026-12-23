// Flagship Zero-Quiz 3D Game 5: 重陽節 — 熊貓 3D 氣流滑翔放紙鳶 (Chung Yeung 3D Thermal Glider)
// Pure 3D free-flight autumn kite soaring across a sunlit Hong Kong mountain valley!
// ZERO pedestal 3-choice menus, ZERO 3-lane runners, ZERO quiz cards, ZERO vanity score/combo.

import { THREE, stdMat, create3DStageShell } from './shared3D.js';
import { create3DPanda } from './dragonBoat3D/models.js';
import { L, getLang } from '../i18n.js';
import * as Audio from '../audio.js';

const COPY = {
  altitude: { zh: '高度', en: 'Alt' },
  windGlide: { zh: '秋風滑翔', en: 'Autumn Glide' },
  windClimb: { zh: '拉線爬升中', en: 'Pulling Line · Climb' },
  windThermal: { zh: '上升氣流助推！', en: 'Thermal Updraft!' },
  pullBtn: { zh: '🪁 拉線爬升', en: '🪁 Pull to Climb' },
  pullSub: { zh: '按住上升・放開滑翔', en: 'Hold to climb · Release to glide' },
  loopNotice: {
    zh: '秋風迴旋！順著山谷氣流再次飛往未完成的地標吧！',
    en: 'Autumn breeze loop! Glide back through the valley to reach remaining landmarks!'
  },
  introSpeech: {
    zh: '秋高氣爽！按住空白鍵、↑ 鍵、畫布或「拉線爬升」鍵向上飛，用 ← → 鍵或移動指標轉向，乘著金色氣流飛往山頂敬老亭吧！',
    en: 'Crisp autumn sky! Hold Space, Up, canvas, or Pull to Climb; steer with Left/Right or pointer, and ride golden thermals to the Summit Pavilion!'
  },
  victoryBanner: {
    zh: '🪁 御風凌雲・重陽登高敬老圓滿！',
    en: '🪁 Golden Autumn Sunset · Happy Chung Yeung!'
  },
  speakerLittlePanda: { zh: '小熊貓', en: 'Little Panda' },
  speakerGrandpa: { zh: '熊貓爺爺', en: 'Grandpa Panda' },
  objThermal: { zh: '目標 1｜乘金色上升氣流登高', en: 'Goal 1 · Catch a Golden Thermal Updraft' },
  objFlowers: { zh: '目標 2｜穿越 3 個秋菊花環', en: 'Goal 2 · Glide Through 3 Chrysanthemum Rings' },
  objArch: { zh: '目標 3｜飛越「九月初九」天空牌樓', en: 'Goal 3 · Fly Through the "9/9" Sky Arch' },
  objMemorial: { zh: '目標 4｜繞飛秋山祭祖涼亭', en: 'Goal 4 · Circle Past the Memorial Pavilion' },
  objSummit: { zh: '目標 5｜抵達山頂敬老亭見爺爺', en: 'Goal 5 · Reach Grandpa at Summit Pavilion' },
  objDone: { zh: '重陽秋山探索全部完成！', en: 'All Chung Yeung Sky Landmarks Complete!' },
  tagThermal: { zh: '金色上升氣流', en: 'Golden Thermal' },
  tagFlower: { zh: '秋菊花環', en: 'Chrysanthemum Ring' },
  tagArch: { zh: '九月初九牌樓', en: 'Double Ninth Arch' },
  tagMemorial: { zh: '秋山祭祖亭', en: 'Memorial Pavilion' },
  tagSummit: { zh: '山頂敬老亭・熊貓爺爺', en: 'Summit Pavilion · Grandpa' },
  msgThermal: {
    zh: '太棒了！乘著金色上升氣流高飛，體驗重陽登高望遠、步步高升的習俗！',
    en: 'Awesome! Riding the golden thermal up high celebrates the Chung Yeung hill-climbing custom!'
  },
  msgFlowerStep: {
    zh: '穿越金黃秋菊花環！清秋賞菊香氣滿山谷！',
    en: 'Glided through a golden chrysanthemum ring!'
  },
  msgFlowers: {
    zh: '三朵秋菊花環全數穿越！金黃菊花耐寒綻放，正是重陽節的應節花卉！',
    en: 'All 3 chrysanthemum rings cleared! Golden chrysanthemums are the signature flower of Chung Yeung!'
  },
  msgArch: {
    zh: '成功飛越「九月初九」天空牌樓！農曆九月初九兩個「九」字相重，故名重陽節！',
    en: 'Flew through the Double Ninth Sky Arch! The 9th day of the 9th lunar month gives Chung Yeung its name!'
  },
  msgMemorial: {
    zh: '繞過秋山祭祖涼亭！重陽節與清明節一樣，都是慎終追遠、秋季祭祖的日子。',
    en: 'Circled the Autumn Memorial Pavilion! Families honor ancestors in autumn as well as spring.'
  },
  msgSummit: {
    zh: '熊貓爺爺端著熱菊花茶在山頂迎接你！「九九」諧音「久久」，多陪伴關懷長者最暖心！',
    en: 'Grandpa Panda welcomes you with warm chrysanthemum tea! Double Nine honors and cares for elders!'
  },
  msgSummitNeedMore: {
    zh: '爺爺好開心見到你！順著秋風再繞山谷一圈，把其餘重陽地標也點亮吧！',
    en: 'Grandpa is thrilled to see you! Loop around the valley breeze to light up the remaining landmarks!'
  }
};

function C(key) {
  return COPY[key]?.[getLang()] ?? COPY[key]?.zh ?? key;
}

// Deterministic autumn Hong Kong mountain valley terrain height
function terrainHeight(x, z) {
  // Center flight valley rises gently from z=15 (y=0) to z=-260 (y=13.5)
  const progress = Math.max(0, Math.min(1, (15 - z) / 275));
  const valleyFloor = progress * 13.5 + Math.sin(z * 0.045) * 0.65;

  // Wide central corridor stays low; dramatic terraced ridges rise on left & right
  const absX = Math.abs(x);
  const wallT = Math.max(0, (absX - 13) / 42);
  const ridgeLift = Math.pow(wallT, 1.55) * 26;
  const ridgeWaves =
    (Math.sin(z * 0.065 + x * 0.09) * 3.4 +
      Math.cos(z * 0.11 - x * 0.07) * 2.1) *
    Math.min(1, wallT * 1.4);

  // Sculpted summit plateau around (0, -252)
  const distSummit = Math.hypot(x, z + 252);
  const summitBoost = distSummit < 20 ? Math.cos((distSummit / 20) * (Math.PI / 2)) * 4.5 : 0;

  // Sculpted memorial overlook terrace around (10, -202)
  const distMem = Math.hypot(x - 10, z + 202);
  const memBoost = distMem < 14 ? Math.cos((distMem / 14) * (Math.PI / 2)) * 2.2 : 0;

  return Math.max(0, valleyFloor + ridgeLift + ridgeWaves + summitBoost + memBoost);
}

// Crisp procedural plaque texture for the "九月初九" Golden Sky Arch
function createDoubleNinthPlaqueTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  // Deep crimson lacquer background
  const grad = ctx.createLinearGradient(0, 0, 0, 160);
  grad.addColorStop(0, '#a62626');
  grad.addColorStop(0.5, '#c4322b');
  grad.addColorStop(1, '#8c1d18');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 160);

  // Ornate double gold frame
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 492, 140);
  ctx.lineWidth = 3;
  ctx.strokeRect(22, 22, 468, 116);

  // Corner clouds / dots
  ctx.fillStyle = '#ffe599';
  [[36, 36], [476, 36], [36, 124], [476, 124]].forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  // Bold gold calligraphy: 九月初九
  ctx.fillStyle = '#fff3c4';
  ctx.font = '900 84px "Noto Serif TC", "Microsoft JhengHei", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(70, 20, 0, 0.65)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.fillText('九月初九', 256, 84);

  const tex = new THREE.CanvasTexture(canvas);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Vibrant 3D Swallow Kite with animated fluttering twin ribbon tails
function createSwallowKite() {
  const root = new THREE.Group();

  const crimsonMat = stdMat(0xd9483b, 0.36, 0.12, { side: THREE.DoubleSide });
  const goldMat = stdMat(0xf4b942, 0.3, 0.28, { side: THREE.DoubleSide });
  const jadeMat = stdMat(0x2f9e8b, 0.38, 0.12, { side: THREE.DoubleSide });
  const creamMat = stdMat(0xfff6e0, 0.45, 0.05, { side: THREE.DoubleSide });
  const bambooMat = stdMat(0xc7954e, 0.62);
  const darkMat = stdMat(0x22201e, 0.45);

  // Left & Right sculpted swallow wings (lying flat in XZ plane, nose pointing -Z)
  [-1, 1].forEach((side) => {
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0.72);
    wingShape.bezierCurveTo(side * 0.65, 0.92, side * 1.55, 0.55, side * 2.15, -0.05);
    wingShape.bezierCurveTo(side * 1.7, -0.45, side * 0.9, -0.52, 0, -0.26);
    wingShape.closePath();

    const wingGeo = new THREE.ShapeGeometry(wingShape, 12);
    wingGeo.rotateX(-Math.PI / 2);
    const wingMesh = new THREE.Mesh(wingGeo, crimsonMat);
    wingMesh.castShadow = true;
    root.add(wingMesh);

    // Turquoise inner feather band
    const accentShape = new THREE.Shape();
    accentShape.moveTo(side * 0.2, 0.48);
    accentShape.bezierCurveTo(side * 0.8, 0.55, side * 1.35, 0.3, side * 1.65, -0.05);
    accentShape.bezierCurveTo(side * 1.2, -0.22, side * 0.65, -0.25, side * 0.15, -0.1);
    accentShape.closePath();
    const accentGeo = new THREE.ShapeGeometry(accentShape, 10);
    accentGeo.rotateX(-Math.PI / 2);
    const accentMesh = new THREE.Mesh(accentGeo, jadeMat);
    accentMesh.position.y = 0.018;
    root.add(accentMesh);

    // Golden wingtip plume
    const tip = new THREE.Mesh(new THREE.CircleGeometry(0.24, 12), goldMat);
    tip.rotation.x = -Math.PI / 2;
    tip.scale.set(1.4, 0.65, 1);
    tip.position.set(side * 1.48, 0.025, -0.12);
    root.add(tip);

    // Swallow tail fork
    const forkShape = new THREE.Shape();
    forkShape.moveTo(0, -0.22);
    forkShape.lineTo(side * 0.58, -1.25);
    forkShape.lineTo(side * 0.18, -1.05);
    forkShape.lineTo(0, -0.58);
    forkShape.closePath();
    const forkGeo = new THREE.ShapeGeometry(forkShape);
    forkGeo.rotateX(-Math.PI / 2);
    const forkMesh = new THREE.Mesh(forkGeo, crimsonMat);
    root.add(forkMesh);
  });

  // Cream swallow belly emblem
  const belly = new THREE.Mesh(new THREE.CircleGeometry(0.46, 16), creamMat);
  belly.rotation.x = -Math.PI / 2;
  belly.scale.set(0.85, 1.35, 1);
  belly.position.set(0, 0.022, -0.12);
  root.add(belly);

  // Cute swallow head & eyes at the nose (-Z)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), darkMat);
  head.scale.set(1.1, 0.55, 1.15);
  head.position.set(0, 0.04, -0.82);
  root.add(head);

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 8), goldMat);
  beak.rotation.x = -Math.PI / 2;
  beak.position.set(0, 0.03, -1.16);
  root.add(beak);

  [-0.12, 0.12].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), creamMat);
    eye.position.set(ex, 0.11, -0.9);
    root.add(eye);
  });

  // Bamboo spine & wing crossbar
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 2.05, 8), bambooMat);
  spine.rotation.x = Math.PI / 2;
  spine.position.set(0, -0.02, -0.05);
  root.add(spine);

  const spar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 3.6, 8), bambooMat);
  spar.rotation.z = Math.PI / 2;
  spar.position.set(0, -0.02, -0.18);
  root.add(spar);

  // Twin animated fluttering ribbon tails (8 segments each)
  const ribbons = [];
  const ribbonColors = [0xffd166, 0xf25c54];
  [-0.52, 0.52].forEach((rx, rIdx) => {
    const segs = [];
    const segMat = stdMat(ribbonColors[rIdx], 0.42, 0.1, {
      emissive: ribbonColors[rIdx],
      emissiveIntensity: 0.18,
      side: THREE.DoubleSide
    });
    for (let s = 0; s < 8; s++) {
      const seg = new THREE.Mesh(new THREE.PlaneGeometry(0.18 - s * 0.012, 0.46), segMat);
      seg.rotation.x = -Math.PI / 2;
      seg.position.set(rx, 0, 1.15 + s * 0.42);
      root.add(seg);
      segs.push(seg);
    }
    ribbons.push({ baseX: rx, segs, phaseOffset: rIdx * 1.4 });
  });

  function updateRibbons(elapsed, bankAngle, climbRate) {
    ribbons.forEach((rb) => {
      rb.segs.forEach((seg, s) => {
        const wave = Math.sin(elapsed * 9.5 - s * 0.72 + rb.phaseOffset);
        const amp = 0.06 + s * 0.048;
        seg.position.x = rb.baseX + wave * amp - bankAngle * s * 0.14;
        seg.position.y = Math.cos(elapsed * 8.0 - s * 0.65 + rb.phaseOffset) * (0.04 + s * 0.032) - climbRate * s * 0.035;
        seg.rotation.z = wave * 0.25;
      });
    });
  }

  return { group: root, updateRibbons };
}

// Glowing translucent 3D Thermal Updraft Column with rising golden wind rings
function createThermalColumn(x, baseY, z, height = 22, radius = 4.4) {
  const group = new THREE.Group();
  group.position.set(x, baseY, z);

  // Soft translucent golden air column
  const cylMat = new THREE.MeshBasicMaterial({
    color: 0xffe082,
    transparent: true,
    opacity: 0.13,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.92, radius * 0.72, height, 20, 1, true), cylMat);
  cyl.position.y = height * 0.5;
  group.add(cyl);

  // Base glowing halo
  const baseHalo = new THREE.Mesh(
    new THREE.RingGeometry(radius * 0.55, radius * 0.95, 24),
    new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })
  );
  baseHalo.rotation.x = -Math.PI / 2;
  baseHalo.position.y = 0.25;
  group.add(baseHalo);

  // 5 rising, swirling golden wind rings
  const rings = [];
  for (let i = 0; i < 5; i++) {
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.8, 0.13, 8, 28), ringMat);
    ring.rotation.x = Math.PI / 2;
    group.add(ring);
    rings.push({ mesh: ring, mat: ringMat, phase: i / 5 });
  }

  // 8 swirling golden wind motes
  const motes = [];
  const moteGeo = new THREE.OctahedronGeometry(0.24, 0);
  const moteMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });
  for (let m = 0; m < 8; m++) {
    const mote = new THREE.Mesh(moteGeo, moteMat);
    group.add(mote);
    motes.push({ mesh: mote, angle: (m / 8) * Math.PI * 2, phase: m / 8 });
  }

  function update(elapsed) {
    rings.forEach((r) => {
      const t = (r.phase + elapsed * 0.28) % 1;
      r.mesh.position.y = t * height;
      r.mesh.rotation.z = elapsed * 1.4 + r.phase * 6;
      const s = 0.75 + Math.sin(t * Math.PI) * 0.32;
      r.mesh.scale.set(s, s, 1);
      r.mat.opacity = Math.sin(t * Math.PI) * 0.62;
    });
    motes.forEach((m) => {
      const t = (m.phase + elapsed * 0.36) % 1;
      const a = m.angle + elapsed * 2.4;
      const rad = radius * (0.48 + 0.32 * Math.sin(t * Math.PI));
      m.mesh.position.set(Math.cos(a) * rad, t * height, Math.sin(a) * rad);
      m.mesh.rotation.y = elapsed * 3;
    });
  }

  return { group, x, baseY, z, height, radius, update };
}

// Floating 3D Autumn Chrysanthemum Sky Ring
function createChrysanthemumRing(x, y, z) {
  const group = new THREE.Group();
  group.position.set(x, y, z);

  const ringRadius = 3.5;
  const mainRing = new THREE.Mesh(
    new THREE.TorusGeometry(ringRadius, 0.2, 10, 32),
    stdMat(0xffbe0b, 0.28, 0.35, { emissive: 0xff9f1c, emissiveIntensity: 0.55 })
  );
  group.add(mainRing);

  const petalMat = stdMat(0xffd166, 0.35, 0.1, { emissive: 0xffb703, emissiveIntensity: 0.3 });
  const centerMat = stdMat(0xe85d04, 0.42);
  const leafMat = stdMat(0x2f855a, 0.6);

  // 10 golden chrysanthemum blossoms around the ring
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const flower = new THREE.Group();
    flower.position.set(Math.cos(a) * ringRadius, Math.sin(a) * ringRadius, 0);

    const core = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), centerMat);
    flower.add(core);
    for (let p = 0; p < 7; p++) {
      const pa = (p / 7) * Math.PI * 2;
      const pet = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.42, 5), petalMat);
      pet.position.set(Math.cos(pa) * 0.28, Math.sin(pa) * 0.28, 0.08);
      pet.rotation.z = pa - Math.PI / 2;
      flower.add(pet);
    }
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), leafMat);
    leaf.scale.set(1.5, 0.5, 0.4);
    leaf.position.set(Math.cos(a + 0.3) * 0.35, Math.sin(a + 0.3) * 0.35, -0.06);
    flower.add(leaf);
    group.add(flower);
  }

  // Translucent golden inner shimmer disc
  const shimmerMat = new THREE.MeshBasicMaterial({
    color: 0xffe599,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const shimmer = new THREE.Mesh(new THREE.CircleGeometry(ringRadius - 0.18, 28), shimmerMat);
  group.add(shimmer);

  return { group, mainRing, shimmer, x, y, z, cleared: false };
}

// Grand "九月初九" Golden Sky Arch
function createDoubleNinthArch(x, y, z) {
  const group = new THREE.Group();
  group.position.set(x, y, z);

  const vermilionMat = stdMat(0xc93b2b, 0.42, 0.12);
  const goldMat = stdMat(0xf4b942, 0.3, 0.38, { emissive: 0xd99b26, emissiveIntensity: 0.22 });
  const roofMat = stdMat(0x2a7b6f, 0.46, 0.18);
  const cloudMat = stdMat(0xfffdf8, 0.78);

  // Twin tall pillars standing on floating cloud bases
  [-5.6, 5.6].forEach((px) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.52, 9.6, 12), vermilionMat);
    pillar.position.set(px, 0, 0);
    group.add(pillar);

    const goldCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.55, 12), goldMat);
    goldCollar.position.set(px, 4.1, 0);
    group.add(goldCollar);

    // Puffy cloud pedestal beneath each pillar
    for (let c = 0; c < 3; c++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(1.5 - c * 0.22, 10, 8), cloudMat);
      puff.scale.set(1.3, 0.65, 1.1);
      puff.position.set(px + (c - 1) * 1.15, -5.0, (c % 2) * 0.5 - 0.25);
      group.add(puff);
    }

    // Hanging festive lantern
    const lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.62, 12, 10),
      stdMat(0xff6b35, 0.35, 0.1, { emissive: 0xff9f1c, emissiveIntensity: 0.65 })
    );
    lantern.scale.set(1, 1.25, 1);
    lantern.position.set(px * 0.76, 3.0, 0);
    group.add(lantern);
  });

  // Crossbeam & upturned golden roof
  const beam = new THREE.Mesh(new THREE.BoxGeometry(13.8, 1.15, 1.1), vermilionMat);
  beam.position.set(0, 4.7, 0);
  group.add(beam);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.68, 2.2), roofMat);
  roof.position.set(0, 5.65, 0);
  group.add(roof);

  const ridge = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.34, 0.65), goldMat);
  ridge.position.set(0, 6.1, 0);
  group.add(ridge);

  // "九月初九" Plaque facing approaching kite (+Z)
  const plaqueTex = createDoubleNinthPlaqueTexture();
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: plaqueTex,
    roughness: 0.35,
    metalness: 0.15,
    emissive: 0x552200,
    emissiveIntensity: 0.25
  });
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.15, 0.35), plaqueMat);
  plaque.position.set(0, 4.7, 0.62);
  group.add(plaque);

  // Glowing golden sky portal halo inside the arch
  const portalHalo = new THREE.Mesh(
    new THREE.TorusGeometry(4.4, 0.16, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.55 })
  );
  portalHalo.position.set(0, -0.3, 0);
  group.add(portalHalo);

  return { group, portalHalo, x, y, z, cleared: false };
}

// Traditional 3D Chinese Autumn Mountain Pavilion (Memorial or Summit Elder-Care)
function createChinesePavilion({ isSummit = false } = {}) {
  const group = new THREE.Group();
  const scale = isSummit ? 1.32 : 1.05;

  const stoneMat = stdMat(0xd9cfc1, 0.85);
  const redMat = stdMat(0xc93b2b, 0.42);
  const goldMat = stdMat(0xf4b942, 0.3, 0.38);
  const roofMat = stdMat(isSummit ? 0xd97724 : 0x2f7d6d, 0.48, 0.15);

  // Octagonal stone platform
  const base = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.7, 1.1, 8), stoneMat);
  base.position.y = 0.55;
  base.receiveShadow = true;
  group.add(base);

  // 6 Vermilion pillars
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 3.8, 10), redMat);
    col.position.set(Math.cos(a) * 3.1, 2.9, Math.sin(a) * 3.1);
    col.castShadow = true;
    group.add(col);
  }

  // Lower & Upper traditional pitched roofs
  const lowerRoof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 1.9, 8), roofMat);
  lowerRoof.position.y = 5.4;
  lowerRoof.castShadow = true;
  group.add(lowerRoof);

  if (isSummit) {
    const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.55, 8), roofMat);
    upperRoof.position.y = 6.95;
    group.add(upperRoof);
  }

  // Golden roof finial
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), goldMat);
  finial.position.y = isSummit ? 7.85 : 6.5;
  group.add(finial);

  // Stone table at center
  const table = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.72, 0.9, 12), stoneMat);
  table.position.set(0, 1.55, 0.2);
  group.add(table);

  let grandpa = null;
  if (isSummit) {
    // Warm ceramic teapot & steaming teacup on the table
    const teapot = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), stdMat(0xb5533c, 0.35));
    teapot.scale.set(1.1, 0.85, 1.1);
    teapot.position.set(-0.28, 2.22, 0.25);
    group.add(teapot);

    const teacup = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.2, 10), stdMat(0xfff8e7, 0.3));
    teacup.position.set(0.32, 2.12, 0.35);
    group.add(teacup);

    // Grandpa Panda waving warmly with golden spectacles!
    grandpa = create3DPanda({ isDrummer: false, headbandColor: 0xd97724, scale: 1.55 });
    if (grandpa.paddle) grandpa.paddle.visible = false;
    [-0.14, 0.14].forEach((gx) => {
      const lens = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 6, 16), goldMat);
      lens.position.set(gx, 0.04, 0.39);
      grandpa.head.add(lens);
    });
    // Warm elder-care shawl
    const shawl = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.1, 8, 16), stdMat(0xe07a38, 0.65));
    shawl.rotation.x = Math.PI / 2;
    shawl.position.y = 0.64;
    grandpa.group.add(shawl);

    grandpa.group.position.set(0, 1.12, -1.25);
    group.add(grandpa.group);
  } else {
    // Golden chrysanthemum offering bouquet on the Memorial Pavilion table
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.62, 10), stdMat(0x2f7d6d, 0.35));
    vase.position.set(0, 2.3, 0.2);
    group.add(vase);
    for (let f = 0; f < 5; f++) {
      const fa = (f / 5) * Math.PI * 2;
      const bloom = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 10, 8),
        stdMat(0xffbe0b, 0.38, 0.1, { emissive: 0xff9f1c, emissiveIntensity: 0.35 })
      );
      bloom.position.set(Math.cos(fa) * 0.28, 2.75 + (f % 2) * 0.14, 0.2 + Math.sin(fa) * 0.28);
      group.add(bloom);
    }
  }

  // Tall glowing sky beacon halo hovering above the pavilion so kids spot it from afar!
  const beaconMat = new THREE.MeshBasicMaterial({
    color: isSummit ? 0xffd166 : 0xffb703,
    transparent: true,
    opacity: 0.68
  });
  const beacon = new THREE.Mesh(new THREE.TorusGeometry(isSummit ? 4.8 : 3.8, 0.18, 8, 32), beaconMat);
  beacon.rotation.x = Math.PI / 2;
  beacon.position.y = isSummit ? 9.8 : 8.2;
  group.add(beacon);

  group.scale.setScalar(scale);
  return { group, beacon, grandpa };
}

// Autumn maple & pine tree helper
function createAutumnTree(type = 0) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 2.2, 7), stdMat(0x6e472b, 0.88));
  trunk.position.y = 1.1;
  g.add(trunk);

  const palette = [0xd9483b, 0xe87a24, 0xf4b942, 0x2f7d6d];
  const color = palette[type % palette.length];
  const mat = stdMat(color, 0.72);

  if (type % 4 === 3) {
    // Emerald autumn pine
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.75, 2.8, 7), mat);
    c1.position.y = 2.7;
    g.add(c1);
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.2, 7), mat);
    c2.position.y = 4.2;
    g.add(c2);
  } else {
    // Lush crimson/amber/gold autumn maple canopy
    const puff1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.55, 0), mat);
    puff1.position.set(0, 2.9, 0);
    puff1.scale.set(1.15, 0.85, 1.15);
    g.add(puff1);
    const puff2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 0), mat);
    puff2.position.set(0.85, 2.55, 0.45);
    g.add(puff2);
  }
  return g;
}

export function mountChungYeung3D(containerEl, gameDef, onCompleteCallback) {
  const shell = create3DStageShell(containerEl, gameDef, onCompleteCallback, {
    skyColor: 0xf4c98e,
    fogColor: 0xf6d7a7,
    fogNear: 58,
    fogFar: 255,
    hemiSky: 0xfff8e6,
    hemiGround: 0xb86234,
    hemiIntensity: 1.12,
    sunColor: 0xffe4a8,
    sunIntensity: 1.42,
    sunPos: [34, 48, 28]
  });

  const { scene, camera, webglHost, floatingTagsEl, topLeftEl, bottomAreaEl } = shell;
  camera.far = 380;
  camera.updateProjectionMatrix();

  // Map questions by ID for clean assessment logging
  const qById = new Map();
  (gameDef.questions || []).forEach((q) => qById.set(q.id, q));
  function getQuestion(id, fallbackStamp, fallbackConcept) {
    return qById.get(id) || { id, stamp: fallbackStamp, concept: fallbackConcept };
  }

  // === BUILD SUNLIT 3D HONG KONG AUTUMN MOUNTAIN VALLEY ===
  const valleyGeo = new THREE.PlaneGeometry(148, 340, 44, 78);
  valleyGeo.rotateX(-Math.PI / 2);
  const posAttr = valleyGeo.attributes.position;
  const colors = [];
  const colLow = new THREE.Color(0x4a8c67);     // Emerald valley floor
  const colMid = new THREE.Color(0xc98842);     // Warm amber hillside
  const colHigh = new THREE.Color(0xb85935);    // Terracotta mountain ridge
  const colPeak = new THREE.Color(0xe6b566);    // Sunlit golden crest
  const tmpCol = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i) - 135;
    posAttr.setZ(i, vz);
    const vy = terrainHeight(vx, vz);
    posAttr.setY(i, vy);

    if (vy < 7) {
      tmpCol.copy(colLow).lerp(colMid, vy / 7);
    } else if (vy < 18) {
      tmpCol.copy(colMid).lerp(colHigh, (vy - 7) / 11);
    } else {
      tmpCol.copy(colHigh).lerp(colPeak, Math.min(1, (vy - 18) / 14));
    }
    colors.push(tmpCol.r, tmpCol.g, tmpCol.b);
  }
  valleyGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  valleyGeo.computeVertexNormals();

  const valleyMesh = new THREE.Mesh(
    valleyGeo,
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.88,
      metalness: 0.02,
      flatShading: true
    })
  );
  valleyMesh.receiveShadow = true;
  scene.add(valleyMesh);

  // Warm sunlit autumn sun disc in the distant sky
  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(12, 18, 16),
    new THREE.MeshBasicMaterial({ color: 0xfff0b5 })
  );
  sunDisc.position.set(42, 62, -295);
  scene.add(sunDisc);

  // Autumn maple & pine trees along valley slopes (deterministic placement)
  for (let i = 0; i < 68; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const tz = 8 - i * 4.1;
    const tx = side * (13.5 + ((i * 7) % 19));
    // Keep clear around Memorial Pavilion (10, -202) and Summit (0, -252)
    if (Math.hypot(tx - 10, tz + 202) < 9 || Math.hypot(tx, tz + 252) < 12) continue;
    const ty = terrainHeight(tx, tz);
    const tree = createAutumnTree(i);
    tree.position.set(tx, ty - 0.3, tz);
    const sc = 0.85 + ((i * 11) % 6) * 0.12;
    tree.scale.setScalar(sc);
    tree.rotation.y = i * 1.1;
    scene.add(tree);
  }

  // Drifting puffy 3D autumn clouds
  const clouds = [];
  const cloudMat = stdMat(0xfffdf8, 0.78);
  for (let i = 0; i < 24; i++) {
    const cg = new THREE.Group();
    const main = new THREE.Mesh(new THREE.SphereGeometry(2.8 + (i % 3) * 0.8, 10, 8), cloudMat);
    main.scale.set(1.6, 0.52, 1.1);
    cg.add(main);
    const sidePuff = new THREE.Mesh(new THREE.SphereGeometry(2.1, 10, 8), cloudMat);
    sidePuff.scale.set(1.3, 0.55, 1.0);
    sidePuff.position.set(2.4, -0.25, 0.4);
    cg.add(sidePuff);
    const cx = ((i * 19) % 72) - 36;
    const cy = 24 + (i % 5) * 4.2;
    const cz = -15 - i * 11.5;
    cg.position.set(cx, cy, cz);
    scene.add(cg);
    clouds.push({ group: cg, speed: 0.45 + (i % 4) * 0.2 });
  }

  // Launch ridge Little Panda holding the kite reel
  const launchY = terrainHeight(0, 6);
  const littlePanda = create3DPanda({ isDrummer: false, headbandColor: 0xd9483b, scale: 1.35 });
  if (littlePanda.paddle) littlePanda.paddle.visible = false;
  littlePanda.group.position.set(-1.2, launchY + 0.1, 6);
  littlePanda.group.rotation.y = Math.PI;
  scene.add(littlePanda.group);

  // === GOLDEN THERMAL UPDRAFT COLUMNS ===
  const thermalSpecs = [
    { x: 0, z: -34, h: 24, r: 5.2 },
    { x: -10, z: -60, h: 25, r: 4.8 },
    { x: 9, z: -84, h: 25, r: 4.8 },
    { x: -7, z: -110, h: 26, r: 4.8 },
    { x: 2, z: -138, h: 28, r: 5.2 },
    { x: -12, z: -176, h: 28, r: 4.8 },
    { x: 8, z: -186, h: 28, r: 5.0 },
    { x: -5, z: -226, h: 32, r: 5.4 },
    { x: 6, z: -236, h: 32, r: 5.2 }
  ];
  const thermals = thermalSpecs.map((sp) => {
    const by = terrainHeight(sp.x, sp.z);
    const col = createThermalColumn(sp.x, by, sp.z, sp.h, sp.r);
    scene.add(col.group);
    return col;
  });

  // === 5 SKY & ALTITUDE EXPLORATION MILESTONES ===
  // Milestone 2: 3 Floating Autumn Chrysanthemum Rings
  const flowerRings = [
    createChrysanthemumRing(-6.5, terrainHeight(-6.5, -72) + 10.5, -72),
    createChrysanthemumRing(6.5, terrainHeight(6.5, -98) + 12.0, -98),
    createChrysanthemumRing(-2.5, terrainHeight(-2.5, -124) + 13.5, -124)
  ];
  flowerRings.forEach((fr) => scene.add(fr.group));

  // Milestone 3: "九月初九" Golden Sky Arch
  const archY = terrainHeight(0, -158) + 14.5;
  const doubleNinthArch = createDoubleNinthArch(0, archY, -158);
  scene.add(doubleNinthArch.group);

  // Milestone 4: Autumn Ancestor Memorial Pavilion
  const memX = 10;
  const memZ = -202;
  const memGroundY = terrainHeight(memX, memZ);
  const memorialPavilion = createChinesePavilion({ isSummit: false });
  memorialPavilion.group.position.set(memX, memGroundY - 0.15, memZ);
  scene.add(memorialPavilion.group);

  // Milestone 5: Summit Elder-Care Pavilion with Grandpa Panda
  const summitX = 0;
  const summitZ = -252;
  const summitGroundY = terrainHeight(summitX, summitZ);
  const summitPavilion = createChinesePavilion({ isSummit: true });
  summitPavilion.group.position.set(summitX, summitGroundY - 0.15, summitZ);
  scene.add(summitPavilion.group);

  // === PLAYER 3D SWALLOW KITE & DYNAMIC TAUT KITE STRING ===
  const kite = createSwallowKite();
  kite.group.scale.setScalar(1.25);
  scene.add(kite.group);

  const STRING_POINTS = 18;
  const stringPositions = new Float32Array(STRING_POINTS * 3);
  const stringGeo = new THREE.BufferGeometry();
  stringGeo.setAttribute('position', new THREE.BufferAttribute(stringPositions, 3));
  const kiteString = new THREE.Line(
    stringGeo,
    new THREE.LineBasicMaterial({ color: 0xfff8e7, transparent: true, opacity: 0.72 })
  );
  scene.add(kiteString);

  // === FLIGHT PHYSICS & MILESTONE STATE ===
  let elapsed = 0;
  let stage = 'fly'; // 'fly' | 'victory'
  let milestoneStartMs = performance.now();

  let kiteX = 0;
  let kiteY = launchY + 7.2;
  let kiteZ = -2;
  let vx = 0;
  let vy = 0.6;
  let forwardSpeed = 14.5;
  let bankAngle = 0;
  let pitchAngle = 0.08;
  let inThermal = false;
  let thermalSoundCooldown = 0;

  // Controls state
  const keys = { left: false, right: false, climb: false, dive: false };
  let btnLeftHeld = false;
  let btnRightHeld = false;
  let btnClimbHeld = false;
  let pointerClimbHeld = false;
  let pointerSteerActive = false;
  let pointerSteerTarget = 0;

  // Milestone flags
  const done = {
    thermal: false,   // cy-1
    flowers: false,   // cy-5
    arch: false,      // cy-3
    memorial: false,  // cy-4
    summit: false     // cy-2
  };
  let flowersCleared = 0;

  function unlockMilestone(key, questionId, fallbackStamp, fallbackConcept, toastBi, speechBi, speakerBi) {
    if (done[key]) return;
    done[key] = true;
    const q = getQuestion(questionId, fallbackStamp, fallbackConcept);
    const now = performance.now();
    const responseMs = Math.max(500, now - milestoneStartMs);
    milestoneStartMs = now;

    shell.logAndUnlock({
      questionId: q.id,
      concept: q.concept,
      stamp: q.stamp,
      correct: true,
      responseMs,
      hadMistake: false
    });

    Audio.playCorrect();
    shell.showToast(`✨ ${L(toastBi)}`, true, 3.6);
    shell.setSpeech(speechBi, speakerBi || COPY.speakerGrandpa);
    updateObjectiveHud();
    checkAllComplete();
  }

  function checkAllComplete() {
    if (stage === 'victory') return;
    if (done.thermal && done.flowers && done.arch && done.memorial && done.summit) {
      stage = 'victory';
      Audio.playGong();
      // Golden autumn sunset transition!
      scene.background = new THREE.Color(0xf29f58);
      scene.fog = new THREE.Fog(0xf4b270, 55, 250);

      // Festive celebratory bursts around Grandpa Panda & Summit Pavilion
      [0xffd166, 0xff6b35, 0xf4a261, 0xfff3b0].forEach((c, idx) => {
        shell.spawnBurst(
          new THREE.Vector3(summitX + (idx - 1.5) * 3.5, summitGroundY + 9.5, summitZ),
          c,
          24,
          7.0,
          5.5
        );
      });
      shell.finishGame(COPY.victoryBanner, 2400);
    }
  }

  // === BUILD PERMANENT HUD (NEVER RECREATED ON CLICK, UPDATED IN-PLACE) ===
  topLeftEl.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <div class="db3d-act-pill" id="cyAltPill">🪁 高度 8m</div>
      <div class="db3d-act-pill" id="cyWindPill" style="background:rgba(47,125,109,0.85);">🌬️ 秋風滑翔</div>
    </div>
    <div class="db3d-goal-chip" id="cyObjChip" style="width:fit-content;"></div>
  `;
  const altPillEl = topLeftEl.querySelector('#cyAltPill');
  const windPillEl = topLeftEl.querySelector('#cyWindPill');
  const objChipEl = topLeftEl.querySelector('#cyObjChip');

  // Floating 3D waypoint tag (updated in-place)
  floatingTagsEl.innerHTML = `
    <div class="db3d-prop-tag" id="cyWaypointTag" style="pointer-events:none;display:none;">
      <span id="cyWaypointText"></span>
    </div>
  `;
  const waypointTagEl = floatingTagsEl.querySelector('#cyWaypointTag');
  const waypointTextEl = floatingTagsEl.querySelector('#cyWaypointText');

  // Permanent bottom flight controls
  bottomAreaEl.innerHTML = `
    <div class="db3d-river-controls">
      <div class="db3d-steer-pad">
        <button type="button" class="db3d-steer-btn" id="cyLeftBtn" aria-label="Left">◀</button>
        <button type="button" class="db3d-steer-btn" id="cyRightBtn" aria-label="Right">▶</button>
      </div>
      <button type="button" class="db3d-zongzi-skill-btn ready" id="cyPullBtn" style="display:flex;flex-direction:column;align-items:center;line-height:1.2;padding:10px 22px;">
        <span id="cyPullBtnTitle"></span>
        <span id="cyPullBtnSub" style="font-size:0.72rem;font-weight:700;opacity:0.92;"></span>
      </button>
    </div>
  `;
  const leftBtn = bottomAreaEl.querySelector('#cyLeftBtn');
  const rightBtn = bottomAreaEl.querySelector('#cyRightBtn');
  const pullBtn = bottomAreaEl.querySelector('#cyPullBtn');
  const pullBtnTitleEl = bottomAreaEl.querySelector('#cyPullBtnTitle');
  const pullBtnSubEl = bottomAreaEl.querySelector('#cyPullBtnSub');

  function syncControlLabels() {
    if (pullBtnTitleEl) pullBtnTitleEl.textContent = C('pullBtn');
    if (pullBtnSubEl) pullBtnSubEl.textContent = C('pullSub');
  }

  function getNextWaypoint() {
    if (!done.thermal) {
      const t0 = thermals[0];
      return { pos: new THREE.Vector3(t0.x, t0.baseY + 11, t0.z), label: C('tagThermal') };
    }
    if (!done.flowers) {
      const nextRing = flowerRings.find((r) => !r.cleared);
      if (nextRing) {
        return {
          pos: new THREE.Vector3(nextRing.x, nextRing.y + 4.4, nextRing.z),
          label: `${C('tagFlower')} (${flowersCleared}/3)`
        };
      }
    }
    if (!done.arch) {
      return { pos: new THREE.Vector3(doubleNinthArch.x, doubleNinthArch.y + 7.2, doubleNinthArch.z), label: C('tagArch') };
    }
    if (!done.memorial) {
      return { pos: new THREE.Vector3(memX, memGroundY + 11.2, memZ), label: C('tagMemorial') };
    }
    if (!done.summit) {
      return { pos: new THREE.Vector3(summitX, summitGroundY + 14.5, summitZ), label: C('tagSummit') };
    }
    return null;
  }

  function updateObjectiveHud() {
    if (!objChipEl) return;
    if (!done.thermal) {
      objChipEl.textContent = `⛰️ ${C('objThermal')}`;
    } else if (!done.flowers) {
      objChipEl.textContent = `🌻 ${C('objFlowers')} (${flowersCleared}/3)`;
    } else if (!done.arch) {
      objChipEl.textContent = `📅 ${C('objArch')}`;
    } else if (!done.memorial) {
      objChipEl.textContent = `🌼 ${C('objMemorial')}`;
    } else if (!done.summit) {
      objChipEl.textContent = `🤝 ${C('objSummit')}`;
    } else {
      objChipEl.textContent = `✨ ${C('objDone')}`;
      objChipEl.classList.add('done');
    }
  }

  // Bind holdable bottom control buttons
  function bindHoldButton(btn, onChange) {
    if (!btn) return;
    const down = (e) => {
      e.preventDefault();
      e.stopPropagation();
      onChange(true);
    };
    const up = (e) => {
      e.preventDefault();
      onChange(false);
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointerleave', up);
    btn.addEventListener('pointercancel', up);
  }

  bindHoldButton(leftBtn, (v) => { btnLeftHeld = v; if (v) pointerSteerActive = false; });
  bindHoldButton(rightBtn, (v) => { btnRightHeld = v; if (v) pointerSteerActive = false; });
  bindHoldButton(pullBtn, (v) => { btnClimbHeld = v; });

  // Canvas pointer & keyboard listeners
  function onCanvasPointerDown(e) {
    pointerClimbHeld = true;
    shell.updatePointerNDC(e);
    pointerSteerActive = true;
    pointerSteerTarget = shell.pointerNDC.x * 24;
  }
  function onWindowPointerMove(e) {
    if (stage !== 'fly') return;
    const rect = webglHost.getBoundingClientRect();
    if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
      shell.updatePointerNDC(e);
      if (pointerClimbHeld) {
        pointerSteerActive = true;
        pointerSteerTarget = shell.pointerNDC.x * 24;
      }
    }
  }
  function onWindowPointerUp() {
    pointerClimbHeld = false;
  }
  function onKeyDown(e) {
    if (shell.isDestroyed) return;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
      e.preventDefault();
    }
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      keys.left = true;
      pointerSteerActive = false;
    }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      keys.right = true;
      pointerSteerActive = false;
    }
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
      keys.climb = true;
    }
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      keys.dive = true;
    }
  }
  function onKeyUp(e) {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') keys.climb = false;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.dive = false;
  }

  webglHost.addEventListener('pointerdown', onCanvasPointerDown);
  window.addEventListener('pointermove', onWindowPointerMove);
  window.addEventListener('pointerup', onWindowPointerUp);
  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);

  // Initialize HUD & greeting
  syncControlLabels();
  updateObjectiveHud();
  shell.setSpeech(COPY.introSpeech, COPY.speakerLittlePanda);

  // Update taut kite string catenary curve
  function updateKiteString() {
    // Anchor gently behind & below on the mountain ridge so the string stays taut & scenic
    const anchorZ = Math.min(6, kiteZ + 22);
    const anchorX = anchorZ >= 5.5 ? -1.2 : kiteX * 0.35;
    const anchorY = terrainHeight(anchorX, anchorZ) + 1.3;

    const startX = kiteX;
    const startY = kiteY - 0.12;
    const startZ = kiteZ + 0.15;

    for (let i = 0; i < STRING_POINTS; i++) {
      const t = i / (STRING_POINTS - 1);
      const sx = startX + (anchorX - startX) * t;
      const sz = startZ + (anchorZ - startZ) * t;
      // Gentle catenary sag (tighter when pulling line!)
      const isPulling = keys.climb || btnClimbHeld || pointerClimbHeld;
      const sag = Math.sin(t * Math.PI) * (isPulling ? 1.1 : 2.3);
      const sy = startY + (anchorY - startY) * t - sag;
      stringPositions[i * 3] = sx;
      stringPositions[i * 3 + 1] = sy;
      stringPositions[i * 3 + 2] = sz;
    }
    stringGeo.attributes.position.needsUpdate = true;
  }

  // === MAIN 3D ANIMATION & GLIDER PHYSICS LOOP ===
  shell.startLoop((dt) => {
    elapsed += dt;
    if (thermalSoundCooldown > 0) thermalSoundCooldown = Math.max(0, thermalSoundCooldown - dt);

    // Animate drifting clouds
    clouds.forEach((c) => {
      c.group.position.x += c.speed * dt;
      if (c.group.position.x > 46) c.group.position.x = -46;
    });

    // Animate thermal updraft columns
    thermals.forEach((col) => col.update(elapsed));

    // Animate chrysanthemum rings, arch halo, and pavilion beacons
    flowerRings.forEach((fr, idx) => {
      if (!fr.cleared) {
        fr.group.rotation.z = Math.sin(elapsed * 1.4 + idx) * 0.18;
        fr.group.position.y = fr.y + Math.sin(elapsed * 2.1 + idx) * 0.45;
      }
    });
    if (!doubleNinthArch.cleared) {
      doubleNinthArch.portalHalo.rotation.z = elapsed * 1.2;
    }
    memorialPavilion.beacon.rotation.z = elapsed * 1.4;
    memorialPavilion.beacon.position.y = 8.2 + Math.sin(elapsed * 2.5) * 0.4;
    summitPavilion.beacon.rotation.z = -elapsed * 1.4;
    summitPavilion.beacon.position.y = 9.8 + Math.sin(elapsed * 2.5) * 0.45;

    // Animate Little Panda & Grandpa Panda waving!
    littlePanda.rightArm.rotation.z = -0.8 + Math.sin(elapsed * 4.2) * 0.35;
    if (summitPavilion.grandpa) {
      summitPavilion.grandpa.rightArm.rotation.z = -1.25 + Math.sin(elapsed * 5.2) * 0.42;
      summitPavilion.grandpa.head.rotation.z = Math.sin(elapsed * 2.2) * 0.1;
    }

    if (stage === 'fly') {
      const isClimbing = keys.climb || btnClimbHeld || pointerClimbHeld;
      const isDiving = keys.dive && !isClimbing;

      // Horizontal steering (-1 left, +1 right)
      let steerInput = 0;
      if (keys.left || btnLeftHeld) steerInput -= 1;
      if (keys.right || btnRightHeld) steerInput += 1;
      if (steerInput === 0 && pointerSteerActive) {
        const diff = pointerSteerTarget - kiteX;
        steerInput = Math.max(-1, Math.min(1, diff * 0.14));
      }

      // Check if inside any Golden Thermal Updraft Column
      inThermal = false;
      for (const col of thermals) {
        const distXZ = Math.hypot(kiteX - col.x, kiteZ - col.z);
        if (distXZ < col.radius + 2.0 && kiteY >= col.baseY - 1 && kiteY <= col.baseY + col.height + 5) {
          inThermal = true;
          break;
        }
      }

      // Real 3D gliding flight physics
      const targetVx = steerInput * 14.5;
      vx += (targetVx - vx) * Math.min(1, dt * 5.8);
      kiteX = Math.max(-28, Math.min(28, kiteX + vx * dt));

      let targetVy = -2.25; // Gentle smooth downward glide on release
      if (isClimbing) targetVy = 6.2; // Pull string to pitch nose up & climb!
      else if (isDiving) targetVy = -5.6;

      if (inThermal) {
        targetVy = Math.max(targetVy + 5.8, 9.2);
        if (thermalSoundCooldown <= 0) {
          Audio.playLaunch();
          thermalSoundCooldown = 1.15;
          shell.spawnBurst(new THREE.Vector3(kiteX, kiteY - 0.5, kiteZ), 0xffd166, 10, 4.2, 5.5);
        }
      }

      vy += (targetVy - vy) * Math.min(1, dt * 4.5);
      kiteY += vy * dt;

      // Soft terrain floor cushion & sky ceiling
      const floorY = terrainHeight(kiteX, kiteZ) + 2.4;
      if (kiteY < floorY) {
        kiteY = floorY;
        if (vy < 0) vy = 0.8;
      }
      if (kiteY > 44) {
        kiteY = 44;
        if (vy > 0) vy = 0;
      }

      // Forward airspeed (slightly faster in gentle glide, steady in climb)
      const targetForward = isClimbing ? 13.8 : inThermal ? 16.5 : 15.6;
      forwardSpeed += (targetForward - forwardSpeed) * Math.min(1, dt * 3.5);
      kiteZ -= forwardSpeed * dt;

      // Graceful autumn wind valley loop if player flies past summit with milestones remaining
      if (kiteZ < -278) {
        kiteZ = 2;
        kiteX = 0;
        kiteY = terrainHeight(0, 2) + 8.5;
        Audio.playLaunch();
        shell.showToast(`🌬️ ${C('loopNotice')}`, true, 3.2);
      }

      // Smooth 3D bank & pitch attitude
      const targetBank = -vx * 0.048;
      bankAngle += (targetBank - bankAngle) * Math.min(1, dt * 7);
      const targetPitch = Math.max(-0.38, Math.min(0.46, vy * 0.048));
      pitchAngle += (targetPitch - pitchAngle) * Math.min(1, dt * 6);

      kite.group.position.set(kiteX, kiteY, kiteZ);
      kite.group.rotation.set(pitchAngle, -vx * 0.015, bankAngle);
      kite.updateRibbons(elapsed, bankAngle, vy);
      updateKiteString();

      // === CHECK 5 SKY & ALTITUDE MILESTONES (GENEROUS 3D TRIGGER RADII >= 4.5) ===
      // 1. Catch a Golden Thermal Updraft & Soar High (cy-1)
      if (!done.thermal && inThermal && kiteY >= 12.5) {
        shell.spawnBurst(new THREE.Vector3(kiteX, kiteY, kiteZ), 0xffd166, 22, 6, 5);
        unlockMilestone(
          'thermal',
          'cy-1',
          '⛰️',
          { zh: '重陽登高習俗', en: 'Autumn Hiking Custom' },
          COPY.msgThermal,
          COPY.msgThermal,
          COPY.speakerLittlePanda
        );
      }

      // 2. Glide through 3 Floating Autumn Chrysanthemum Rings (cy-5)
      if (!done.flowers) {
        flowerRings.forEach((fr) => {
          if (fr.cleared) return;
          const dist = Math.hypot(kiteX - fr.x, kiteY - fr.group.position.y, kiteZ - fr.z);
          if (dist < 4.9) {
            fr.cleared = true;
            fr.shimmer.visible = false;
            fr.mainRing.scale.setScalar(1.18);
            flowersCleared += 1;
            Audio.playCollect();
            shell.spawnBurst(new THREE.Vector3(fr.x, fr.y, fr.z), 0xffbe0b, 20, 5.8, 4.5);
            updateObjectiveHud();
            if (flowersCleared >= 3) {
              unlockMilestone(
                'flowers',
                'cy-5',
                '🌻',
                { zh: '應節花卉：菊花', en: 'Autumn Chrysanthemums' },
                COPY.msgFlowers,
                COPY.msgFlowers,
                COPY.speakerLittlePanda
              );
            } else {
              shell.showToast(`🌻 ${C('msgFlowerStep')} (${flowersCleared}/3)`, true, 2.2);
            }
          }
        });
      }

      // 3. Fly through the "九月初九" Golden Sky Arch (cy-3)
      if (!done.arch) {
        const dz = Math.abs(kiteZ - doubleNinthArch.z);
        const dx = Math.abs(kiteX - doubleNinthArch.x);
        const dy = Math.abs(kiteY - doubleNinthArch.y);
        if (dz < 4.5 && dx < 6.4 && dy < 6.2) {
          doubleNinthArch.cleared = true;
          doubleNinthArch.portalHalo.visible = false;
          shell.spawnBurst(new THREE.Vector3(doubleNinthArch.x, doubleNinthArch.y, doubleNinthArch.z), 0xffd166, 24, 6.5, 5);
          unlockMilestone(
            'arch',
            'cy-3',
            '📅',
            { zh: '重陽農曆日期', en: 'Double Ninth Date' },
            COPY.msgArch,
            COPY.msgArch,
            COPY.speakerGrandpa
          );
        }
      }

      // 4. Circle past the Autumn Ancestor Memorial Pavilion (cy-4)
      if (!done.memorial) {
        const distMem = Math.hypot(kiteX - memX, kiteY - (memGroundY + 7.2), kiteZ - memZ);
        if (distMem < 9.5) {
          memorialPavilion.beacon.visible = false;
          shell.spawnBurst(new THREE.Vector3(memX, memGroundY + 7.5, memZ), 0xffb703, 22, 6, 5);
          unlockMilestone(
            'memorial',
            'cy-4',
            '🌼',
            { zh: '重陽祭祖傳統', en: 'Autumn Ancestor Tribute' },
            COPY.msgMemorial,
            COPY.msgMemorial,
            COPY.speakerGrandpa
          );
        }
      }

      // 5. Reach the Summit Elder-Care Pavilion where Grandpa Panda waves with warm tea (cy-2)
      if (!done.summit) {
        const distSum = Math.hypot(kiteX - summitX, kiteY - (summitGroundY + 8.5), kiteZ - summitZ);
        if (distSum < 11.5) {
          summitPavilion.beacon.visible = false;
          shell.spawnBurst(new THREE.Vector3(summitX, summitGroundY + 9, summitZ), 0xffd166, 26, 6.5, 5.5);
          const othersDone = done.thermal && done.flowers && done.arch && done.memorial;
          unlockMilestone(
            'summit',
            'cy-2',
            '🤝',
            { zh: '敬老與關懷長者', en: 'Caring for Elders' },
            COPY.msgSummit,
            othersDone ? COPY.msgSummit : COPY.msgSummitNeedMore,
            COPY.speakerGrandpa
          );
        }
      }

      // Smooth chase camera behind the kite
      const camTargetPos = new THREE.Vector3(kiteX * 0.72, kiteY + 3.4, kiteZ + 11.8);
      camera.position.lerp(camTargetPos, Math.min(1, dt * 5.2));
      camera.lookAt(kiteX * 0.85, kiteY + 0.6, kiteZ - 18);

      // Update live Altitude & Wind pills in-place
      const altMeters = Math.max(1, Math.round(kiteY));
      if (altPillEl) altPillEl.textContent = `🪁 ${C('altitude')} ${altMeters}m`;
      if (windPillEl) {
        if (inThermal) {
          windPillEl.textContent = `✨ ${C('windThermal')}`;
          windPillEl.style.background = 'rgba(217, 119, 36, 0.92)';
        } else if (isClimbing) {
          windPillEl.textContent = `⬆️ ${C('windClimb')}`;
          windPillEl.style.background = 'rgba(47, 125, 109, 0.9)';
        } else {
          windPillEl.textContent = `🌬️ ${C('windGlide')}`;
          windPillEl.style.background = 'rgba(28, 36, 32, 0.78)';
        }
      }

      // Project next milestone floating 3D waypoint tag
      const wp = getNextWaypoint();
      if (wp && waypointTagEl && waypointTextEl) {
        const projected = wp.pos.clone().project(camera);
        if (projected.z < 1) {
          const sc = shell.projectToScreen(wp.pos);
          const rect = webglHost.getBoundingClientRect();
          const clampedX = Math.max(85, Math.min((rect.width || 960) - 85, sc.x));
          const clampedY = Math.max(66, Math.min((rect.height || 540) - 96, sc.y));
          const distM = Math.max(1, Math.round(Math.hypot(wp.pos.x - kiteX, wp.pos.z - kiteZ)));
          waypointTagEl.style.display = 'inline-flex';
          waypointTagEl.style.left = `${clampedX.toFixed(1)}px`;
          waypointTagEl.style.top = `${clampedY.toFixed(1)}px`;
          waypointTextEl.textContent = `📍 ${wp.label} · ${distM}m`;
        } else {
          waypointTagEl.style.display = 'none';
        }
      } else if (waypointTagEl) {
        waypointTagEl.style.display = 'none';
      }
    } else if (stage === 'victory') {
      // Celebratory golden autumn sunset orbit around Grandpa Panda & circling Swallow Kite
      const orbitR = 14.5;
      const kAng = elapsed * 1.1;
      kite.group.position.set(
        summitX + Math.cos(kAng) * 7.5,
        summitGroundY + 11.5 + Math.sin(elapsed * 2.2) * 0.8,
        summitZ + Math.sin(kAng) * 7.5
      );
      kite.group.rotation.set(0.12, -kAng, 0.28);
      kite.updateRibbons(elapsed, 0.28, 0.5);
      kiteString.visible = false;

      camera.position.set(
        summitX + Math.sin(elapsed * 0.55) * orbitR,
        summitGroundY + 9.2,
        summitZ + Math.cos(elapsed * 0.55) * orbitR
      );
      camera.lookAt(summitX, summitGroundY + 5.5, summitZ);
    }
  });

  return {
    refreshLanguage() {
      shell.renderStampsBar();
      syncControlLabels();
      updateObjectiveHud();
      if (stage === 'fly') {
        shell.setSpeech(COPY.introSpeech, COPY.speakerLittlePanda);
      }
    },
    destroy() {
      shell.destroy(() => {
        webglHost.removeEventListener('pointerdown', onCanvasPointerDown);
        window.removeEventListener('pointermove', onWindowPointerMove);
        window.removeEventListener('pointerup', onWindowPointerUp);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
      });
    }
  };
}
