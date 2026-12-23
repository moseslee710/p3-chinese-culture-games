// Flagship Zero-Quiz 3D Game 4: 清明節 — 熊貓 3D 春山修葺與家族傳承樹
// Tactile PowerWash / Gardening Simulator-style 3D Memorial Restoration & Spring Hillside Game
// 5 Direct 3D Interaction Phases:
//   Phase 1 (cm-1): 親手除草 — Click or drag across 8 3D weed clumps
//   Phase 2 (cm-2): 擦亮石碑 — Scrub/drag or click 6 moss & dust patches on the granite stele
//   Phase 3 (cm-5): 澆水獻鮮花 — Water 4 dry soil beds to sprout golden chrysanthemums & white lilies
//   Phase 4 (cm-4): 春山踏青尋蝶 — Tap 4 fluttering 3D spring butterflies around the terrace
//   Phase 5 (cm-3): 點亮家族傳承樹 — Hang 3 wooden ancestral story plaques to bloom the Family Tree

import { THREE, stdMat, create3DStageShell } from './shared3D.js';
import { create3DPanda } from './dragonBoat3D/models.js';
import { L, getLang } from '../i18n.js';
import * as Audio from '../audio.js';

const SPEAKER = { zh: '熊貓園丁', en: 'Gardener Panda' };

const PHASES = [
  {
    key: 'weeds',
    questionId: 'cm-1',
    fallbackStamp: '🌿',
    fallbackConcept: { zh: '清明掃墓習俗', en: 'Tomb Sweeping Custom' },
    total: 8,
    icon: '🌿',
    title: { zh: '親手除草', en: 'Clear Overgrown Weeds' },
    tool: { zh: '除草小鐮刀｜點擊或拖曳拔除雜草', en: 'Garden Shears · Click or drag across weeds' },
    speech: {
      zh: '清明時節來到先人墓園，四周長滿雜草。請點擊或拖曳拔除這 8 叢雜草吧！',
      en: 'Wild weeds have grown around the memorial terrace. Click or drag across all 8 weed clumps to clear them!'
    },
    completeToast: {
      zh: '✨ 雜草清理乾淨了！清明掃墓能讓先人安息之處整潔莊重。',
      en: '✨ All weeds cleared! Tending the site keeps it neat and respectful.'
    },
    camPos: new THREE.Vector3(-0.4, 5.4, 9.6),
    camLook: new THREE.Vector3(0.0, 1.2, 0.3)
  },
  {
    key: 'moss',
    questionId: 'cm-2',
    fallbackStamp: '🏮',
    fallbackConcept: { zh: '慎終追遠精神', en: 'Honoring Our Roots' },
    total: 6,
    icon: '🧽',
    title: { zh: '擦亮石碑', en: 'Polish the Memorial Stele' },
    tool: { zh: '溫水潔淨海綿｜拖曳擦拭或點擊苔蘚灰塵', en: 'Soft Sponge · Scrub or click moss patches' },
    speech: {
      zh: '石碑沾滿了青苔與塵土。請在石碑上來回拖曳擦拭，讓「慎終追遠」四字重現光彩！',
      en: 'The granite stele is covered in moss and dust. Scrub or click all 6 patches to reveal its golden inscription!'
    },
    completeToast: {
      zh: '✨ 石碑煥然一新！「慎終追遠」提醒我們懷念先人、飲水思源。',
      en: '✨ The stele shines again! Honoring our roots keeps gratitude alive.'
    },
    camPos: new THREE.Vector3(0.0, 3.05, 3.85),
    camLook: new THREE.Vector3(0.0, 2.25, -1.6)
  },
  {
    key: 'flowers',
    questionId: 'cm-5',
    fallbackStamp: '🌼',
    fallbackConcept: { zh: '環保文明祭祀', en: 'Respectful Eco Offerings' },
    total: 4,
    icon: '💧',
    title: { zh: '澆水獻鮮花', en: 'Water & Bloom Eco Flowers' },
    tool: { zh: '清泉灑水壺｜點擊或拖曳澆灌 4 處乾燥花圃', en: 'Watering Can · Click or drag over 4 dry beds' },
    speech: {
      zh: '現代提倡環保文明祭祀，以鮮花寄託哀思又能預防山火。請為 4 處花圃澆水，讓菊花與百合盛開！',
      en: 'Eco-friendly flowers honor ancestors while protecting green hills. Water all 4 dry soil beds to bloom chrysanthemums and lilies!'
    },
    completeToast: {
      zh: '✨ 鮮花盛放清香四溢！以鮮花祭祖既莊重又愛護大自然。',
      en: '✨ Fresh flowers in full bloom! Respectful, fragrant, and eco-friendly.'
    },
    camPos: new THREE.Vector3(-0.3, 4.9, 8.6),
    camLook: new THREE.Vector3(0.0, 1.0, 0.8)
  },
  {
    key: 'butterflies',
    questionId: 'cm-4',
    fallbackStamp: '🌱',
    fallbackConcept: { zh: '清明春季踏青', en: 'Spring Season & Nature' },
    total: 4,
    icon: '🦋',
    title: { zh: '春山踏青尋蝶', en: 'Spring Hillside Butterflies' },
    tool: { zh: '春日踏青賞景｜輕點飛舞的 4 隻春蝶', en: 'Spring Nature Walk · Tap all 4 glowing butterflies' },
    speech: {
      zh: '四月清明草木欣欣向榮，鮮花引來美麗的春蝶！輕點這 4 隻蝴蝶，一同感受春日踏青的生機吧！',
      en: 'Springtime is full of life! Fresh blooms attracted 4 glowing butterflies—tap them to enjoy our spring hillside walk!'
    },
    completeToast: {
      zh: '✨ 春風和煦、蝶舞花間！古人在清明掃墓後也會順道欣賞春景「踏青」。',
      en: '✨ Gentle spring breeze and dancing butterflies—a joyful Ching Ming nature walk!'
    },
    camPos: new THREE.Vector3(-1.2, 4.8, 10.2),
    camLook: new THREE.Vector3(0.2, 2.0, -0.3)
  },
  {
    key: 'tree',
    questionId: 'cm-3',
    fallbackStamp: '🌳',
    fallbackConcept: { zh: '家族傳承意義', en: 'Family Heritage' },
    total: 3,
    icon: '🌳',
    title: { zh: '點亮家族傳承樹', en: 'Bloom the Family Heritage Tree' },
    tool: { zh: '家族故事木牌｜點擊樹枝上 3 個發光掛鉤', en: 'Heritage Plaques · Click 3 glowing branch hooks' },
    speech: {
      zh: '最後一步！點擊古樹上 3 個發光掛鉤，掛上先人故事木牌，讓家族傳承大樹綻放滿樹桃花吧！',
      en: 'Final step! Click the 3 glowing hooks on the Family Heritage Tree to hang ancestral story plaques and bloom its blossoms!'
    },
    completeToast: {
      zh: '🌸 滿樹繁花盛放！聆聽先人故事，讓優良家風代代相傳！',
      en: '🌸 Full pink blossoms! Sharing ancestral stories carries family heritage forward!'
    },
    camPos: new THREE.Vector3(3.1, 4.3, 8.8),
    camLook: new THREE.Vector3(4.5, 3.0, -1.2)
  }
];

