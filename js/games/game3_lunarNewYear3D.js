// Flagship 3D Game 3: 農曆新年 — 3D 醒獅鑼鼓音遊與高躍採青
// Taiko-style 3D Lion Dance Rhythm & Acrobatic Cai Qing Game
// Zero quiz cards, zero 3-choice pedestals, zero 3-lane runners, zero vanity score/combo!

import { THREE, stdMat, create3DStageShell } from './shared3D.js';
import { create3DPanda } from './dragonBoat3D/models.js';
import { L, getLang } from '../i18n.js';
import * as Audio from '../audio.js';

const HIT_WINDOW = 0.28; // Forgiving, kid-friendly ±0.28s rhythm window
const HITS_PER_MOVEMENT = 4;
const TRACK_LEAD_SEC = 2.4; // Time for a note to travel from right edge to Golden Hit Ring
const TRACK_PAST_SEC = 0.42; // Time past the hit ring before a missed note fades out
const HIT_RING_PCT = 16; // Golden Hit Ring horizontal position (%)

const MOVEMENTS = [
  {
    id: 'm1',
    questionId: 'cny-1',
    fallbackStamp: '🍲',
    fallbackConcept: { zh: '除夕團年飯', en: 'Reunion Dinner' },
    title: { zh: '第一樂章《團年暖鍋鼓》', en: 'Movement 1 · Reunion Feast Beat' },
    speech: {
      zh: '除夕團年飯開席啦！跟著紅鼓與金鑼的節拍擊打，讓熱騰騰的佳餚與香氣飄滿庭院！',
      en: 'Reunion Dinner is served! Follow the Red Drum and Gold Gong beats to warm up the festive feast!'
    },
    completeMsg: {
      zh: '除夕團年飯熱氣騰騰！一家大小圍坐共聚，寓意和睦團圓、辭舊迎新！',
      en: 'Steaming Reunion Dinner! Families gather on New Year Eve to celebrate togetherness!'
    },
    beatSec: 1.06,
    pattern: ['drum', 'drum', 'gong', 'drum', 'gong']
  },
  {
    id: 'm2',
    questionId: 'cny-4',
    fallbackStamp: '💐',
    fallbackConcept: { zh: '新年祝賀禮儀', en: 'New Year Greetings' },
    title: { zh: '第二樂章《拱手拜年曲》', en: 'Movement 2 · New Year Greeting Bow' },
    speech: {
      zh: '大年初一向熊貓爺爺拜年！合拍敲響鑼鼓，醒獅便會開懷拱手作揖，祝賀長輩身體健康！',
      en: 'Greet Grandpa Panda on New Year Day! Hit the beats so the Lion bows joyfully with good health wishes!'
    },
    completeMsg: {
      zh: '真有禮貌！拱手向長輩祝賀「身體健康、龍馬精神」，讓熊貓爺爺笑開懷！',
      en: 'So polite! Bowing and wishing elders good health makes Grandpa Panda beam with joy!'
    },
    beatSec: 0.98,
    pattern: ['drum', 'gong', 'drum', 'gong', 'drum']
  },
  {
    id: 'm3',
    questionId: 'cny-5',
    fallbackStamp: '🙏',
    fallbackConcept: { zh: '雙手接利是禮儀', en: 'Polite Etiquette' },
    title: { zh: '第三樂章《雙手接利是》', en: 'Movement 3 · Catching Red Packets' },
    speech: {
      zh: '熊貓爺爺拋出金光閃閃的新春利是！配合鑼鼓與躍起節拍，用雙手恭敬接住並道謝！',
      en: 'Grandpa Panda tosses lucky red packets! Match the drum, gong, and leap beats to catch them with both paws!'
    },
    completeMsg: {
      zh: '好乖巧！雙手捧接利是並微笑向長輩道謝，是最有教養的新春禮儀！',
      en: 'Wonderful manners! Receiving red packets with both hands and saying thank you shows respect!'
    },
    beatSec: 0.94,
    pattern: ['gong', 'drum', 'gong', 'leap', 'drum', 'gong']
  },
  {
    id: 'm4',
    questionId: 'cny-3',
    fallbackStamp: '🦁',
    fallbackConcept: { zh: '舞獅賀歲習俗', en: 'Lion Dance Tradition' },
    title: { zh: '第四樂章《威風醒獅舞》', en: 'Movement 4 · Festive Lion Dance' },
    speech: {
      zh: '鑼鼓喧天賀新歲！快速跟上紅鼓、金鑼與躍起節奏，舞出威風凜凜的吉祥醒獅舞！',
      en: 'Drums and gongs roar! Follow the lively rhythm for a dazzling celebratory Lion Dance!'
    },
    completeMsg: {
      zh: '威風凜凜！舞獅伴隨鑼鼓跳躍賀歲，寓意驅邪納福、吉祥興旺！',
      en: 'Magnificent! The drum-accompanied Lion Dance brings joy, blessings, and good fortune!'
    },
    beatSec: 0.86,
    pattern: ['drum', 'drum', 'gong', 'leap', 'drum', 'gong']
  },
  {
    id: 'm5',
    questionId: 'cny-2',
    fallbackStamp: '🧧',
    fallbackConcept: { zh: '利是的祝福意義', en: 'Red Packets (Lai See)' },
    title: { zh: '第五樂章《高躍採青大結局》', en: 'Movement 5 · Grand Cai Qing Finale' },
    speech: {
      zh: '壓軸「採青」時刻到了！跟著鼓點與躍起節拍高高跳起，咬下翠綠生菜，灑下滿院祝福利是！',
      en: 'Grand Cai Qing Finale! Hit the crescendo leap beats to bite the hanging green lettuce and shower lucky red packets!'
    },
    completeMsg: {
      zh: '醒獅採青大成功！滿院新春利是寄託著長輩祝願平安健康成長的滿滿心意！',
      en: 'Cai Qing Success! Red packets carry elders\' warm wishes for safety, joy, and healthy growth!'
    },
    beatSec: 0.88,
    pattern: ['drum', 'gong', 'leap', 'drum', 'leap', 'leap']
  }
];

const COPY = {
  stageBadge: { zh: '3D 醒獅鑼鼓音遊', en: '3D Lion Dance Rhythm' },
  drumLabel: { zh: '紅鼓・咚', en: 'Red Drum' },
  drumKey: { zh: 'A / ←', en: 'A / ←' },
  gongLabel: { zh: '金鑼・鏘', en: 'Gold Gong' },
  gongKey: { zh: 'D / →', en: 'D / →' },
  leapLabel: { zh: '躍起・採青', en: 'Leap · Cai Qing' },
  leapKey: { zh: '空白 / ↑', en: 'Space / ↑' },
  hitNice: { zh: '好節拍！', en: 'Great Beat!' },
  hitLeap: { zh: '高躍採青！', en: 'High Leap!' },
  hitBow: { zh: '恭賀新禧！', en: 'Happy New Year!' },
  hitCatch: { zh: '雙手接福！', en: 'Polite Catch!' },
  missHint: { zh: '別著急，跟著節拍再試一次！', en: 'No rush—catch the next beat!' },
  speakerGrandpa: { zh: '熊貓爺爺', en: 'Grandpa Panda' },
  speakerMaster: { zh: '熊貓師傅', en: 'Master Panda' },
  progressLabel: { zh: '樂章節拍', en: 'Phrase Beats' },
  victoryBanner: { zh: '🦁 醒獅採青大成功・恭喜發財！', en: '🦁 Grand Cai Qing Success! Happy New Year!' }
};

function C(k) {
  return COPY[k]?.[getLang()] ?? COPY[k]?.zh ?? k;
}

// === PROCEDURAL TEXTURES ===

function createPlaqueTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  // Deep crimson lacquer background
  ctx.fillStyle = '#8b1414';
  ctx.fillRect(0, 0, 512, 160);

  // Ornate gold double frame
  ctx.strokeStyle = '#f4b942';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 492, 140);
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, 464, 112);

  // Corner auspicious flourishes
  const corners = [[32, 32], [480, 32], [32, 128], [480, 128]];
  ctx.fillStyle = '#ffd166';
  corners.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  // Crisp gold calligraphy
  ctx.fillStyle = '#ffe082';
  ctx.font = 'bold 74px "Noto Serif TC", "KaiTi", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('新春醒獅賀歲', 256, 84);

  const tex = new THREE.CanvasTexture(canvas);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCourtyardTileTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#6c2924';
  ctx.fillRect(0, 0, 256, 256);

  // Warm terracotta stone courtyard tiles
  const step = 64;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      const shade = ((x + y) / step) % 2 === 0 ? '#793129' : '#65241f';
      ctx.fillStyle = shade;
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }
  ctx.strokeStyle = 'rgba(244, 185, 66, 0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 256; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// === 3D MODELS ===

function createFestiveArchway() {
  const g = new THREE.Group();
  const redWood = stdMat(0xb8221e, 0.42, 0.08);
  const darkRed = stdMat(0x7c1512, 0.5, 0.06);
  const goldMat = stdMat(0xf4b942, 0.28, 0.45);
  const roofMat = stdMat(0xd98a1c, 0.36, 0.28);
  const stoneMat = stdMat(0xd8cbb8, 0.78, 0.04);

  // Twin tall pillars + carved stone bases
  [-5.2, 5.2].forEach((px) => {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.68, 0.65, 12), stoneMat);
    base.position.set(px, 0.32, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 6.2, 16), redWood);
    pillar.position.set(px, 3.4, 0);
    pillar.castShadow = true;
    g.add(pillar);

    // Gold decorative rings on pillars
    [1.6, 5.4].forEach((ry) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.05, 8, 18), goldMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(px, ry, 0);
      g.add(ring);
    });
  });

  // Lower & upper crossbeams
  const lowerBeam = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.42, 0.48), redWood);
  lowerBeam.position.set(0, 5.65, 0);
  lowerBeam.castShadow = true;
  g.add(lowerBeam);

  const upperBeam = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.38, 0.56), darkRed);
  upperBeam.position.set(0, 6.45, 0);
  g.add(upperBeam);

  // Curved golden pagoda eaves
  const roofCenter = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.36, 1.55), roofMat);
  roofCenter.position.set(0, 6.85, 0);
  roofCenter.castShadow = true;
  g.add(roofCenter);

  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 13.0, 10), goldMat);
  ridge.rotation.z = Math.PI / 2;
  ridge.position.set(0, 7.12, 0);
  g.add(ridge);

  // Upturned eaves tips
  [-6.65, 6.65].forEach((ex) => {
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.15, 6), goldMat);
    tip.position.set(ex, 7.18, 0);
    tip.rotation.z = ex < 0 ? 0.65 : -0.65;
    g.add(tip);
  });

  // Festive inscribed plaque
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: createPlaqueTexture(),
    roughness: 0.35,
    metalness: 0.15
  });
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.25, 0.16), [
    goldMat, goldMat, goldMat, goldMat, plaqueMat, darkRed
  ]);
  plaque.position.set(0, 6.08, 0.3);
  g.add(plaque);

  // Hanging swaying lanterns
  const lanterns = [];
  const lanternBodyMat = stdMat(0xe62e2d, 0.32, 0.08, {
    emissive: 0xc92018,
    emissiveIntensity: 0.55
  });
  [-4.1, -2.5, 2.5, 4.1].forEach((lx, idx) => {
    const pivot = new THREE.Group();
    pivot.position.set(lx, 5.45, 0.25);

    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.65, 6), goldMat);
    cord.position.y = -0.32;
    pivot.add(cord);

    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 14), lanternBodyMat);
    orb.scale.set(1.06, 0.86, 1.06);
    orb.position.y = -0.82;
    pivot.add(orb);

    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.1, 12), goldMat);
    capTop.position.y = -0.45;
    pivot.add(capTop);

    const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.1, 12), goldMat);
    capBot.position.y = -1.2;
    pivot.add(capBot);

    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.52, 8), stdMat(0xf4b942, 0.45));
    tassel.position.y = -1.5;
    pivot.add(tassel);

    g.add(pivot);
    lanterns.push({ pivot, phase: idx * 1.15 });
  });

  return { group: g, lanterns };
}

function createReunionTable() {
  const g = new THREE.Group();
  const tableMat = stdMat(0x8e241d, 0.45, 0.08);
  const goldMat = stdMat(0xf4b942, 0.28, 0.45);
  const potMat = stdMat(0xd62828, 0.35, 0.18, { emissive: 0x3a0705, emissiveIntensity: 0.15 });
  const soupMat = stdMat(0xf4a261, 0.3, 0.05, { emissive: 0xd96b27, emissiveIntensity: 0.2 });

  // Table pedestal & round top
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 1.05, 16), tableMat);
  leg.position.y = 0.52;
  leg.castShadow = true;
  g.add(leg);

  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.48, 0.18, 24), tableMat);
  top.position.y = 1.08;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.055, 8, 28), goldMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 1.12;
  g.add(rim);

  // Center Reunion Hotpot (暖鍋)
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.44, 0.38, 18), potMat);
  pot.position.set(0, 1.36, 0);
  pot.castShadow = true;
  g.add(pot);

  const potRim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.045, 8, 20), goldMat);
  potRim.rotation.x = Math.PI / 2;
  potRim.position.set(0, 1.55, 0);
  g.add(potRim);

  const soup = new THREE.Mesh(new THREE.CircleGeometry(0.5, 16), soupMat);
  soup.rotation.x = -Math.PI / 2;
  soup.position.set(0, 1.54, 0);
  g.add(soup);

  // Festive side dishes (Steamed fish, golden rice cakes, mandarin oranges)
  const dishGlowMats = [potMat, soupMat];
  const plateMat = stdMat(0xfff5e1, 0.45);
  const dishAngles = [0.4, 2.5, 4.5];
  dishAngles.forEach((ang, i) => {
    const px = Math.cos(ang) * 0.96;
    const pz = Math.sin(ang) * 0.96;
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.25, 0.06, 14), plateMat);
    plate.position.set(px, 1.2, pz);
    g.add(plate);

    if (i === 0) {
      // Steamed fish (年年有餘)
      const fishMat = stdMat(0xf4a261, 0.4, 0.06, { emissive: 0x000000, emissiveIntensity: 0 });
      dishGlowMats.push(fishMat);
      const fish = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), fishMat);
      fish.scale.set(1.4, 0.55, 0.72);
      fish.position.set(px, 1.28, pz);
      g.add(fish);
    } else if (i === 1) {
      // Golden New Year Rice Cake (年糕)
      const cakeMat = stdMat(0xf4b942, 0.35, 0.15, { emissive: 0x000000, emissiveIntensity: 0 });
      dishGlowMats.push(cakeMat);
      const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.14, 14), cakeMat);
      cake.position.set(px, 1.3, pz);
      g.add(cake);
    } else {
      // Lucky Mandarin Oranges (大吉大利)
      const orangeMat = stdMat(0xf77f00, 0.38, 0.05, { emissive: 0x000000, emissiveIntensity: 0 });
      dishGlowMats.push(orangeMat);
      [-0.1, 0.1, 0].forEach((ox, oi) => {
        const org = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), orangeMat);
        org.position.set(px + ox, 1.3 + (oi === 2 ? 0.12 : 0), pz + (oi === 2 ? 0 : 0.04));
        g.add(org);
      });
    }
  });

  // Rising steam puffs above the Reunion Hotpot
  const steamPuffs = [];
  const steamMat = new THREE.MeshBasicMaterial({
    color: 0xfff8ec,
    transparent: true,
    opacity: 0.45
  });
  for (let i = 0; i < 6; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.14 + (i % 3) * 0.04, 8, 8), steamMat.clone());
    puff.position.set((Math.random() - 0.5) * 0.45, 1.7 + i * 0.28, (Math.random() - 0.5) * 0.45);
    g.add(puff);
    steamPuffs.push({ mesh: puff, phase: i * 1.05, baseX: puff.position.x, baseZ: puff.position.z });
  }

  return { group: g, steamPuffs, dishGlowMats };
}