const VICTORY_COPY = {
  zh: '🌸 春山修葺圓滿・家族傳承大樹滿開繁花！',
  en: '🌸 Memorial Restored · Family Heritage Tree in Full Bloom!'
};

const PLAQUE_INSCRIPTIONS = [
  { zh: '勤儉傳家', en: 'Diligence' },
  { zh: '敬老尊賢', en: 'Respect' },
  { zh: '飲水思源', en: 'Gratitude' }
];

// === PROCEDURAL CANVAS TEXTURES ===

function createSteleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  // Warm carved granite gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 768);
  grad.addColorStop(0, '#c6ccc2');
  grad.addColorStop(0.5, '#b4bbb0');
  grad.addColorStop(1, '#9ea69b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 768);

  // Subtle granite speckle grain
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 768;
    const shade = Math.random() > 0.5 ? 'rgba(255,255,255,0.09)' : 'rgba(40,48,42,0.08)';
    ctx.fillStyle = shade;
    ctx.fillRect(x, y, 2.5, 2.5);
  }

  // Carved double border frame
  ctx.strokeStyle = 'rgba(218, 178, 88, 0.72)';
  ctx.lineWidth = 8;
  ctx.strokeRect(36, 44, 440, 680);
  ctx.strokeStyle = 'rgba(92, 98, 90, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(52, 60, 408, 648);

  // Cloud corner motifs
  ctx.fillStyle = 'rgba(218, 178, 88, 0.75)';
  [
    [74, 82],
    [438, 82],
    [74, 686],
    [438, 686]
  ].forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
  });

  // Vertical carved calligraphy: 慎 終 追 遠
  const chars = ['慎', '終', '追', '遠'];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 112px "Noto Serif TC", "PMingLiU", "KaiTi", serif';

  chars.forEach((ch, idx) => {
    const cy = 175 + idx * 142;
    // Recessed shadow
    ctx.fillStyle = 'rgba(48, 52, 46, 0.65)';
    ctx.fillText(ch, 259, cy + 4);
    // Warm gilded engraving
    ctx.fillStyle = '#e7be58';
    ctx.fillText(ch, 256, cy);
  });

  const tex = new THREE.CanvasTexture(canvas);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSteleEmissiveTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, 512, 768);

  ctx.strokeStyle = '#ffcf5c';
  ctx.lineWidth = 8;
  ctx.strokeRect(36, 44, 440, 680);

  const chars = ['慎', '終', '追', '遠'];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 112px "Noto Serif TC", "PMingLiU", "KaiTi", serif';
  ctx.fillStyle = '#ffd66b';
  chars.forEach((ch, idx) => {
    ctx.fillText(ch, 256, 175 + idx * 142);
  });

  const tex = new THREE.CanvasTexture(canvas);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlaqueTexture(textZh) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 128, 256);
  g.addColorStop(0, '#d89c5c');
  g.addColorStop(1, '#a86b32');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 256);

  ctx.strokeStyle = '#6c3f18';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 112, 240);

  ctx.fillStyle = '#4a2408';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 38px "Noto Serif TC", "PMingLiU", serif';
  const chars = Array.from(textZh);
  chars.forEach((ch, i) => {
    ctx.fillText(ch, 64, 52 + i * 48);
  });

  const tex = new THREE.CanvasTexture(canvas);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHitbox(radius, height = null) {
  const geo = height
    ? new THREE.CylinderGeometry(radius, radius, height, 10)
    : new THREE.SphereGeometry(radius, 10, 10);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.001,
    depthWrite: false
  });
  return new THREE.Mesh(geo, mat);
}

// === 3D MODEL BUILDERS ===

function buildWeedClump(x, y, z, index) {
  const group = new THREE.Group();
  group.position.set(x, y, z);

  const visual = new THREE.Group();
  const bladeColors = [0x4c7c48, 0x3b6639, 0x628c45, 0x52794c];
  const bladeCount = 7;

  for (let i = 0; i < bladeCount; i++) {
    const ang = (i / bladeCount) * Math.PI * 2 + (index % 3) * 0.4;
    const h = 0.55 + (i % 3) * 0.22;
    const r = 0.08 + (i % 2) * 0.03;
    const blade = new THREE.Mesh(
      new THREE.ConeGeometry(r, h, 5),
      stdMat(bladeColors[i % bladeColors.length], 0.85)
    );
    blade.position.set(Math.cos(ang) * 0.14, h * 0.45, Math.sin(ang) * 0.14);
    blade.rotation.z = Math.cos(ang) * -0.28;
    blade.rotation.x = Math.sin(ang) * 0.28;
    blade.castShadow = true;
    visual.add(blade);
  }
  group.add(visual);

  // Subtle glowing ground ring to guide attention during Phase 1
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.42, 20),
    new THREE.MeshBasicMaterial({
      color: 0xb7f0a8,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.03;
  group.add(ring);

  const hitbox = createHitbox(0.58, 1.05);
  hitbox.position.y = 0.45;
  hitbox.userData = { targetType: 'weed', index };
  group.add(hitbox);

  return {
    index,
    group,
    visual,
    ring,
    hitbox,
    done: false,
    popTimer: 0,
    baseY: y
  };
}

function buildMossPatch(localX, localY, localZ, index) {
  const group = new THREE.Group();
  group.position.set(localX, localY, localZ);

  const visual = new THREE.Group();
  const mossColors = [0x4f6d3a, 0x627d42, 0x7a7750];
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    const rad = i === 0 ? 0.24 : 0.15 + (i % 2) * 0.05;
    const puff = new THREE.Mesh(
      new THREE.DodecahedronGeometry(rad, 0),
      stdMat(mossColors[i % mossColors.length], 0.92)
    );
    puff.scale.set(1.15, 0.95, 0.34);
    puff.position.set(
      i === 0 ? 0 : Math.cos(ang) * 0.17,
      i === 0 ? 0 : Math.sin(ang) * 0.14,
      i === 0 ? 0.02 : 0.01
    );
    visual.add(puff);
  }
  group.add(visual);

  const hitbox = createHitbox(0.38);
  hitbox.position.z = 0.12;
  hitbox.userData = { targetType: 'moss', index };
  group.add(hitbox);

  return {
    index,
    group,
    visual,
    hitbox,
    done: false,
    shrinkTimer: 0
  };
}