function createGrandpaPanda() {
  const grandpa = create3DPanda({ isDrummer: false, headbandColor: 0xf4b942, scale: 1.36 });
  if (grandpa.paddle) grandpa.paddle.visible = false;

  const goldMat = stdMat(0xf4b942, 0.22, 0.55);
  const redMat = stdMat(0xd62828, 0.35, 0.12);

  // Golden spectacles
  [-0.14, 0.14].forEach((gx) => {
    const lens = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 6, 16), goldMat);
    lens.position.set(gx, 0.04, 0.39);
    grandpa.head.add(lens);
  });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.018, 0.018), goldMat);
  bridge.position.set(0, 0.04, 0.39);
  grandpa.head.add(bridge);

  // Festive red brocade collar
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.065, 8, 18), redMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.64, 0);
  grandpa.group.add(collar);

  // Fan of lucky red packets held in paw
  const packetHand = new THREE.Group();
  packetHand.position.set(-0.46, 0.58, 0.34);
  for (let i = 0; i < 3; i++) {
    const pkt = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.32, 0.03), redMat);
    pkt.position.set((i - 1) * 0.09, (i - 1) * 0.02, i * 0.02);
    pkt.rotation.z = (i - 1) * -0.22;
    packetHand.add(pkt);

    const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.036, 10), goldMat);
    seal.rotation.x = Math.PI / 2;
    seal.position.set((i - 1) * 0.09, (i - 1) * 0.02, i * 0.02 + 0.005);
    packetHand.add(seal);
  }
  grandpa.group.add(packetHand);

  return { ...grandpa, packetHand };
}

function createArticulatedLionPanda() {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Base Panda Dancer
  const panda = create3DPanda({ isDrummer: false, headbandColor: 0xd62828, scale: 1.15 });
  if (panda.paddle) panda.paddle.visible = false;
  bodyPivot.add(panda.group);

  const redMat = stdMat(0xd62828, 0.34, 0.12);
  const goldMat = stdMat(0xf4b942, 0.25, 0.45);
  const creamMat = stdMat(0xfff7e6, 0.72, 0.04);
  const darkMat = stdMat(0x1f1b1a, 0.45, 0.15);
  const emeraldMat = stdMat(0x2d9d6f, 0.4, 0.12);
  const tongueMat = stdMat(0xf26a6a, 0.55);

  // Red-and-gold Lion Dance Cape draped behind panda
  const cape = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.68, 0.82, 16, 1, false, Math.PI * 0.4, Math.PI * 1.2), redMat);
  cape.position.set(0, 0.56, -0.18);
  cape.castShadow = true;
  bodyPivot.add(cape);

  const capeTrim = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.06, 8, 20), goldMat);
  capeTrim.rotation.x = Math.PI / 2;
  capeTrim.position.set(0, 0.2, -0.18);
  bodyPivot.add(capeTrim);

  // Articulated Swaying Lion Tail
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.35, -0.62);
  bodyPivot.add(tailPivot);

  const tailStem = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.48, 6, 10), redMat);
  tailStem.rotation.x = -0.85;
  tailStem.position.set(0, 0.14, -0.24);
  tailPivot.add(tailStem);

  const tailTuft = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), creamMat);
  tailTuft.position.set(0, 0.35, -0.52);
  tailPivot.add(tailTuft);

  // Articulated Twin Front Paws (for bowing & catching red packets!)
  const pawMat = stdMat(0x282524, 0.72);
  const leftPawPivot = new THREE.Group();
  leftPawPivot.position.set(-0.46, 0.65, 0.32);
  const leftPaw = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), pawMat);
  leftPaw.scale.set(1.1, 0.85, 1.3);
  leftPawPivot.add(leftPaw);
  bodyPivot.add(leftPawPivot);

  const rightPawPivot = new THREE.Group();
  rightPawPivot.position.set(0.46, 0.65, 0.32);
  const rightPaw = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), pawMat);
  rightPaw.scale.set(1.1, 0.85, 1.3);
  rightPawPivot.add(rightPaw);
  bodyPivot.add(rightPawPivot);

  // Caught Red Packet shown in paws during Movement 3!
  const heldPacket = new THREE.Group();
  const hpBody = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.07, 0.48), redMat);
  const hpSeal = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 12), goldMat);
  heldPacket.add(hpBody, hpSeal);
  heldPacket.position.set(0, 0.68, 0.66);
  heldPacket.visible = false;
  bodyPivot.add(heldPacket);

  // === OVERSIZED ARTICULATED 3D LION HEAD ===
  const lionHeadPivot = new THREE.Group();
  lionHeadPivot.position.set(0, 1.38, 0.16);
  bodyPivot.add(lionHeadPivot);

  // Main lacquered crimson head dome
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.76, 22, 18), redMat);
  skull.scale.set(1.16, 0.96, 1.05);
  skull.castShadow = true;
  lionHeadPivot.add(skull);

  // Golden auspicious horn (獨角) & forehead mirror (額鏡)
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.48, 12), goldMat);
  horn.position.set(0, 0.78, 0.2);
  horn.rotation.x = 0.25;
  lionHeadPivot.add(horn);

  const mirrorRim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.04, 8, 16), goldMat);
  mirrorRim.position.set(0, 0.4, 0.72);
  lionHeadPivot.add(mirrorRim);

  const mirrorGlass = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), stdMat(0xfffbe6, 0.1, 0.85));
  mirrorGlass.position.set(0, 0.4, 0.73);
  lionHeadPivot.add(mirrorGlass);

  // Big green-gold lion nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), emeraldMat);
  nose.scale.set(1.3, 0.85, 0.85);
  nose.position.set(0, 0.04, 0.8);
  lionHeadPivot.add(nose);

  // Fluffy cream-white mane puffs ringing the head
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), i % 2 === 0 ? creamMat : goldMat);
    puff.position.set(Math.cos(ang) * 0.82, Math.sin(ang) * 0.66 + 0.06, -0.15 + Math.sin(ang) * 0.1);
    lionHeadPivot.add(puff);
  }

  // Expressive Eyes with Animated Blinking Eyelids!
  const eyelids = [];
  [-0.36, 0.36].forEach((ex) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(ex, 0.24, 0.64);
    eyeGroup.rotation.y = ex < 0 ? -0.25 : 0.25;

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), creamMat);
    sclera.scale.set(1.05, 1, 0.75);
    eyeGroup.add(sclera);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), darkMat);
    pupil.position.set(0, 0, 0.11);
    eyeGroup.add(pupil);

    const sparkle = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), stdMat(0xffffff, 0.1, 0, { emissive: 0xffffff, emissiveIntensity: 0.8 }));
    sparkle.position.set(0.04, 0.05, 0.18);
    eyeGroup.add(sparkle);

    // Hinged upper eyelid hemisphere
    const lidPivot = new THREE.Group();
    const lid = new THREE.Mesh(
      new THREE.SphereGeometry(0.21, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      goldMat
    );
    lid.scale.set(1.06, 1.02, 0.82);
    lidPivot.add(lid);
    lidPivot.rotation.x = -0.78; // Open position
    eyeGroup.add(lidPivot);
    eyelids.push(lidPivot);

    // Fluffy golden eyebrow ridge
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.24, 6, 8), creamMat);
    brow.rotation.z = Math.PI / 2 + (ex < 0 ? 0.24 : -0.24);
    brow.position.set(0, 0.22, 0.04);
    eyeGroup.add(brow);

    lionHeadPivot.add(eyeGroup);
  });

  // Flapping Lion Ears
  const ears = [];
  [-0.78, 0.78].forEach((ex) => {
    const earPivot = new THREE.Group();
    earPivot.position.set(ex, 0.52, 0.08);
    const earOuter = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), redMat);
    earOuter.scale.set(0.9, 1.25, 0.4);
    earOuter.position.set(ex < 0 ? -0.1 : 0.1, 0.12, 0);
    const earRim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 6, 14), creamMat);
    earRim.position.set(ex < 0 ? -0.1 : 0.1, 0.12, 0.02);
    earPivot.add(earOuter, earRim);
    lionHeadPivot.add(earPivot);
    ears.push(earPivot);
  });

  // Hinged Lower Jaw (snaps open & closed on Gong & Cai Qing!)
  const jawPivot = new THREE.Group();
  jawPivot.position.set(0, -0.26, 0.25);
  lionHeadPivot.add(jawPivot);

  const lowerJaw = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.22, 0.68), redMat);
  lowerJaw.position.set(0, -0.1, 0.28);
  jawPivot.add(lowerJaw);

  const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), tongueMat);
  tongue.scale.set(1.25, 0.35, 1.2);
  tongue.position.set(0, 0.02, 0.34);
  jawPivot.add(tongue);

  // Upper & lower teeth
  [-0.24, 0, 0.24].forEach((tx) => {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.11, 0.08), creamMat);
    tooth.position.set(tx, 0.02, 0.58);
    jawPivot.add(tooth);
  });

  // Fluffy white chin beard
  [-0.24, 0, 0.24].forEach((bx) => {
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.32, 8), creamMat);
    beard.rotation.x = Math.PI;
    beard.position.set(bx, -0.32, 0.52);
    jawPivot.add(beard);
  });

  return {
    root,
    bodyPivot,
    lionHeadPivot,
    jawPivot,
    tailPivot,
    eyelids,
    ears,
    leftPawPivot,
    rightPawPivot,
    heldPacket
  };
}

function createHangingLettuce() {
  const pivot = new THREE.Group();
  const ribbonMat = stdMat(0xd62828, 0.4);
  const lettuceMat = stdMat(0x45b36b, 0.48, 0.04, { emissive: 0x1b5e34, emissiveIntensity: 0.35 });
  const leafLightMat = stdMat(0x74d993, 0.52, 0.04, { emissive: 0x267343, emissiveIntensity: 0.25 });
  const goldMat = stdMat(0xf4b942, 0.25, 0.45);

  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 8), ribbonMat);
  cord.position.y = -1.1;
  pivot.add(cord);

  const headGroup = new THREE.Group();
  headGroup.position.y = -2.25;
  pivot.add(headGroup);

  // Crisp layered green lettuce leaves (生菜)
  const core = new THREE.Mesh(new THREE.DodecahedronGeometry(0.52, 1), lettuceMat);
  headGroup.add(core);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), leafLightMat);
    leaf.scale.set(1.2, 0.75, 0.55);
    leaf.position.set(Math.cos(ang) * 0.34, -0.06 + (i % 2) * 0.14, Math.sin(ang) * 0.34);
    leaf.rotation.y = ang;
    headGroup.add(leaf);
  }

  // Red packet tucked inside the hanging lettuce!
  const redPkt = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.05), ribbonMat);
  redPkt.position.set(0, -0.1, 0.46);
  redPkt.rotation.z = 0.14;
  headGroup.add(redPkt);

  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 10), goldMat);
  seal.rotation.x = Math.PI / 2;
  seal.position.set(0, -0.1, 0.47);
  headGroup.add(seal);

  return { pivot, headGroup };
}

function createStageInstruments() {
  const redMat = stdMat(0xc92a2a, 0.38, 0.12);
  const creamMat = stdMat(0xfff3d6, 0.65);
  const woodMat = stdMat(0x6e3a20, 0.65);
  const goldMat = stdMat(0xf4b942, 0.2, 0.65, { emissive: 0x6b4700, emissiveIntensity: 0.2 });

  // Left: Red Lion Drum on wooden stand
  const drumGroup = new THREE.Group();
  const standL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.0, 0.9), woodMat);
  standL.position.set(-0.55, 0.5, 0);
  const standR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.0, 0.9), woodMat);
  standR.position.set(0.55, 0.5, 0);
  drumGroup.add(standL, standR);

  const drumBody = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.72, 20), redMat);
  drumBody.rotation.x = Math.PI / 2 - 0.35;
  drumBody.position.set(0, 1.05, 0);
  drumBody.castShadow = true;
  drumGroup.add(drumBody);

  const drumHead = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.76, 20), creamMat);
  drumHead.rotation.x = Math.PI / 2 - 0.35;
  drumHead.position.set(0, 1.05, 0);
  drumGroup.add(drumHead);

  // Right: Brass Gong on wooden frame
  const gongGroup = new THREE.Group();
  [-0.75, 0.75].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 2.0, 10), woodMat);
    post.position.set(px, 1.0, 0);
    gongGroup.add(post);
  });
  const crossbar = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.14, 0.16), redMat);
  crossbar.position.set(0, 1.98, 0);
  gongGroup.add(crossbar);

  const gongDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.08, 24), goldMat);
  gongDisc.rotation.x = Math.PI / 2;
  gongDisc.position.set(0, 1.18, 0);
  gongDisc.castShadow = true;
  gongGroup.add(gongDisc);

  const gongBoss = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), goldMat);
  gongBoss.scale.set(1, 1, 0.55);
  gongBoss.position.set(0, 1.18, 0.06);
  gongGroup.add(gongBoss);

  return { drumGroup, gongGroup, gongDisc };
}

function createRedPacketMesh() {
  const g = new THREE.Group();
  const env = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.045), stdMat(0xd62828, 0.32, 0.1, { emissive: 0x5c0b0b, emissiveIntensity: 0.25 }));
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.055, 10), stdMat(0xffd166, 0.22, 0.5));
  seal.rotation.x = Math.PI / 2;
  g.add(env, seal);
  return g;
}

// === MAIN EXPORT ===