function buildFlowerBed(x, y, z, index) {
  const group = new THREE.Group();
  group.position.set(x, y, z);

  // Stone edging frame
  const stoneFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.95, 0.28, 1.32),
    stdMat(0xb8bdb2, 0.82)
  );
  stoneFrame.position.y = 0.14;
  stoneFrame.receiveShadow = true;
  stoneFrame.castShadow = true;
  group.add(stoneFrame);

  // Soil patch (dry cracked tan -> rich moist dark earth)
  const soilMat = stdMat(0xa8825b, 0.96);
  const soil = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.24, 1.08), soilMat);
  soil.position.y = 0.2;
  soil.receiveShadow = true;
  group.add(soil);

  // Soft pulsing water-ready indicator ring (only shown in Phase 3)
  const guideRing = new THREE.Mesh(
    new THREE.RingGeometry(0.68, 0.8, 24),
    new THREE.MeshBasicMaterial({
      color: 0x72efdd,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide
    })
  );
  guideRing.rotation.x = -Math.PI / 2;
  guideRing.position.y = 0.34;
  guideRing.visible = false;
  group.add(guideRing);

  // Lush 3D golden chrysanthemums & white lilies (starts scaled to 0.001, blooms when watered)
  const flowersGroup = new THREE.Group();
  flowersGroup.position.y = 0.31;
  flowersGroup.scale.setScalar(0.001);
  flowersGroup.visible = false;

  const stemMat = stdMat(0x2f855a, 0.65);
  const leafMat = stdMat(0x40916c, 0.6);
  const goldPetalMat = stdMat(0xffc93c, 0.42, 0.06, { emissive: 0x5c3c00, emissiveIntensity: 0.18 });
  const goldCenterMat = stdMat(0xe07a16, 0.5);
  const lilyWhiteMat = stdMat(0xfffdf7, 0.38, 0.05, { emissive: 0x3b3526, emissiveIntensity: 0.12 });
  const lilyCoreMat = stdMat(0xf4c430, 0.4);

  const offsets = [
    [-0.55, -0.22, 'chrys', 0.68],
    [-0.18, 0.22, 'lily', 0.76],
    [0.2, -0.18, 'chrys', 0.72],
    [0.56, 0.16, 'lily', 0.66],
    [0.0, -0.02, 'chrys', 0.84],
    [-0.48, 0.24, 'chrys', 0.58],
    [0.48, -0.24, 'lily', 0.62]
  ];

  offsets.forEach(([fx, fz, kind, h], i) => {
    const fl = new THREE.Group();
    fl.position.set(fx, 0, fz);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.032, h, 6), stemMat);
    stem.position.y = h * 0.5;
    fl.add(stem);

    // Pair of green leaves
    [-1, 1].forEach((side) => {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 6), leafMat);
      leaf.scale.set(1.5, 0.28, 0.7);
      leaf.position.set(side * 0.11, h * 0.38, 0);
      leaf.rotation.z = side * -0.45;
      fl.add(leaf);
    });

    if (kind === 'chrys') {
      // Layered golden chrysanthemum petals
      const head = new THREE.Group();
      head.position.y = h;
      for (let p = 0; p < 8; p++) {
        const a = (p / 8) * Math.PI * 2;
        const petal = new THREE.Mesh(new THREE.SphereGeometry(0.095, 7, 6), goldPetalMat);
        petal.scale.set(1.3, 0.45, 0.7);
        petal.position.set(Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1);
        petal.rotation.y = -a;
        head.add(petal);
      }
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), goldCenterMat);
      center.position.y = 0.03;
      head.add(center);
      fl.add(head);
    } else {
      // Trumpet-shaped white spring lily
      const head = new THREE.Group();
      head.position.y = h;
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2 + i * 0.2;
        const petal = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 5), lilyWhiteMat);
        petal.position.set(Math.cos(a) * 0.08, 0.05, Math.sin(a) * 0.08);
        petal.rotation.z = Math.cos(a) * -0.78;
        petal.rotation.x = Math.sin(a) * 0.78;
        head.add(petal);
      }
      const stamen = new THREE.Mesh(new THREE.SphereGeometry(0.045, 7, 7), lilyCoreMat);
      stamen.position.y = 0.06;
      head.add(stamen);
      fl.add(head);
    }

    flowersGroup.add(fl);
  });

  group.add(flowersGroup);

  const hitbox = createHitbox(1.05, 1.1);
  hitbox.position.y = 0.5;
  hitbox.userData = { targetType: 'flowerbed', index };
  group.add(hitbox);

  return {
    index,
    group,
    soilMat,
    guideRing,
    flowersGroup,
    hitbox,
    done: false,
    bloomProgress: 0
  };
}

function buildButterfly(index, anchorPos, wingColorHex, accentHex) {
  const group = new THREE.Group();
  group.position.copy(anchorPos);
  group.visible = false;

  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.04, 0.22, 4, 8),
    stdMat(0x2b2d42, 0.6)
  );
  body.rotation.x = Math.PI / 2;
  group.add(body);

  const wingMat = stdMat(wingColorHex, 0.35, 0.1, {
    emissive: wingColorHex,
    emissiveIntensity: 0.42,
    side: THREE.DoubleSide
  });
  const spotMat = stdMat(accentHex, 0.3, 0.1, {
    emissive: accentHex,
    emissiveIntensity: 0.5
  });

  function makeWing(side) {
    const pivot = new THREE.Group();
    const upper = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), wingMat);
    upper.scale.set(1.25, 0.08, 0.95);
    upper.position.set(side * 0.24, 0, -0.06);
    pivot.add(upper);

    const lower = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), wingMat);
    lower.scale.set(1.05, 0.08, 0.85);
    lower.position.set(side * 0.18, 0, 0.13);
    pivot.add(lower);

    const spot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), spotMat);
    spot.scale.set(1.0, 0.25, 1.0);
    spot.position.set(side * 0.26, 0.02, -0.06);
    pivot.add(spot);

    return pivot;
  }

  const leftWing = makeWing(-1);
  const rightWing = makeWing(1);
  group.add(leftWing, rightWing);

  // Soft golden aura halo so butterflies are easy and joyful to spot
  const aura = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.42, 18),
    new THREE.MeshBasicMaterial({
      color: 0xfff3b0,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide
    })
  );
  aura.rotation.x = Math.PI / 2;
  group.add(aura);

  const hitbox = createHitbox(0.62);
  hitbox.userData = { targetType: 'butterfly', index };
  group.add(hitbox);

  return {
    index,
    group,
    leftWing,
    rightWing,
    aura,
    hitbox,
    anchor: anchorPos.clone(),
    phaseOffset: index * 1.55,
    done: false,
    celebrateTimer: 0
  };
}