export function mountLunarNewYear3D(containerEl, gameDef, onCompleteCallback) {
  const shell = create3DStageShell(containerEl, gameDef, onCompleteCallback, {
    skyColor: 0x3b1318,
    fogColor: 0x4b181d,
    fogNear: 24,
    fogFar: 95,
    hemiSky: 0xffe4a0,
    hemiGround: 0x5a1c1a,
    hemiIntensity: 1.08,
    sunColor: 0xfff1c4,
    sunIntensity: 1.38,
    sunPos: [12, 22, 16]
  });

  const { scene, camera, topLeftEl, bottomAreaEl } = shell;

  // Warm courtyard lantern point lights
  const warmLightL = new THREE.PointLight(0xffa94d, 1.6, 18);
  warmLightL.position.set(-4.2, 4.4, 0.8);
  scene.add(warmLightL);

  const warmLightR = new THREE.PointLight(0xffa94d, 1.6, 18);
  warmLightR.position.set(4.2, 4.4, 0.8);
  scene.add(warmLightR);

  // === BUILD FESTIVE 3D COURTYARD ===
  const floorMat = new THREE.MeshStandardMaterial({
    map: createCourtyardTileTexture(),
    roughness: 0.78,
    metalness: 0.05
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Center red-and-gold performance rug
  const rug = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.8, 0.05, 32), stdMat(0xa61e22, 0.72));
  rug.position.set(0, 0.025, 0.6);
  rug.receiveShadow = true;
  scene.add(rug);

  const rugBorder = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.06, 8, 36), stdMat(0xf4b942, 0.35, 0.35));
  rugBorder.rotation.x = Math.PI / 2;
  rugBorder.position.set(0, 0.05, 0.6);
  scene.add(rugBorder);

  // Red Wooden Archway behind center stage
  const archway = createFestiveArchway();
  archway.group.position.set(0, 0, -2.6);
  scene.add(archway.group);

  // Reunion Dinner Table on the left
  const reunionTable = createReunionTable();
  reunionTable.group.position.set(-4.35, 0, -0.5);
  scene.add(reunionTable.group);

  // Grandpa Panda holding red packets on the right
  const grandpa = createGrandpaPanda();
  grandpa.group.position.set(4.25, 0, -0.4);
  grandpa.group.rotation.y = -0.58;
  scene.add(grandpa.group);

  // Foreground festive Drum (left) & Brass Gong (right)
  const instruments = createStageInstruments();
  instruments.drumGroup.position.set(-3.1, 0, 2.25);
  instruments.drumGroup.rotation.y = 0.45;
  scene.add(instruments.drumGroup);

  instruments.gongGroup.position.set(3.15, 0, 2.25);
  instruments.gongGroup.rotation.y = -0.45;
  scene.add(instruments.gongGroup);

  // Hanging Green Lucky Lettuce (生菜採青) suspended above center stage!
  const lettuce = createHangingLettuce();
  lettuce.pivot.position.set(0, 6.2, 0.6);
  scene.add(lettuce.pivot);

  // Articulated 3D Lion Dance Panda center-stage
  const lion = createArticulatedLionPanda();
  lion.root.position.set(0, 0.05, 0.6);
  scene.add(lion.root);

  // Dynamic flying red packets & confetti
  const tossedPackets = [];
  const showerPackets = [];

  function spawnTossedRedPacket() {
    const mesh = createRedPacketMesh();
    const start = new THREE.Vector3(3.6, 1.35, -0.1);
    const end = new THREE.Vector3(0, 1.0, 1.1);
    mesh.position.copy(start);
    scene.add(mesh);
    tossedPackets.push({ mesh, start, end, t: 0, dur: 0.58 });
  }

  function spawnRedPacketShower(count = 26) {
    for (let i = 0; i < count; i++) {
      const mesh = createRedPacketMesh();
      mesh.position.set(
        (Math.random() - 0.5) * 9.5,
        5.5 + Math.random() * 3.8,
        -1.2 + Math.random() * 4.0
      );
      scene.add(mesh);
      showerPackets.push({
        mesh,
        vy: -(1.6 + Math.random() * 1.4),
        swayPhase: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 4.5
      });
    }
  }

  // === RHYTHM STATE ===
  let elapsed = 0;
  let movementIdx = 0;
  let phase = 'play'; // 'play' | 'transition' | 'victory'
  let transitionTimer = 0;
  let movementStartMs = performance.now();
  let hitsInMovement = 0;
  let missesInMovement = 0;
  let phraseClock = 0;
  let activeNotes = [];
  let nextNoteId = 1;
  let lettuceCaught = false;

  // Lion animation impulse timers
  const anim = {
    headYawTarget: 0,
    headYaw: 0,
    headNod: 0,
    blinkTimer: 0,
    jawOpen: 0,
    earWiggle: 0,
    leapY: 0,
    leapVy: 0,
    bowTimer: 0,
    catchTimer: 0,
    drumPulse: 0,
    gongPulse: 0,
    feastGlow: 0,
    grandpaCheer: 0,
    cameraPunch: 0
  };

  // === BUILD PERSISTENT RHYTHM BEAT HIGHWAY UI (NEVER DESTROYED/RECREATED!) ===
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    .cny-rhythm-wrap {
      width: 100%;
      max-width: 780px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 8px;
      pointer-events: auto;
      user-select: none;
    }
    .cny-highway-bar {
      position: relative;
      height: 66px;
      border-radius: 999px;
      background: linear-gradient(90deg, rgba(64, 16, 18, 0.92), rgba(38, 12, 14, 0.88));
      border: 2.5px solid rgba(244, 185, 66, 0.72);
      box-shadow: 0 10px 26px rgba(18, 5, 6, 0.55), inset 0 0 18px rgba(244, 185, 66, 0.16);
      overflow: hidden;
    }
    .cny-highway-lane {
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: 4px;
      transform: translateY(-50%);
      background: linear-gradient(90deg, rgba(255, 214, 102, 0.75), rgba(255, 214, 102, 0.16));
    }
    .cny-hit-ring {
      position: absolute;
      left: ${HIT_RING_PCT}%;
      top: 50%;
      width: 52px;
      height: 52px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      border: 4px solid #ffd166;
      background: radial-gradient(circle, rgba(255, 209, 102, 0.28), rgba(255, 209, 102, 0.04));
      box-shadow: 0 0 18px rgba(255, 209, 102, 0.8);
      z-index: 2;
      transition: transform 0.08s ease, box-shadow 0.08s ease;
    }
    .cny-hit-ring.pulse {
      transform: translate(-50%, -50%) scale(1.22);
      box-shadow: 0 0 30px rgba(255, 234, 140, 1);
    }
    .cny-notes-layer {
      position: absolute;
      inset: 0;
      z-index: 3;
      pointer-events: none;
    }
    .cny-note {
      position: absolute;
      top: 50%;
      width: 44px;
      height: 44px;
      margin-left: -22px;
      margin-top: -22px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.3rem;
      font-weight: 900;
      color: #fff;
      border: 3px solid #fff8dc;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
      will-change: left, transform, opacity;
    }
    .cny-note.drum {
      background: radial-gradient(circle at 35% 30%, #ff6b6b, #c92a2a);
    }
    .cny-note.gong {
      background: radial-gradient(circle at 35% 30%, #ffe066, #d98a1c);
      color: #422006;
    }
    .cny-note.leap {
      background: radial-gradient(circle at 35% 30%, #63e6be, #1e8755);
    }
    .cny-hit-callout {
      position: absolute;
      left: ${HIT_RING_PCT}%;
      top: 6px;
      transform: translateX(-50%);
      font-size: 0.78rem;
      font-weight: 900;
      color: #ffe89e;
      text-shadow: 0 2px 6px rgba(0, 0, 0, 0.8);
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.16s ease, transform 0.16s ease;
      z-index: 4;
      white-space: nowrap;
    }
    .cny-hit-callout.show {
      opacity: 1;
      transform: translateX(-50%) translateY(-2px);
    }
    .cny-progress-row {
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      gap: 6px;
      z-index: 4;
      background: rgba(28, 10, 11, 0.72);
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid rgba(244, 185, 66, 0.45);
    }
    .cny-pip {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: rgba(255, 240, 200, 0.22);
      border: 1.5px solid rgba(255, 214, 102, 0.55);
      transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
    }
    .cny-pip.lit {
      background: #ffd166;
      box-shadow: 0 0 10px rgba(255, 209, 102, 0.95);
      transform: scale(1.18);
    }
    .cny-btn-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
    .cny-hit-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 11px 12px;
      border-radius: 18px;
      border: 2.5px solid #ffe599;
      color: #fff;
      font-family: inherit;
      font-size: 0.96rem;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 6px 16px rgba(20, 6, 8, 0.42);
      transition: transform 0.08s ease, box-shadow 0.1s ease, filter 0.1s ease;
      touch-action: manipulation;
    }
    .cny-hit-btn.drum {
      background: linear-gradient(180deg, #e85046, #b8221e);
    }
    .cny-hit-btn.gong {
      background: linear-gradient(180deg, #f6c445, #c98212);
      color: #3d1e04;
    }
    .cny-hit-btn.leap {
      background: linear-gradient(180deg, #38b87c, #1d7a4f);
    }
    .cny-hit-btn:active,
    .cny-hit-btn.pressed {
      transform: scale(0.94) translateY(2px);
      filter: brightness(1.14);
      box-shadow: 0 2px 8px rgba(20, 6, 8, 0.4);
    }
    .cny-btn-key {
      font-size: 0.72rem;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.24);
      color: inherit;
      opacity: 0.92;
    }
    @media (max-width: 600px) {
      .cny-hit-btn {
        flex-direction: column;
        gap: 2px;
        padding: 9px 6px;
        font-size: 0.84rem;
      }
      .cny-highway-bar {
        height: 58px;
      }
    }
  `;
  document.head.appendChild(styleEl);

  bottomAreaEl.innerHTML = `
    <div class="cny-rhythm-wrap" id="cnyRhythmWrap">
      <div class="cny-highway-bar">
        <div class="cny-highway-lane"></div>
        <div class="cny-hit-ring" id="cnyHitRing"></div>
        <div class="cny-hit-callout" id="cnyHitCallout"></div>
        <div class="cny-notes-layer" id="cnyNotesLayer"></div>
        <div class="cny-progress-row" id="cnyProgressRow">
          ${Array.from({ length: HITS_PER_MOVEMENT }, () => '<span class="cny-pip"></span>').join('')}
        </div>
      </div>
      <div class="cny-btn-row">
        <button type="button" class="cny-hit-btn drum" id="cnyBtnDrum" data-hit="drum">
          <span class="cny-btn-icon">🔴</span>
          <span class="cny-btn-label" id="cnyLblDrum"></span>
          <span class="cny-btn-key" id="cnyKeyDrum"></span>
        </button>
        <button type="button" class="cny-hit-btn gong" id="cnyBtnGong" data-hit="gong">
          <span class="cny-btn-icon">🟡</span>
          <span class="cny-btn-label" id="cnyLblGong"></span>
          <span class="cny-btn-key" id="cnyKeyGong"></span>
        </button>
        <button type="button" class="cny-hit-btn leap" id="cnyBtnLeap" data-hit="leap">
          <span class="cny-btn-icon">🟢</span>
          <span class="cny-btn-label" id="cnyLblLeap"></span>
          <span class="cny-btn-key" id="cnyKeyLeap"></span>
        </button>
      </div>
    </div>
  `;

  const hitRingEl = bottomAreaEl.querySelector('#cnyHitRing');
  const hitCalloutEl = bottomAreaEl.querySelector('#cnyHitCallout');
  const notesLayerEl = bottomAreaEl.querySelector('#cnyNotesLayer');
  const pipEls = Array.from(bottomAreaEl.querySelectorAll('.cny-pip'));
  const btnEls = {
    drum: bottomAreaEl.querySelector('#cnyBtnDrum'),
    gong: bottomAreaEl.querySelector('#cnyBtnGong'),
    leap: bottomAreaEl.querySelector('#cnyBtnLeap')
  };

  let calloutTimeout = null;
  let ringTimeout = null;

  function showCallout(text) {
    if (!hitCalloutEl) return;
    hitCalloutEl.textContent = text;
    hitCalloutEl.classList.add('show');
    if (calloutTimeout) clearTimeout(calloutTimeout);
    calloutTimeout = setTimeout(() => {
      hitCalloutEl.classList.remove('show');
    }, 520);
  }

  function pulseHitRing() {
    if (!hitRingEl) return;
    hitRingEl.classList.add('pulse');
    if (ringTimeout) clearTimeout(ringTimeout);
    ringTimeout = setTimeout(() => {
      hitRingEl.classList.remove('pulse');
    }, 120);
  }

  function flashButton(type) {
    const el = btnEls[type];
    if (!el) return;
    el.classList.add('pressed');
    setTimeout(() => el.classList.remove('pressed'), 120);
  }

  function updateProgressPips() {
    pipEls.forEach((pip, idx) => {
      pip.classList.toggle('lit', idx < hitsInMovement);
    });
  }

  function updateStaticLabels() {
    const mv = MOVEMENTS[Math.min(movementIdx, MOVEMENTS.length - 1)];
    topLeftEl.innerHTML = `<div class="db3d-act-pill">🦁 ${C('stageBadge')} · ${L(mv.title)}</div>`;
    const lblDrum = bottomAreaEl.querySelector('#cnyLblDrum');
    const lblGong = bottomAreaEl.querySelector('#cnyLblGong');
    const lblLeap = bottomAreaEl.querySelector('#cnyLblLeap');
    const keyDrum = bottomAreaEl.querySelector('#cnyKeyDrum');
    const keyGong = bottomAreaEl.querySelector('#cnyKeyGong');
    const keyLeap = bottomAreaEl.querySelector('#cnyKeyLeap');
    if (lblDrum) lblDrum.textContent = C('drumLabel');
    if (lblGong) lblGong.textContent = C('gongLabel');
    if (lblLeap) lblLeap.textContent = C('leapLabel');
    if (keyDrum) keyDrum.textContent = C('drumKey');
    if (keyGong) keyGong.textContent = C('gongKey');
    if (keyLeap) keyLeap.textContent = C('leapKey');
  }

  function clearActiveNotes() {
    activeNotes.forEach((n) => {
      if (n.el && n.el.parentNode) n.el.parentNode.removeChild(n.el);
    });
    activeNotes = [];
  }

  function schedulePhraseNotes(startOffsetSec = 1.45) {
    const mv = MOVEMENTS[movementIdx];
    const icons = { drum: '🥁', gong: '🔔', leap: '🥬' };
    mv.pattern.forEach((type, idx) => {
      const targetTime = phraseClock + startOffsetSec + idx * mv.beatSec;
      const el = document.createElement('div');
      el.className = `cny-note ${type}`;
      el.textContent = icons[type];
      el.style.left = '110%';
      notesLayerEl.appendChild(el);
      activeNotes.push({
        id: nextNoteId++,
        type,
        targetTime,
        hit: false,
        missed: false,
        el
      });
    });
  }

  function startMovement(idx) {
    movementIdx = idx;
    phase = 'play';
    hitsInMovement = 0;
    missesInMovement = 0;
    phraseClock = 0;
    movementStartMs = performance.now();
    clearActiveNotes();
    updateProgressPips();
    updateStaticLabels();

    const mv = MOVEMENTS[movementIdx];
    const speaker = movementIdx === 1 || movementIdx === 2 ? COPY.speakerGrandpa : COPY.speakerMaster;
    shell.setSpeech(mv.speech, speaker);
    schedulePhraseNotes(1.55);
  }

  function triggerLionAction(type, isMatchedHit) {
    const lionPos = new THREE.Vector3(0, 1.8, 0.6);

    if (type === 'drum') {
      Audio.playDrum(true);
      anim.headYawTarget = -0.42;
      anim.headNod = 0.25;
      anim.blinkTimer = 0.22;
      anim.earWiggle = 0.35;
      anim.drumPulse = 1.0;
      if (isMatchedHit) {
        shell.spawnBurst(new THREE.Vector3(-3.1, 1.35, 2.25), 0xe63946, 12, 4.0, 3.2);
      }
    } else if (type === 'gong') {
      Audio.playGong();
      anim.headYawTarget = 0.42;
      anim.jawOpen = 0.72;
      anim.earWiggle = 0.4;
      anim.gongPulse = 1.0;
      if (isMatchedHit) {
        shell.spawnBurst(new THREE.Vector3(3.15, 1.35, 2.25), 0xffd166, 14, 4.4, 3.4);
      }
    } else if (type === 'leap') {
      Audio.playJump();
      anim.leapVy = movementIdx === 4 ? 10.6 : 8.6;
      anim.jawOpen = 0.65;
      anim.headYawTarget = 0;
      anim.earWiggle = 0.48;
      shell.spawnBurst(lionPos.clone().setY(0.4), 0x52b788, 12, 4.2, 3.6);
      if (isMatchedHit) {
        shell.spawnBurst(lionPos.clone().setY(2.8), 0xffd166, 16, 4.8, 4.0);
      }
    }

    // Movement-specific cultural staging reactions on matched hits!
    if (isMatchedHit) {
      anim.cameraPunch = 0.24;
      anim.grandpaCheer = 0.65;
      if (movementIdx === 0) {
        anim.feastGlow = Math.min(1, anim.feastGlow + 0.32);
        shell.spawnBurst(new THREE.Vector3(-4.35, 1.9, -0.5), 0xffd166, 12, 3.2, 3.4);
      } else if (movementIdx === 1) {
        anim.bowTimer = 0.55;
      } else if (movementIdx === 2) {
        anim.catchTimer = 0.65;
        spawnTossedRedPacket();
      } else if (movementIdx === 3) {
        shell.spawnBurst(new THREE.Vector3(0, 2.6, 0.6), 0xe63946, 16, 5.6, 4.5);
        shell.spawnBurst(new THREE.Vector3(0, 2.6, 0.6), 0xffd166, 16, 5.6, 4.5);
      } else if (movementIdx === 4) {
        anim.leapVy = Math.max(anim.leapVy, 10.8);
        shell.spawnBurst(new THREE.Vector3(0, 3.8, 0.6), 0x52b788, 16, 5.2, 4.2);
      }
    }
  }

  function completeCurrentMovement() {
    const mv = MOVEMENTS[movementIdx];
    const q = (gameDef.questions || []).find((item) => item.id === mv.questionId) || {
      id: mv.questionId,
      concept: mv.fallbackConcept,
      stamp: mv.fallbackStamp
    };

    const responseMs = Math.max(500, Math.round(performance.now() - movementStartMs));
    shell.logAndUnlock({
      questionId: q.id,
      concept: q.concept,
      stamp: q.stamp,
      correct: true,
      responseMs,
      hadMistake: missesInMovement > 3
    });

    clearActiveNotes();
    Audio.playCorrect();
    shell.showToast(`✨ ${L(mv.completeMsg)}`, true, 3.4);

    if (movementIdx === 0) {
      anim.feastGlow = 1.0;
    }

    if (movementIdx + 1 < MOVEMENTS.length) {
      phase = 'transition';
      transitionTimer = 1.75;
      shell.spawnBurst(new THREE.Vector3(0, 2.2, 0.6), 0xffd166, 26, 6.2, 4.8);
    } else {
      // Grand Cai Qing Finale!
      phase = 'victory';
      lettuceCaught = true;
      anim.leapVy = 11.4;
      anim.jawOpen = 0.85;
      lettuce.headGroup.visible = false;
      shell.spawnBurst(new THREE.Vector3(0, 4.0, 0.6), 0x52b788, 30, 6.8, 5.0);
      shell.spawnBurst(new THREE.Vector3(0, 4.0, 0.6), 0xffd166, 30, 7.2, 5.2);
      shell.spawnBurst(new THREE.Vector3(0, 3.8, 0.6), 0xe63946, 24, 6.5, 4.6);
      spawnRedPacketShower(28);
      shell.finishGame(C('victoryBanner'), 2400);
    }
  }

  function handlePercussionInput(type) {
    if (shell.isDestroyed || phase === 'victory') return;
    flashButton(type);

    if (phase !== 'play') {
      triggerLionAction(type, false);
      return;
    }

    // Find closest unhit note of matching type within ±HIT_WINDOW
    let bestNote = null;
    let bestDiff = Infinity;
    for (const n of activeNotes) {
      if (n.hit || n.missed || n.type !== type) continue;
      const diff = Math.abs(n.targetTime - phraseClock);
      if (diff <= HIT_WINDOW && diff < bestDiff) {
        bestDiff = diff;
        bestNote = n;
      }
    }

    if (bestNote) {
      bestNote.hit = true;
      if (bestNote.el && bestNote.el.parentNode) {
        bestNote.el.parentNode.removeChild(bestNote.el);
      }
      hitsInMovement += 1;
      updateProgressPips();
      pulseHitRing();
      triggerLionAction(type, true);

      if (movementIdx === 1) showCallout(C('hitBow'));
      else if (movementIdx === 2) showCallout(C('hitCatch'));
      else if (type === 'leap') showCallout(C('hitLeap'));
      else showCallout(C('hitNice'));

      if (hitsInMovement >= HITS_PER_MOVEMENT) {
        completeCurrentMovement();
      }
    } else {
      // Tactile free-play feedback without harsh punishment!
      triggerLionAction(type, false);
    }
  }

  // Bind persistent button listeners (pointerdown for zero-latency tactile response)
  function onBtnPointerDown(e) {
    e.preventDefault();
    const type = e.currentTarget.getAttribute('data-hit');
    if (type) handlePercussionInput(type);
  }
  Object.values(btnEls).forEach((btn) => {
    btn?.addEventListener('pointerdown', onBtnPointerDown);
  });

  function onKeyDown(e) {
    if (shell.isDestroyed || e.repeat) return;
    const key = e.key;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', ' '].includes(key)) {
      e.preventDefault();
    }
    if (key === 'a' || key === 'A' || key === 'ArrowLeft') {
      handlePercussionInput('drum');
    } else if (key === 'd' || key === 'D' || key === 'ArrowRight') {
      handlePercussionInput('gong');
    } else if (key === ' ' || key === 'ArrowUp' || key === 'w' || key === 'W') {
      handlePercussionInput('leap');
    }
  }
  window.addEventListener('keydown', onKeyDown, { passive: false });

  // Kick off Movement 1!
  startMovement(0);

  // === MAIN 3D + RHYTHM ANIMATION LOOP ===
  shell.startLoop((dt) => {
    elapsed += dt;

    // 1. Rhythm Highway Clock & Note Motion
    if (phase === 'play') {
      phraseClock += dt;
      let pendingCount = 0;

      for (const n of activeNotes) {
        if (n.hit || n.missed) continue;
        const timeUntilHit = n.targetTime - phraseClock;

        if (timeUntilHit < -HIT_WINDOW) {
          n.missed = true;
          missesInMovement += 1;
          if (n.el) {
            n.el.style.opacity = '0.25';
            setTimeout(() => {
              if (n.el && n.el.parentNode) n.el.parentNode.removeChild(n.el);
            }, 160);
          }
          if (missesInMovement === 2 || missesInMovement === 5) {
            showCallout(C('missHint'));
          }
          continue;
        }

        pendingCount += 1;
        const pct = HIT_RING_PCT + (timeUntilHit / TRACK_LEAD_SEC) * (100 - HIT_RING_PCT);
        if (n.el) {
          n.el.style.left = `${pct.toFixed(2)}%`;
          const nearScale = Math.abs(timeUntilHit) <= HIT_WINDOW ? 1.14 : 1.0;
          n.el.style.transform = `scale(${nearScale})`;
          n.el.style.opacity = pct > 104 ? '0' : '1';
        }
      }

      // Seamlessly loop/extend phrase until player lands HITS_PER_MOVEMENT hits!
      if (pendingCount === 0 && hitsInMovement < HITS_PER_MOVEMENT) {
        clearActiveNotes();
        schedulePhraseNotes(0.92);
      }
    } else if (phase === 'transition') {
      transitionTimer -= dt;
      if (transitionTimer <= 0) {
        startMovement(movementIdx + 1);
      }
    }

    // 2. Lion Dance Articulated 3D Animation
    anim.headYaw += (anim.headYawTarget - anim.headYaw) * Math.min(1, dt * 12);
    anim.headYawTarget *= Math.max(0, 1 - dt * 3.5);
    anim.headNod *= Math.max(0, 1 - dt * 7);
    anim.jawOpen *= Math.max(0, 1 - dt * 6.5);
    anim.earWiggle *= Math.max(0, 1 - dt * 6);
    anim.blinkTimer = Math.max(0, anim.blinkTimer - dt);
    anim.bowTimer = Math.max(0, anim.bowTimer - dt);
    anim.catchTimer = Math.max(0, anim.catchTimer - dt);
    anim.drumPulse = Math.max(0, anim.drumPulse - dt * 5);
    anim.gongPulse = Math.max(0, anim.gongPulse - dt * 4);
    anim.grandpaCheer = Math.max(0, anim.grandpaCheer - dt * 2.5);
    anim.cameraPunch = Math.max(0, anim.cameraPunch - dt * 3.2);

    // Lion vertical leap physics
    if (anim.leapY > 0 || anim.leapVy > 0) {
      anim.leapVy -= 26 * dt;
      anim.leapY += anim.leapVy * dt;
      if (anim.leapY <= 0) {
        anim.leapY = 0;
        anim.leapVy = 0;
      }
    }

    const idleBounce = Math.abs(Math.sin(elapsed * 4.2)) * 0.08;
    lion.root.position.y = 0.05 + anim.leapY + idleBounce;

    // Bowing toward Grandpa Panda in Movement 2
    const bowPitch = anim.bowTimer > 0 ? Math.sin((anim.bowTimer / 0.55) * Math.PI) * 0.42 : 0;
    const bowYaw = anim.bowTimer > 0 ? Math.sin((anim.bowTimer / 0.55) * Math.PI) * 0.35 : 0;
    lion.bodyPivot.rotation.x = bowPitch;
    lion.bodyPivot.rotation.y = bowYaw;

    // Lion head swing, nod & playful tilt
    lion.lionHeadPivot.rotation.y = anim.headYaw + Math.sin(elapsed * 2.6) * 0.06;
    lion.lionHeadPivot.rotation.x = anim.headNod + (anim.leapY > 0.2 ? -0.28 : 0);
    lion.lionHeadPivot.rotation.z = -anim.headYaw * 0.25 + Math.sin(elapsed * 3.8) * 0.04;

    // Blinking eyes (auto idle blink + drum hit blink)
    const periodicBlink = Math.sin(elapsed * 1.9) > 0.97 ? 0.65 : 0;
    const lidAngle = anim.blinkTimer > 0 ? 0.12 : -0.78 + periodicBlink * 0.85;
    lion.eyelids.forEach((lid) => {
      lid.rotation.x += (lidAngle - lid.rotation.x) * Math.min(1, dt * 22);
    });

    // Jaw chomp
    lion.jawPivot.rotation.x = anim.jawOpen * 0.58 + Math.abs(Math.sin(elapsed * 4.2)) * 0.06;

    // Flapping ears & swaying tail
    const earWave = Math.sin(elapsed * 14) * anim.earWiggle * 0.35;
    lion.ears[0].rotation.z = 0.12 + earWave;
    lion.ears[1].rotation.z = -0.12 - earWave;
    lion.tailPivot.rotation.y = Math.sin(elapsed * 6.5) * 0.45;

    // Twin paws lift for Bowing (M2) or Catching Red Packets (M3)
    const pawLift = anim.catchTimer > 0 ? 0.45 : (anim.bowTimer > 0 ? 0.35 : 0);
    const pawIn = anim.catchTimer > 0 || anim.bowTimer > 0 ? 0.24 : 0;
    lion.leftPawPivot.position.x = -0.46 + pawIn;
    lion.leftPawPivot.position.y = 0.65 + pawLift;
    lion.rightPawPivot.position.x = 0.46 - pawIn;
    lion.rightPawPivot.position.y = 0.65 + pawLift;
    lion.heldPacket.visible = anim.catchTimer > 0.05;

    // 3. Stage Props Animation
    // Hanging lanterns gentle sway
    archway.lanterns.forEach((l) => {
      l.pivot.rotation.z = Math.sin(elapsed * 1.8 + l.phase) * 0.09;
    });

    // Hanging lucky lettuce gentle sway
    if (!lettuceCaught) {
      lettuce.pivot.rotation.z = Math.sin(elapsed * 2.2) * 0.07;
      lettuce.headGroup.rotation.y = elapsed * 0.9;
    }

    // Reunion table glow & rising steam
    const steamBoost = 1 + anim.feastGlow * 1.6;
    reunionTable.steamPuffs.forEach((s) => {
      const cycle = ((elapsed * 0.75 * steamBoost + s.phase) % 1.8) / 1.8;
      s.mesh.position.y = 1.65 + cycle * (1.2 + anim.feastGlow * 0.7);
      s.mesh.position.x = s.baseX + Math.sin(elapsed * 2.2 + s.phase) * 0.12;
      s.mesh.scale.setScalar(0.6 + cycle * (0.9 + anim.feastGlow * 0.5));
      s.mesh.material.opacity = (1 - cycle) * (0.28 + anim.feastGlow * 0.42);
    });
    reunionTable.dishGlowMats.forEach((m) => {
      if (m.emissive) {
        m.emissive.setHex(0xffb703);
        m.emissiveIntensity = 0.1 + anim.feastGlow * 0.45;
      }
    });

    // Grandpa Panda cheerful nod & packet wave
    grandpa.head.rotation.z = Math.sin(elapsed * 2.8) * 0.08;
    grandpa.group.position.y = Math.abs(Math.sin(elapsed * 5.2)) * (0.04 + anim.grandpaCheer * 0.16);
    grandpa.packetHand.rotation.z = Math.sin(elapsed * 4.5) * (0.14 + anim.grandpaCheer * 0.35);

    // Foreground Drum & Gong tactile pulse
    instruments.drumGroup.scale.setScalar(1 + anim.drumPulse * 0.16);
    instruments.gongDisc.rotation.y = Math.sin(elapsed * 28) * anim.gongPulse * 0.22;
    instruments.gongGroup.scale.setScalar(1 + anim.gongPulse * 0.12);

    // Tossed red packets (Grandpa -> Lion paws)
    for (let i = tossedPackets.length - 1; i >= 0; i--) {
      const p = tossedPackets[i];
      p.t += dt / p.dur;
      if (p.t >= 1) {
        scene.remove(p.mesh);
        tossedPackets.splice(i, 1);
        shell.spawnBurst(new THREE.Vector3(0, 1.05, 1.15), 0xffd166, 12, 3.6, 3.0);
        continue;
      }
      p.mesh.position.lerpVectors(p.start, p.end, p.t);
      p.mesh.position.y += Math.sin(p.t * Math.PI) * 1.9;
      p.mesh.rotation.y += dt * 7;
      p.mesh.rotation.z += dt * 5;
    }

    // Grand Finale Red Packet Shower
    showerPackets.forEach((sp) => {
      sp.mesh.position.y += sp.vy * dt;
      sp.mesh.position.x += Math.sin(elapsed * 2.5 + sp.swayPhase) * 0.9 * dt;
      sp.mesh.rotation.x += sp.rotSpeed * dt;
      sp.mesh.rotation.y += sp.rotSpeed * 0.8 * dt;
      if (sp.mesh.position.y < 0.25) {
        sp.mesh.position.y = 7.2 + Math.random() * 2.0;
      }
    });

    // 4. Dynamic Festive Camera Framing
    if (phase === 'victory') {
      const orbitAngle = Math.sin(elapsed * 0.85) * 0.55;
      camera.position.lerp(
        new THREE.Vector3(Math.sin(orbitAngle) * 10.2, 4.4, Math.cos(orbitAngle) * 10.2),
        Math.min(1, dt * 3.5)
      );
      camera.lookAt(0, 2.35, 0.2);
    } else {
      const targetZ = 10.4 - anim.cameraPunch * 0.7;
      const targetY = 3.65 + anim.leapY * 0.16;
      camera.position.lerp(new THREE.Vector3(0, targetY, targetZ), Math.min(1, dt * 6));
      camera.lookAt(0, 2.05 + anim.leapY * 0.14, 0.1);
    }
  });

  return {
    refreshLanguage() {
      shell.renderStampsBar();
      updateStaticLabels();
      if (phase === 'play' || phase === 'transition') {
        const mv = MOVEMENTS[Math.min(movementIdx, MOVEMENTS.length - 1)];
        const speaker = movementIdx === 1 || movementIdx === 2 ? COPY.speakerGrandpa : COPY.speakerMaster;
        shell.setSpeech(mv.speech, speaker);
      }
    },
    destroy() {
      if (calloutTimeout) clearTimeout(calloutTimeout);
      if (ringTimeout) clearTimeout(ringTimeout);
      clearActiveNotes();
      Object.values(btnEls).forEach((btn) => {
        btn?.removeEventListener('pointerdown', onBtnPointerDown);
      });
      window.removeEventListener('keydown', onKeyDown);
      if (styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
      shell.destroy();
    }
  };
}