function buildFamilyHeritageTree() {
  const treeGroup = new THREE.Group();
  treeGroup.position.set(4.65, 0.0, -1.35);

  const barkMat = stdMat(0x6f4528, 0.9);
  const twigMat = stdMat(0x7c4f2f, 0.88);

  // Sturdy gnarled trunk
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.64, 3.6, 12), barkMat);
  trunk.position.y = 1.8;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  treeGroup.add(trunk);

  // Exposed roots gripping the hillside
  for (let r = 0; r < 4; r++) {
    const a = (r / 4) * Math.PI * 2 + 0.35;
    const root = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, 1.15, 8), barkMat);
    root.position.set(Math.cos(a) * 0.52, 0.25, Math.sin(a) * 0.52);
    root.rotation.z = Math.cos(a) * -1.05;
    root.rotation.x = Math.sin(a) * 1.05;
    treeGroup.add(root);
  }

  // Spreading main branches
  const branchSpecs = [
    { pos: [-1.15, 3.35, 0.35], rot: [0.22, 0, 0.82], len: 2.35, rTop: 0.12, rBot: 0.24 },
    { pos: [1.1, 3.55, 0.2], rot: [0.15, 0, -0.78], len: 2.25, rTop: 0.12, rBot: 0.23 },
    { pos: [-0.25, 4.15, -0.65], rot: [-0.52, 0, 0.18], len: 2.1, rTop: 0.11, rBot: 0.2 },
    { pos: [0.25, 3.9, 0.82], rot: [0.58, 0, -0.15], len: 1.9, rTop: 0.1, rBot: 0.19 }
  ];

  branchSpecs.forEach((b) => {
    const br = new THREE.Mesh(new THREE.CylinderGeometry(b.rTop, b.rBot, b.len, 9), twigMat);
    br.position.set(b.pos[0], b.pos[1], b.pos[2]);
    br.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
    br.castShadow = true;
    treeGroup.add(br);
  });

  // 3 Interactive Hanging Hooks for Ancestral Story Plaques
  const hookPositions = [
    new THREE.Vector3(-1.55, 3.15, 0.62),
    new THREE.Vector3(0.32, 3.55, 1.15),
    new THREE.Vector3(1.48, 3.35, 0.45)
  ];

  const hooks = hookPositions.map((hPos, idx) => {
    const hookGroup = new THREE.Group();
    hookGroup.position.copy(hPos);

    // Glowing golden beacon ring (shown in Phase 5 until hung)
    const beacon = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.045, 10, 24),
      stdMat(0xffd166, 0.25, 0.4, { emissive: 0xffb703, emissiveIntensity: 0.85 })
    );
    beacon.visible = false;
    hookGroup.add(beacon);

    const glowCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: true, opacity: 0.85 })
    );
    glowCore.visible = false;
    hookGroup.add(glowCore);

    // Hanging wooden ancestral plaque (hidden until clicked)
    const plaquePivot = new THREE.Group();
    plaquePivot.visible = false;

    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 0.34, 6),
      stdMat(0xc93b2b, 0.6)
    );
    cord.position.y = -0.17;
    plaquePivot.add(cord);

    const plaqueTex = createPlaqueTexture(PLAQUE_INSCRIPTIONS[idx].zh);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.72, 0.06),
      stdMat(0xffffff, 0.62, 0.05, { map: plaqueTex })
    );
    board.position.y = -0.68;
    board.castShadow = true;
    plaquePivot.add(board);

    // Red silk tassel beneath the plaque
    const tassel = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.26, 8),
      stdMat(0xd62828, 0.65)
    );
    tassel.position.y = -1.16;
    plaquePivot.add(tassel);

    hookGroup.add(plaquePivot);

    const hitbox = createHitbox(0.62);
    hitbox.position.y = -0.25;
    hitbox.userData = { targetType: 'hook', index: idx };
    hookGroup.add(hitbox);

    treeGroup.add(hookGroup);

    return {
      index: idx,
      group: hookGroup,
      beacon,
      glowCore,
      plaquePivot,
      hitbox,
      done: false,
      swayOffset: idx * 1.4
    };
  });

  // Pink Cherry/Peach Blossom Canopy Clusters (blooms progressively, then bursts full!)
  const blossomClusters = [];
  const blossomColors = [0xffb7c5, 0xffccd5, 0xff9eb5, 0xffe5ec, 0xffd6e0];
  const clusterCoords = [
    [-1.7, 4.1, 0.4, 0.92, 0],
    [-1.1, 4.65, 0.85, 0.82, 0],
    [-1.95, 3.85, -0.35, 0.78, 0],
    [0.15, 4.65, 1.25, 0.88, 1],
    [-0.3, 5.15, 0.45, 0.96, 1],
    [0.55, 4.95, 0.75, 0.82, 1],
    [1.65, 4.25, 0.35, 0.94, 2],
    [1.15, 4.75, -0.45, 0.86, 2],
    [1.95, 3.9, -0.2, 0.76, 2],
    // Finale full-bloom crown clusters (stage 3)
    [0.0, 5.55, -0.25, 1.18, 3],
    [-0.95, 5.2, -0.75, 1.02, 3],
    [0.95, 5.3, -0.7, 1.0, 3],
    [-1.4, 4.7, 0.0, 0.9, 3],
    [1.45, 4.65, 0.15, 0.92, 3],
    [0.0, 4.9, -1.15, 0.96, 3],
    [-0.55, 4.35, 1.05, 0.78, 3]
  ];

  clusterCoords.forEach(([bx, by, bz, rad, unlockStage], i) => {
    const cMat = stdMat(blossomColors[i % blossomColors.length], 0.5, 0.02, {
      emissive: 0xff8fab,
      emissiveIntensity: 0.14
    });
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 1), cMat);
    puff.position.set(bx, by, bz);
    puff.scale.setScalar(0.001);
    puff.visible = false;
    puff.castShadow = true;
    treeGroup.add(puff);
    blossomClusters.push({
      mesh: puff,
      unlockStage,
      unlocked: false,
      scaleVal: 0.001
    });
  });

  return { treeGroup, hooks, blossomClusters };
}

// === MAIN EXPORT ===

export function mountChingMing3D(containerEl, gameDef, onCompleteCallback) {
  const shell = create3DStageShell(containerEl, gameDef, onCompleteCallback, {
    skyColor: 0xd8f3dc,
    fogColor: 0xe6f7ea,
    fogNear: 28,
    fogFar: 95,
    hemiSky: 0xfffef4,
    hemiGround: 0x4b9468,
    hemiIntensity: 1.12,
    sunColor: 0xfff5d6,
    sunIntensity: 1.32,
    sunPos: [14, 22, 16]
  });

  const { scene, camera, webglHost, topLeftEl, bottomAreaEl } = shell;

  // Lookup helper for gameDef.questions
  function getQuestionMeta(phase) {
    const found = (gameDef?.questions || []).find((q) => q.id === phase.questionId);
    if (found) return found;
    return {
      id: phase.questionId,
      concept: phase.fallbackConcept,
      stamp: phase.fallbackStamp
    };
  }

  // === BUILD WARM SUNLIT 3D SPRING HILLSIDE MEMORIAL TERRACE ===

  // Rolling emerald meadow
  const meadow = new THREE.Mesh(
    new THREE.CircleGeometry(48, 36),
    stdMat(0x74c69d, 0.9)
  );
  meadow.rotation.x = -Math.PI / 2;
  meadow.position.y = -0.04;
  meadow.receiveShadow = true;
  scene.add(meadow);

  // Soft distant spring hills
  const hillSpecs = [
    [-14, -1.6, -19, 13, 0x52b788],
    [2, -2.2, -24, 16, 0x62be91],
    [17, -1.4, -18, 12.5, 0x4ea87f],
    [-21, -2.0, -10, 10, 0x65c195],
    [22, -2.1, -9, 11, 0x59b688]
  ];
  hillSpecs.forEach(([hx, hy, hz, r, col]) => {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), stdMat(col, 0.92));
    hill.scale.set(1.45, 0.58, 0.95);
    hill.position.set(hx, hy, hz);
    scene.add(hill);
  });

  // Soft sunlit clouds drifting gently in the sky
  const clouds = [];
  [
    [-10, 10.5, -18, 1.3],
    [5, 11.8, -22, 1.6],
    [15, 9.8, -16, 1.1]
  ].forEach(([cx, cy, cz, sc]) => {
    const cg = new THREE.Group();
    cg.position.set(cx, cy, cz);
    const cMat = stdMat(0xffffff, 0.95, 0.0, { emissive: 0xfffef5, emissiveIntensity: 0.25 });
    [
      [0, 0, 0, 1.5],
      [-1.1, -0.2, 0.1, 1.1],
      [1.2, -0.15, -0.1, 1.15]
    ].forEach(([px, py, pz, pr]) => {
      const p = new THREE.Mesh(new THREE.SphereGeometry(pr, 10, 8), cMat);
      p.position.set(px, py, pz);
      p.scale.set(1.2, 0.65, 0.85);
      cg.add(p);
    });
    cg.scale.setScalar(sc);
    scene.add(cg);
    clouds.push({ group: cg, baseX: cx, speed: 0.22 + sc * 0.06 });
  });

  // Stone Memorial Terrace & Steps
  const terraceStoneMat = stdMat(0xd4d8cf, 0.82);
  const trimStoneMat = stdMat(0xbcc2b6, 0.8);

  const terraceBase = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.42, 6.2), terraceStoneMat);
  terraceBase.position.set(0, 0.21, -0.5);
  terraceBase.receiveShadow = true;
  terraceBase.castShadow = true;
  scene.add(terraceBase);

  // Two stone steps in front
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.28, 0.85), trimStoneMat);
  step1.position.set(0, 0.14, 2.95);
  step1.receiveShadow = true;
  scene.add(step1);

  const step2 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 0.85), terraceStoneMat);
  step2.position.set(0, 0.07, 3.72);
  step2.receiveShadow = true;
  scene.add(step2);

  // Stone front approach path
  const pathSlab = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 7.5), stdMat(0xcbd2c6, 0.88));
  pathSlab.rotation.x = -Math.PI / 2;
  pathSlab.position.set(0, 0.01, 7.5);
  pathSlab.receiveShadow = true;
  scene.add(pathSlab);

  // Low stone terrace border posts (left & right corners)
  [
    [-4.3, 0.65, -3.3],
    [4.3, 0.65, -3.3],
    [-4.3, 0.65, 2.3],
    [4.3, 0.65, 2.3]
  ].forEach(([px, py, pz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.88, 0.45), trimStoneMat);
    post.position.set(px, py, pz);
    post.castShadow = true;
    scene.add(post);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), terraceStoneMat);
    cap.position.set(px, py + 0.52, pz);
    scene.add(cap);
  });

  // Carved Granite Memorial Stele (Center-Back)
  const steleGroup = new THREE.Group();
  steleGroup.position.set(0, 0.42, -1.75);
  scene.add(steleGroup);

  const stelePlinth1 = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.34, 1.35), trimStoneMat);
  stelePlinth1.position.y = 0.17;
  stelePlinth1.receiveShadow = true;
  stelePlinth1.castShadow = true;
  steleGroup.add(stelePlinth1);

  const stelePlinth2 = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.28, 0.96), terraceStoneMat);
  stelePlinth2.position.y = 0.48;
  stelePlinth2.castShadow = true;
  steleGroup.add(stelePlinth2);

  const steleFrontTex = createSteleTexture();
  const steleEmissiveTex = createSteleEmissiveTexture();
  const steleBodyMat = stdMat(0x9ea69b, 0.74, 0.08);
  const steleFaceMat = new THREE.MeshStandardMaterial({
    map: steleFrontTex,
    emissive: new THREE.Color(0xffcf5c),
    emissiveMap: steleEmissiveTex,
    emissiveIntensity: 0.0,
    roughness: 0.65,
    metalness: 0.12
  });

  // Main stele slab with carved face on +Z
  const steleSlab = new THREE.Mesh(
    new THREE.BoxGeometry(1.78, 2.55, 0.42),
    [steleBodyMat, steleBodyMat, steleBodyMat, steleBodyMat, steleFaceMat, steleBodyMat]
  );
  steleSlab.position.y = 1.88;
  steleSlab.castShadow = true;
  steleSlab.receiveShadow = true;
  steleGroup.add(steleSlab);

  // Curved traditional stone cap on top of stele
  const steleCap = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.26, 0.62), trimStoneMat);
  steleCap.position.y = 3.24;
  steleCap.castShadow = true;
  steleGroup.add(steleCap);

  const steleCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.56, 0.24, 8), trimStoneMat);
  steleCrown.position.y = 3.48;
  steleGroup.add(steleCrown);

  // Subtle warm point light in front of stele that brightens as moss is cleaned
  const steleGlowLight = new THREE.PointLight(0xffd66b, 0.0, 5.5);
  steleGlowLight.position.set(0, 2.25, -0.75);
  scene.add(steleGlowLight);

  // Panda Gardener standing warmly on the left of the terrace
  const panda = create3DPanda({ isDrummer: false, headbandColor: 0x2f855a, scale: 1.25 });
  if (panda.paddle) panda.paddle.visible = false;
  panda.group.position.set(-3.1, 0.42, 0.45);
  panda.group.rotation.y = 0.55;
  scene.add(panda.group);
  let pandaHopTimer = 0;

  // Ancient Family Heritage Tree on the right
  const heritageTree = buildFamilyHeritageTree();
  scene.add(heritageTree.treeGroup);

  // === PHASE 1 OBJECTS: 8 3D WEED CLUMPS ===
  const weedCoords = [
    [-2.55, 0.42, 1.85],
    [-1.55, 0.42, 2.15],
    [1.65, 0.42, 2.05],
    [2.65, 0.42, 1.55],
    [-2.25, 0.42, -0.85],
    [2.15, 0.42, -0.95],
    [-1.25, 0.42, -0.35],
    [1.15, 0.42, 0.25]
  ];
  const weeds = weedCoords.map(([wx, wy, wz], idx) => {
    const w = buildWeedClump(wx, wy, wz, idx);
    scene.add(w.group);
    return w;
  });

  // === PHASE 2 OBJECTS: 6 MOSS & DUST PATCHES ON THE STELE ===
  const mossLocalCoords = [
    [-0.45, 2.58, 0.23],
    [0.42, 2.48, 0.23],
    [-0.36, 1.88, 0.23],
    [0.38, 1.78, 0.23],
    [-0.42, 1.18, 0.23],
    [0.44, 1.12, 0.23]
  ];
  const mossPatches = mossLocalCoords.map(([mx, my, mz], idx) => {
    const m = buildMossPatch(mx, my, mz, idx);
    steleGroup.add(m.group);
    return m;
  });

  // === PHASE 3 OBJECTS: 4 DRY SOIL FLOWERBEDS ===
  const bedCoords = [
    [-2.85, 0.42, -1.65],
    [2.65, 0.42, -1.65],
    [-2.75, 0.0, 3.25],
    [2.75, 0.0, 3.25]
  ];
  const flowerBeds = bedCoords.map(([bx, by, bz], idx) => {
    const fb = buildFlowerBed(bx, by, bz, idx);
    scene.add(fb.group);
    return fb;
  });

  // === PHASE 4 OBJECTS: 4 SPRING BUTTERFLIES ===
  const butterflySpecs = [
    [new THREE.Vector3(-2.3, 2.25, 1.4), 0xffd166, 0xfff3b0],
    [new THREE.Vector3(2.2, 2.55, 1.2), 0x72efdd, 0xe0fbfc],
    [new THREE.Vector3(-0.3, 3.05, 0.4), 0xff9ebb, 0xffe5ec],
    [new THREE.Vector3(1.4, 2.15, -0.4), 0xa8e6cf, 0xfdffb6]
  ];
  const butterflies = butterflySpecs.map(([pos, c1, c2], idx) => {
    const bf = buildButterfly(idx, pos, c1, c2);
    scene.add(bf.group);
    return bf;
  });

  // Gentle ambient falling petals (activated when Family Tree blooms)
  const fallingPetals = [];
  const petalGeo = new THREE.SphereGeometry(0.085, 6, 5);
  const petalMat = new THREE.MeshBasicMaterial({ color: 0xffb7c5 });

  function spawnBlossomShower(count = 26) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(petalGeo, petalMat);
      m.scale.set(1.2, 0.25, 0.8);
      m.position.set(
        4.65 + (Math.random() - 0.5) * 4.4,
        4.2 + Math.random() * 2.2,
        -1.35 + (Math.random() - 0.5) * 3.4
      );
      scene.add(m);
      fallingPetals.push({
        mesh: m,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -0.7 - Math.random() * 0.7,
        vz: (Math.random() - 0.5) * 0.9,
        rotSpeed: 1.5 + Math.random() * 2.5,
        life: 3.2 + Math.random() * 2.2
      });
    }
  }

  // === GAME STATE & CAMERA ===
  let phaseIndex = 0; // 0..4, then 5 = victory
  let phaseProgress = 0;
  let phaseStartMs = performance.now();
  let phaseTransitionLock = false;
  let isPointerDown = false;
  let elapsed = 0;

  const currentLookAt = PHASES[0].camLook.clone();
  let targetCamPos = PHASES[0].camPos.clone();
  let targetCamLook = PHASES[0].camLook.clone();
  camera.position.copy(targetCamPos);
  camera.lookAt(currentLookAt);

  // === HUD RENDERING (Stable DOM — no mid-click button recreation) ===
  topLeftEl.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:6px;background:rgba(28,36,32,0.78);backdrop-filter:blur(8px);padding:8px 14px;border-radius:16px;border:1.5px solid rgba(183,239,197,0.45);min-width:210px;">
      <div id="cmPhaseTitle" style="color:#fffdf5;font-size:0.86rem;font-weight:900;display:flex;align-items:center;justify-content:space-between;gap:10px;"></div>
      <div style="width:100%;height:7px;background:rgba(255,255,255,0.18);border-radius:999px;overflow:hidden;">
        <div id="cmProgressFill" style="height:100%;width:0%;background:linear-gradient(90deg,#52b788,#ffd166);border-radius:999px;transition:width 0.25s ease;"></div>
      </div>
    </div>
  `;

  bottomAreaEl.innerHTML = `
    <div style="display:flex;justify-content:center;padding-bottom:6px;pointer-events:none;">
      <div id="cmToolPill" style="display:inline-flex;align-items:center;gap:10px;background:rgba(255,252,244,0.94);backdrop-filter:blur(8px);border:2px solid rgba(47,125,109,0.55);border-radius:999px;padding:8px 20px;color:#1d2d25;font-size:0.9rem;font-weight:800;box-shadow:0 8px 20px rgba(24,34,28,0.18);"></div>
    </div>
  `;

  const phaseTitleEl = topLeftEl.querySelector('#cmPhaseTitle');
  const progressFillEl = topLeftEl.querySelector('#cmProgressFill');
  const toolPillEl = bottomAreaEl.querySelector('#cmToolPill');

  function updateHUD() {
    if (phaseIndex >= PHASES.length) {
      if (phaseTitleEl) {
        phaseTitleEl.textContent = getLang() === 'en' ? '🌸 Restoration Complete' : '🌸 修葺圓滿完成';
      }
      if (progressFillEl) progressFillEl.style.width = '100%';
      if (toolPillEl) toolPillEl.style.display = 'none';
      return;
    }
    const ph = PHASES[phaseIndex];
    const pct = Math.min(100, Math.round((phaseProgress / ph.total) * 100));
    if (phaseTitleEl) {
      phaseTitleEl.innerHTML = `<span>${ph.icon} ${L(ph.title)}</span><span style="color:#ffd166;">${phaseProgress} / ${ph.total}</span>`;
    }
    if (progressFillEl) {
      progressFillEl.style.width = `${pct}%`;
    }
    if (toolPillEl) {
      toolPillEl.style.display = 'inline-flex';
      toolPillEl.textContent = `${ph.icon} ${L(ph.tool)}`;
    }
  }

  function enterPhase(idx) {
    phaseIndex = idx;
    phaseProgress = 0;
    phaseStartMs = performance.now();
    phaseTransitionLock = false;

    const ph = PHASES[idx];
    targetCamPos = ph.camPos.clone();
    targetCamLook = ph.camLook.clone();

    // Toggle subtle visual guides per active phase
    weeds.forEach((w) => {
      w.ring.visible = idx === 0 && !w.done;
    });
    flowerBeds.forEach((fb) => {
      fb.guideRing.visible = idx === 2 && !fb.done;
    });
    butterflies.forEach((bf) => {
      if (idx === 3) bf.group.visible = true;
    });
    heritageTree.hooks.forEach((hk) => {
      hk.beacon.visible = idx === 4 && !hk.done;
      hk.glowCore.visible = idx === 4 && !hk.done;
    });

    shell.setSpeech(ph.speech, SPEAKER);
    updateHUD();
  }

  function completeCurrentPhase() {
    if (phaseTransitionLock) return;
    phaseTransitionLock = true;

    const ph = PHASES[phaseIndex];
    const q = getQuestionMeta(ph);
    const responseMs = Math.max(400, Math.round(performance.now() - phaseStartMs));

    shell.logAndUnlock({
      questionId: q.id,
      concept: q.concept,
      stamp: q.stamp,
      correct: true,
      responseMs,
      hadMistake: false
    });

    pandaHopTimer = 0.9;
    Audio.playCorrect();
    shell.showToast(ph.completeToast, true, 2.8);

    if (phaseIndex + 1 < PHASES.length) {
      const nextIdx = phaseIndex + 1;
      setTimeout(() => {
        if (!shell.isDestroyed) enterPhase(nextIdx);
      }, 1150);
    } else {
      // Phase 5 complete -> Burst full cherry/peach blossoms & finish!
      phaseIndex = PHASES.length;
      updateHUD();
      heritageTree.blossomClusters.forEach((bc) => {
        bc.unlocked = true;
        bc.mesh.visible = true;
      });
      spawnBlossomShower(34);
      [0xffb7c5, 0xffd166, 0xffe5ec].forEach((c, i) => {
        shell.spawnBurst(new THREE.Vector3(4.65 + (i - 1) * 1.4, 4.6, -1.2), c, 20, 5.2, 4.2);
      });
      targetCamPos = new THREE.Vector3(0.4, 5.1, 10.6);
      targetCamLook = new THREE.Vector3(1.5, 2.8, -1.2);
      shell.finishGame(L(VICTORY_COPY), 2300);
    }
  }

  // === DIRECT 3D INTERACTION HANDLERS ===

  function getActiveHitboxes() {
    if (phaseTransitionLock || phaseIndex >= PHASES.length) return [];
    if (phaseIndex === 0) return weeds.filter((w) => !w.done).map((w) => w.hitbox);
    if (phaseIndex === 1) return mossPatches.filter((m) => !m.done).map((m) => m.hitbox);
    if (phaseIndex === 2) return flowerBeds.filter((f) => !f.done).map((f) => f.hitbox);
    if (phaseIndex === 3) return butterflies.filter((b) => !b.done).map((b) => b.hitbox);
    if (phaseIndex === 4) return heritageTree.hooks.filter((h) => !h.done).map((h) => h.hitbox);
    return [];
  }

  function triggerTarget(userData) {
    if (!userData || phaseTransitionLock) return;
    const { targetType, index } = userData;

    if (phaseIndex === 0 && targetType === 'weed') {
      const w = weeds[index];
      if (!w || w.done) return;
      w.done = true;
      w.popTimer = 0.001;
      w.ring.visible = false;
      phaseProgress += 1;
      Audio.playSlice();
      const wp = new THREE.Vector3();
      w.group.getWorldPosition(wp);
      wp.y += 0.35;
      shell.spawnBurst(wp, 0x52b788, 12, 4.2, 3.8);
      shell.spawnBurst(wp, 0x95d5b2, 6, 3.0, 2.8);
      updateHUD();
      if (phaseProgress >= PHASES[0].total) completeCurrentPhase();
      return;
    }

    if (phaseIndex === 1 && targetType === 'moss') {
      const m = mossPatches[index];
      if (!m || m.done) return;
      m.done = true;
      m.shrinkTimer = 0.001;
      phaseProgress += 1;
      Audio.playCollect();
      const wp = new THREE.Vector3();
      m.group.getWorldPosition(wp);
      shell.spawnBurst(wp, 0xd8f3dc, 10, 3.2, 2.6);
      shell.spawnBurst(wp, 0xffd166, 8, 3.6, 3.0);

      // Progressively reveal golden carved engraving glow
      const ratio = phaseProgress / PHASES[1].total;
      steleFaceMat.emissiveIntensity = ratio * 0.72;
      steleGlowLight.intensity = ratio * 1.4;
      updateHUD();
      if (phaseProgress >= PHASES[1].total) completeCurrentPhase();
      return;
    }

    if (phaseIndex === 2 && targetType === 'flowerbed') {
      const fb = flowerBeds[index];
      if (!fb || fb.done) return;
      fb.done = true;
      fb.guideRing.visible = false;
      fb.flowersGroup.visible = true;
      fb.soilMat.color.setHex(0x4f3520);
      phaseProgress += 1;
      Audio.playSnap();
      const wp = new THREE.Vector3();
      fb.group.getWorldPosition(wp);
      wp.y += 0.55;
      shell.spawnBurst(wp, 0x72efdd, 14, 4.0, 4.2);
      shell.spawnBurst(wp, 0xffd166, 10, 3.6, 3.4);
      updateHUD();
      if (phaseProgress >= PHASES[2].total) completeCurrentPhase();
      return;
    }

    if (phaseIndex === 3 && targetType === 'butterfly') {
      const bf = butterflies[index];
      if (!bf || bf.done) return;
      bf.done = true;
      bf.aura.visible = false;
      bf.celebrateTimer = 0.001;
      phaseProgress += 1;
      pandaHopTimer = 0.45;
      Audio.playCollect();
      const wp = new THREE.Vector3();
      bf.group.getWorldPosition(wp);
      shell.spawnBurst(wp, 0xfff3b0, 14, 4.0, 3.2);
      shell.spawnBurst(wp, 0xffb7c5, 8, 3.2, 2.6);
      updateHUD();
      if (phaseProgress >= PHASES[3].total) completeCurrentPhase();
      return;
    }

    if (phaseIndex === 4 && targetType === 'hook') {
      const hk = heritageTree.hooks[index];
      if (!hk || hk.done) return;
      hk.done = true;
      hk.beacon.visible = false;
      hk.glowCore.visible = false;
      hk.plaquePivot.visible = true;
      phaseProgress += 1;
      Audio.playSnap();

      // Bloom local branch cherry blossoms
      heritageTree.blossomClusters.forEach((bc) => {
        if (bc.unlockStage === index) {
          bc.unlocked = true;
          bc.mesh.visible = true;
        }
      });

      const wp = new THREE.Vector3();
      hk.group.getWorldPosition(wp);
      shell.spawnBurst(wp, 0xffb7c5, 16, 4.2, 3.8);
      shell.spawnBurst(wp, 0xffd166, 10, 3.4, 3.0);
      spawnBlossomShower(10);
      updateHUD();
      if (phaseProgress >= PHASES[4].total) completeCurrentPhase();
    }
  }

  function raycastAndInteract(shouldTrigger) {
    const targets = getActiveHitboxes();
    if (targets.length === 0) {
      webglHost.style.cursor = 'default';
      return;
    }
    shell.raycaster.setFromCamera(shell.pointerNDC, camera);
    const hits = shell.raycaster.intersectObjects(targets, true);
    if (hits.length > 0) {
      webglHost.style.cursor = 'pointer';
      if (shouldTrigger) {
        triggerTarget(hits[0].object.userData);
      }
    } else {
      webglHost.style.cursor = 'default';
    }
  }

  function onPointerDown(e) {
    if (shell.isDestroyed) return;
    isPointerDown = true;
    shell.updatePointerNDC(e);
    raycastAndInteract(true);
  }

  function onPointerMove(e) {
    if (shell.isDestroyed) return;
    shell.updatePointerNDC(e);
    // Allow drag/scrubbing on weeds (0), moss (1), and watering (2)
    const allowDrag = isPointerDown && phaseIndex <= 2;
    raycastAndInteract(allowDrag);
  }

  function onPointerUp() {
    isPointerDown = false;
  }

  webglHost.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);

  // Start Phase 1!
  enterPhase(0);

  // === MAIN ANIMATION LOOP ===
  shell.startLoop((dt) => {
    elapsed += dt;

    // Smooth camera glide toward active area
    camera.position.lerp(targetCamPos, Math.min(1, dt * 3.2));
    currentLookAt.lerp(targetCamLook, Math.min(1, dt * 3.8));
    camera.lookAt(currentLookAt);

    // Gentle cloud drift
    clouds.forEach((c) => {
      c.group.position.x = c.baseX + Math.sin(elapsed * c.speed) * 2.4;
    });

    // Panda gentle breathing, head gaze, and joyful hops
    if (panda.head) {
      panda.head.rotation.z = Math.sin(elapsed * 2.1) * 0.06;
      const headYawTarget = phaseIndex === 4 ? -0.35 : phaseIndex === 1 ? -0.15 : 0.1;
      panda.head.rotation.y += (headYawTarget - panda.head.rotation.y) * Math.min(1, dt * 4);
    }
    if (pandaHopTimer > 0) {
      pandaHopTimer = Math.max(0, pandaHopTimer - dt);
      panda.group.position.y = 0.42 + Math.abs(Math.sin(pandaHopTimer * Math.PI * 3.5)) * 0.48;
    } else {
      panda.group.position.y = 0.42 + Math.sin(elapsed * 2.5) * 0.025;
    }

    // Phase 1: Weed gentle sway & pop-out shrink animation
    weeds.forEach((w, i) => {
      if (!w.done) {
        w.visual.rotation.z = Math.sin(elapsed * 2.2 + i) * 0.06;
        if (w.ring.visible) {
          const s = 0.92 + Math.sin(elapsed * 4 + i) * 0.1;
          w.ring.scale.setScalar(s);
        }
      } else if (w.popTimer > 0 && w.popTimer < 0.35) {
        w.popTimer += dt;
        const t = Math.min(1, w.popTimer / 0.35);
        w.visual.position.y = Math.sin(t * Math.PI) * 0.45;
        w.visual.scale.setScalar(Math.max(0.001, 1 - t));
        if (t >= 1) w.visual.visible = false;
      }
    });

    // Phase 2: Moss patch scrub-vanish animation
    mossPatches.forEach((m) => {
      if (m.done && m.shrinkTimer > 0 && m.shrinkTimer < 0.28) {
        m.shrinkTimer += dt;
        const t = Math.min(1, m.shrinkTimer / 0.28);
        m.visual.scale.setScalar(Math.max(0.001, 1 - t));
        if (t >= 1) m.visual.visible = false;
      }
    });

    // Phase 3: Flowerbed water-guide pulse & elastic bloom sprout
    flowerBeds.forEach((fb, i) => {
      if (!fb.done && fb.guideRing.visible) {
        const s = 0.92 + Math.sin(elapsed * 4.2 + i) * 0.1;
        fb.guideRing.scale.setScalar(s);
      } else if (fb.done && fb.bloomProgress < 1) {
        fb.bloomProgress = Math.min(1, fb.bloomProgress + dt * 2.6);
        // Springy overshoot curve
        const t = fb.bloomProgress;
        const sc = t < 0.7 ? (t / 0.7) * 1.12 : 1.12 - ((t - 0.7) / 0.3) * 0.12;
        fb.flowersGroup.scale.setScalar(Math.max(0.001, sc));
      } else if (fb.done) {
        fb.flowersGroup.rotation.z = Math.sin(elapsed * 1.8 + i) * 0.03;
      }
    });

    // Phase 4: Spring butterflies fluttering gracefully
    butterflies.forEach((bf, i) => {
      if (!bf.group.visible) return;
      const flap = Math.sin(elapsed * 16 + i * 2) * 0.78;
      bf.leftWing.rotation.z = flap;
      bf.rightWing.rotation.z = -flap;

      if (!bf.done) {
        const t = elapsed * 0.95 + bf.phaseOffset;
        const nx = bf.anchor.x + Math.sin(t) * 1.15;
        const ny = bf.anchor.y + Math.sin(t * 1.8) * 0.35;
        const nz = bf.anchor.z + Math.cos(t * 0.85) * 0.85;
        const dx = nx - bf.group.position.x;
        const dz = nz - bf.group.position.z;
        bf.group.position.set(nx, ny, nz);
        if (dx * dx + dz * dz > 0.00001) {
          bf.group.rotation.y = Math.atan2(dx, dz);
        }
        bf.aura.rotation.z = elapsed * 1.5;
      } else {
        // Joyful high orbit above the blossoms after being spotted
        bf.celebrateTimer += dt;
        const ang = elapsed * 1.3 + i * 1.57;
        bf.group.position.lerp(
          new THREE.Vector3(Math.cos(ang) * 2.6, 3.8 + Math.sin(elapsed * 2 + i) * 0.35, Math.sin(ang) * 1.8),
          Math.min(1, dt * 2.5)
        );
        bf.group.rotation.y = -ang;
      }
    });

    // Phase 5: Tree glowing hooks, swaying wooden plaques & cherry blossom bloom
    heritageTree.hooks.forEach((hk, i) => {
      if (!hk.done && hk.beacon.visible) {
        hk.beacon.rotation.y = elapsed * 2.2 + i;
        const pulse = 0.9 + Math.sin(elapsed * 5 + i) * 0.14;
        hk.beacon.scale.setScalar(pulse);
      }
      if (hk.done && hk.plaquePivot.visible) {
        hk.plaquePivot.rotation.z = Math.sin(elapsed * 1.9 + hk.swayOffset) * 0.08;
      }
    });

    heritageTree.blossomClusters.forEach((bc) => {
      if (bc.unlocked && bc.scaleVal < 1) {
        bc.scaleVal = Math.min(1, bc.scaleVal + dt * 2.8);
        bc.mesh.scale.setScalar(bc.scaleVal);
      }
    });

    // Cascading cherry/peach blossom petals
    for (let i = fallingPetals.length - 1; i >= 0; i--) {
      const p = fallingPetals[i];
      p.life -= dt;
      if (p.life <= 0 || p.mesh.position.y < 0.05) {
        scene.remove(p.mesh);
        fallingPetals.splice(i, 1);
        continue;
      }
      p.mesh.position.x += (p.vx + Math.sin(elapsed * 2 + i) * 0.35) * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += p.rotSpeed * dt;
      p.mesh.rotation.y += p.rotSpeed * 0.7 * dt;
    }
  });

  return {
    refreshLanguage() {
      shell.renderStampsBar();
      updateHUD();
      if (phaseIndex < PHASES.length) {
        shell.setSpeech(PHASES[phaseIndex].speech, SPEAKER);
      }
    },
    destroy() {
      shell.destroy(() => {
        webglHost.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
      });
    }
  };
}
