// Flagship Zero-Quiz 3D Game 2: 中秋節 — 熊貓 3D 月夜竹彈弓大作戰
// Angry Birds-style 3D Parabolic Physics Slingshot in a moonlit Chinese courtyard!
// Drag on the 3D canvas (or use permanent aim buttons / Arrow-WASD + Space) to aim with a live 3D trajectory arc
// and launch glowing 3D lanterns & mooncakes to light up 5 Mid-Autumn cultural targets!

import { THREE, stdMat, create3DStageShell } from './shared3D.js';
import { create3DPanda } from './dragonBoat3D/models.js';
import { L, getLang } from '../i18n.js';
import * as Audio from '../audio.js';

const GRAVITY = 14.0;
const SLING_BASE = new THREE.Vector3(0, 1.4, 14);
const LAUNCH_ORIGIN = new THREE.Vector3(0, 2.35, 14);
const DEFAULT_YAW = 0;
const DEFAULT_PITCH = 0.44;
const DEFAULT_POWER = 26;
const HIT_RADIUS = 2.6;

const COPY = {
  topBadge: {
    zh: '🌕 中秋節｜3D 月夜竹彈弓',
    en: '🌕 Mid-Autumn · 3D Moonlit Slingshot'
  },
  introSpeech: {
    zh: '中秋月圓夜！拖曳畫面拉動竹彈弓（或按方向鍵與按鈕）瞄準夜空，發射花燈與月餅點亮五個中秋目標！',
    en: 'Drag the canvas to pull the bamboo slingshot (or use the aim buttons / arrow keys) and launch lanterns to light all 5 Mid-Autumn targets!'
  },
  bellUnlockedSpeech: {
    zh: '太棒了！四個中秋目標已全部點亮！快瞄準滿月前的金色團圓鐘，一舉敲響中秋慶典！',
    en: 'Awesome! All 4 courtyard & moon targets are lit! Now aim for the Golden Reunion Bell in front of the Full Moon!'
  },
  bellLockedToast: {
    zh: '🔔 請先點亮庭院與月宮的四個中秋目標，再敲響滿月團圓金鐘！',
    en: '🔔 Light the 4 courtyard & moon targets first, then ring the Golden Reunion Bell!'
  },
  missToast: {
    zh: '✨ 差一點點！微調瞄準弧線再發射一次吧！',
    en: '✨ Almost! Adjust your golden arc and launch again!'
  },
  launchBtn: { zh: '發射！', en: 'LAUNCH!' },
  aimHint: { zh: '拖曳拉弓 / 按鍵瞄準', en: 'Drag or Tap to Aim' },
  bellLockedTag: { zh: '🔒 滿月團圓金鐘', en: '🔒 Reunion Bell' },
  litTagPrefix: { zh: '✓ ', en: '✓ ' },
  victoryBanner: {
    zh: '🌕 滿月團圓金鐘響徹夜空・中秋節快樂！',
    en: '🌕 Golden Reunion Bell Rings! Happy Mid-Autumn!'
  }
};

const TARGET_DEFS = [
  {
    key: 'pagoda_lantern',
    questionId: 'ma-3',
    pos: new THREE.Vector3(-8.5, 5.4, -2.0),
    labelPosOffset: new THREE.Vector3(0, 2.25, 0),
    radius: 2.6,
    isFinal: false,
    shortLabel: { zh: '🏮 屋簷彩燈', en: '🏮 Roof Lantern' },
    hitSpeech: {
      zh: '屋簷花燈點亮了！中秋夜晚提燈籠、賞明月與猜燈謎，處處洋溢溫馨歡笑！',
      en: 'The pagoda lantern is glowing! Carrying lanterns under the full moon fills Mid-Autumn night with joy!'
    },
    hitToast: { zh: '🏮 提燈籠與賞月活動！', en: '🏮 Lanterns & Moon-gazing!' }
  },
  {
    key: 'mooncake_table',
    questionId: 'ma-2',
    pos: new THREE.Vector3(8.0, 3.0, -1.0),
    labelPosOffset: new THREE.Vector3(0, 2.15, 0),
    radius: 2.6,
    isFinal: false,
    shortLabel: { zh: '🥮 賞月餅桌', en: '🥮 Mooncake Table' },
    hitSpeech: {
      zh: '金黃月餅擺滿團圓桌！圓圓的香甜月餅是中秋節最具代表性的傳統應節食品！',
      en: 'Golden mooncakes fill the courtyard table! Round mooncakes are the iconic Mid-Autumn treat!'
    },
    hitToast: { zh: '🥮 應節食品：月餅！', en: '🥮 Festive Food: Mooncakes!' }
  },
  {
    key: 'jade_rabbit',
    questionId: 'ma-4',
    pos: new THREE.Vector3(7.5, 9.2, -10.5),
    labelPosOffset: new THREE.Vector3(0, 2.35, 0),
    radius: 2.7,
    isFinal: false,
    shortLabel: { zh: '🐇 玉兔雲台', en: '🐇 Jade Rabbit' },
    hitSpeech: {
      zh: '雪白玉兔歡喜跳躍！傳說中可愛的月宮玉兔長伴嫦娥身旁，為中秋增添童話色彩！',
      en: "The Jade Rabbit hops with joy! In legend, the gentle Jade Rabbit keeps Chang'e company on the moon!"
    },
    hitToast: { zh: '🐇 月宮玉兔傳說！', en: '🐇 Jade Rabbit Legend!' }
  },
  {
    key: 'change_pavilion',
    questionId: 'ma-1',
    pos: new THREE.Vector3(-7.5, 9.6, -11.0),
    labelPosOffset: new THREE.Vector3(0, 2.55, 0),
    radius: 2.7,
    isFinal: false,
    shortLabel: { zh: '🌙 嫦娥月閣', en: "🌙 Chang'e Pavilion" },
    hitSpeech: {
      zh: '仙帶翩翩起舞！「嫦娥奔月」是代代相傳、家喻戶曉的中秋神話故事！',
      en: "Silk ribbons dance in the moonlight! Chang'e flying to the moon is the beloved Mid-Autumn legend!"
    },
    hitToast: { zh: '🌙 嫦娥奔月故事！', en: "🌙 Legend of Chang'e!" }
  },
  {
    key: 'reunion_bell',
    questionId: 'ma-5',
    pos: new THREE.Vector3(0, 11.2, -14.5),
    labelPosOffset: new THREE.Vector3(0, 2.85, 0),
    radius: 2.8,
    isFinal: true,
    shortLabel: { zh: '🌕 滿月團圓金鐘', en: '🌕 Reunion Bell' },
    hitSpeech: {
      zh: '金鐘宏亮鳴響！農曆八月十五圓月高掛，象徵「人月兩團圓」的珍貴親情！',
      en: 'The Golden Bell rings across the sky! The full moon symbolizes warm family reunion!'
    },
    hitToast: { zh: '🌕 中秋團圓寓意！', en: '🌕 Symbol of Reunion!' }
  }
];

function C(k) {
  return COPY[k]?.[getLang()] ?? COPY[k]?.zh ?? k;
}

// === 3D ARCHITECTURAL & CULTURAL MODEL BUILDERS ===

function buildCloudCluster(scale = 1, tint = 0xeef2ff) {
  const g = new THREE.Group();
  const mat = stdMat(tint, 0.72, 0.04, { emissive: 0x3b4c8a, emissiveIntensity: 0.28 });
  const puffs = [
    [0, 0, 0, 1.45],
    [-1.15, -0.15, 0.1, 1.05],
    [1.15, -0.12, -0.1, 1.1],
    [-0.55, 0.45, -0.15, 0.95],
    [0.6, 0.4, 0.15, 0.95]
  ];
  puffs.forEach(([x, y, z, r]) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), mat);
    m.position.set(x, y, z);
    m.scale.set(1.15, 0.62, 0.95);
    g.add(m);
  });
  g.scale.setScalar(scale);
  return g;
}

function buildChinesePagoda() {
  const g = new THREE.Group();
  const redMat = stdMat(0xa82a23, 0.52);
  const roofMat = stdMat(0x283655, 0.45, 0.18);
  const goldMat = stdMat(0xf4b942, 0.3, 0.4, { emissive: 0x8f5c06, emissiveIntensity: 0.15 });
  const wallMat = stdMat(0xf4ead5, 0.75);

  // Stone plinth
  const base = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.0, 6.2), stdMat(0x525b76, 0.8));
  base.position.y = 0.5;
  base.receiveShadow = true;
  g.add(base);

  // Ground floor core & 4 red pillars
  const core1 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.6, 4.0), wallMat);
  core1.position.y = 2.8;
  g.add(core1);

  [[-2.5, -2.2], [2.5, -2.2], [-2.5, 2.2], [2.5, 2.2]].forEach(([px, pz]) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 3.8, 10), redMat);
    pillar.position.set(px, 2.9, pz);
    g.add(pillar);
  });

  // Lower tier upturned roof
  const roof1 = new THREE.Mesh(new THREE.ConeGeometry(4.8, 1.5, 4), roofMat);
  roof1.rotation.y = Math.PI / 4;
  roof1.position.y = 5.4;
  g.add(roof1);

  const trim1 = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.16, 6.8), goldMat);
  trim1.position.y = 4.68;
  g.add(trim1);

  // Extended beam holding the target lantern toward the courtyard (+X)
  const beam = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.24, 0.28), redMat);
  beam.position.set(3.2, 4.65, 1.4);
  g.add(beam);

  // Second floor
  const core2 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.4, 3.0), wallMat);
  core2.position.y = 6.9;
  g.add(core2);

  // Warm glowing window on 2nd floor
  const win = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 16),
    stdMat(0xffe082, 0.3, 0.05, { emissive: 0xffb703, emissiveIntensity: 0.7 })
  );
  win.position.set(0, 7.0, 1.52);
  g.add(win);

  // Upper tier roof + golden finial
  const roof2 = new THREE.Mesh(new THREE.ConeGeometry(3.6, 1.7, 4), roofMat);
  roof2.rotation.y = Math.PI / 4;
  roof2.position.y = 8.95;
  g.add(roof2);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 12), goldMat);
  finial.position.y = 9.95;
  g.add(finial);

  return g;
}

function buildTargetLantern() {
  const g = new THREE.Group();
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.2, 6), stdMat(0xd99b26, 0.4));
  cord.position.y = 1.35;
  g.add(cord);

  const capMat = stdMat(0x3d2817, 0.6);
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 0.24, 14), capMat);
  topCap.position.y = 0.78;
  g.add(topCap);

  const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.5, 0.22, 14), capMat);
  botCap.position.y = -0.78;
  g.add(botCap);

  const bodyMat = stdMat(0x7c4a3a, 0.55, 0.05, {
    emissive: 0x2a140e,
    emissiveIntensity: 0.2
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.95, 18, 14), bodyMat);
  body.scale.set(1.0, 0.88, 1.0);
  g.add(body);

  // Decorative ribs
  const ribMat = stdMat(0xd99b26, 0.35, 0.3);
  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.035, 6, 20), ribMat);
    rib.rotation.y = (i * Math.PI) / 4;
    g.add(rib);
  }

  // Tassel
  const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.75, 8), stdMat(0xd62828, 0.6));
  tassel.position.y = -1.25;
  g.add(tassel);

  const glowLight = new THREE.PointLight(0xffbe3b, 0, 14);
  glowLight.position.set(0, 0, 0.6);
  g.add(glowLight);

  return { group: g, bodyMat, glowLight };
}

function buildMooncakeTableTarget() {
  const g = new THREE.Group();
  const woodMat = stdMat(0x7f3d21, 0.62);
  const goldMat = stdMat(0xf4b942, 0.32, 0.35);

  // Stone platform under table
  const terrace = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.5, 0.6, 20), stdMat(0x4b556f, 0.78));
  terrace.position.y = -2.7;
  g.add(terrace);

  // Round lacquered Chinese courtyard table
  const top = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.05, 0.26, 24), woodMat);
  top.position.y = -0.8;
  g.add(top);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.06, 8, 28), goldMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.7;
  g.add(rim);

  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.7, 1.75, 14), woodMat);
  leg.position.y = -1.75;
  g.add(leg);

  // Ceramic platter waiting for mooncakes
  const platter = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.1, 0.14, 22), stdMat(0xf8f4e8, 0.32));
  platter.position.y = -0.6;
  g.add(platter);

  // Little porcelain teapot beside platter
  const potBody = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), stdMat(0x52b788, 0.32));
  potBody.position.set(-1.35, -0.35, 0.35);
  g.add(potBody);

  // Stacked 3D Mooncakes (hidden until hit!)
  const mooncakeStack = new THREE.Group();
  const cakeMat = stdMat(0xd9822b, 0.38, 0.08, { emissive: 0x6b3508, emissiveIntensity: 0.22 });
  const stampMat = stdMat(0xffd166, 0.28, 0.32, { emissive: 0xffb703, emissiveIntensity: 0.25 });

  function makeCake(x, y, z) {
    const cg = new THREE.Group();
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.32, 18), cakeMat);
    const s = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.04, 6, 16), stampMat);
    s.rotation.x = Math.PI / 2;
    s.position.y = 0.17;
    cg.add(c, s);
    cg.position.set(x, y, z);
    return cg;
  }
  mooncakeStack.add(
    makeCake(-0.48, -0.36, 0.28),
    makeCake(0.48, -0.36, 0.28),
    makeCake(0, -0.36, -0.45),
    makeCake(0, 0.0, 0.02),
    makeCake(0, 0.36, 0.02)
  );
  mooncakeStack.visible = false;
  g.add(mooncakeStack);

  return { group: g, mooncakeStack };
}

function buildJadeRabbitAlcove() {
  const g = new THREE.Group();
  const cloud = buildCloudCluster(1.25, 0xe8efff);
  cloud.position.y = -1.15;
  g.add(cloud);

  // Jade Rabbit figure
  const rabbit = new THREE.Group();
  const furMat = stdMat(0xfffdf9, 0.55, 0.02, { emissive: 0x6b7db3, emissiveIntensity: 0.18 });
  const earPink = stdMat(0xffb5c2, 0.6);
  const eyeMat = stdMat(0xc92a2a, 0.2);

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.75, 16, 14), furMat);
  body.scale.set(0.95, 1.05, 1.15);
  body.position.y = 0.1;
  rabbit.add(body);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.54, 16, 14), furMat);
  head.position.set(0, 0.88, 0.35);
  rabbit.add(head);

  [-0.22, 0.22].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.62, 6, 10), furMat);
    ear.position.set(ex, 1.58, 0.22);
    ear.rotation.z = ex < 0 ? 0.16 : -0.16;
    rabbit.add(ear);
    const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.42, 4, 8), earPink);
    inner.position.set(ex, 1.56, 0.3);
    inner.rotation.z = ex < 0 ? 0.16 : -0.16;
    rabbit.add(inner);
  });

  [-0.18, 0.18].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), eyeMat);
    eye.position.set(ex, 0.94, 0.83);
    rabbit.add(eye);
  });

  const tail = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), furMat);
  tail.position.set(0, 0.05, -0.82);
  rabbit.add(tail);

  // Jade mortar in front of rabbit
  const mortar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.3, 0.48, 14),
    stdMat(0x72efdd, 0.3, 0.15, { emissive: 0x38a3a5, emissiveIntensity: 0.3 })
  );
  mortar.position.set(0, -0.25, 0.95);
  rabbit.add(mortar);

  rabbit.rotation.y = -0.35;
  g.add(rabbit);

  return { group: g, rabbit };
}

function buildChangePavilion() {
  const g = new THREE.Group();
  const cloud = buildCloudCluster(1.3, 0xf2e9ff);
  cloud.position.y = -1.2;
  g.add(cloud);

  // Delicate Moon Pavilion arch behind Chang'e
  const archMat = stdMat(0xf4b942, 0.32, 0.38, { emissive: 0x9b6b12, emissiveIntensity: 0.25 });
  const arch = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.1, 8, 28, Math.PI), archMat);
  arch.position.set(0, -0.3, -0.5);
  g.add(arch);

  // Chang'e figure
  const fairy = new THREE.Group();
  const silkMat = stdMat(0xfff0f5, 0.45, 0.05, { emissive: 0x8e7cc3, emissiveIntensity: 0.22 });
  const jadeMat = stdMat(0x72efdd, 0.3, 0.1, { emissive: 0x48bfe3, emissiveIntensity: 0.45 });
  const goldMat = stdMat(0xffd166, 0.28, 0.38, { emissive: 0xffb703, emissiveIntensity: 0.3 });

  const robe = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.85, 16), silkMat);
  robe.position.y = 0.25;
  fairy.add(robe);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 14), stdMat(0xffe5d9, 0.55));
  head.position.y = 1.38;
  fairy.add(head);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), stdMat(0x231f20, 0.7));
  hair.position.set(0, 1.66, -0.05);
  fairy.add(hair);

  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.05, 8, 22), goldMat);
  halo.position.set(0, 1.42, -0.22);
  fairy.add(halo);

  // Flowing jade ribbons (spin dramatically when hit!)
  const ribbons = new THREE.Group();
  const rCurve1 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.15, 0.55, 0.1),
    new THREE.Vector3(-0.55, 1.45, 0.35),
    new THREE.Vector3(0.55, 1.4, -0.25),
    new THREE.Vector3(1.18, 0.48, 0.15)
  ]);
  ribbons.add(new THREE.Mesh(new THREE.TubeGeometry(rCurve1, 22, 0.085, 8, false), jadeMat));
  const rCurve2 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.95, -0.1, -0.2),
    new THREE.Vector3(0, 0.7, 0.55),
    new THREE.Vector3(0.95, 0.0, -0.2)
  ]);
  ribbons.add(new THREE.Mesh(new THREE.TubeGeometry(rCurve2, 18, 0.065, 8, false), goldMat));
  fairy.add(ribbons);

  fairy.rotation.y = 0.35;
  g.add(fairy);

  return { group: g, fairy, ribbons };
}

function buildReunionBellTarget() {
  const g = new THREE.Group();
  const redMat = stdMat(0xb83227, 0.48);
  const goldMat = stdMat(0xffd166, 0.25, 0.55, { emissive: 0xb87a00, emissiveIntensity: 0.32 });

  // Ornate wooden bell frame
  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.36, 0.42), redMat);
  topBeam.position.y = 1.95;
  g.add(topBeam);

  [-1.75, 1.75].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 3.8, 10), redMat);
    post.position.set(px, 0.05, 0);
    g.add(post);
  });

  // Swinging Bell Pivot
  const bellPivot = new THREE.Group();
  bellPivot.position.set(0, 1.78, 0);

  const bellBody = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 1.28, 2.05, 22), goldMat);
  bellBody.position.y = -1.25;
  bellPivot.add(bellBody);

  const bellLip = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.14, 10, 26), goldMat);
  bellLip.rotation.x = Math.PI / 2;
  bellLip.position.y = -2.25;
  bellPivot.add(bellLip);

  const bellCrown = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.09, 8, 16), goldMat);
  bellCrown.position.y = -0.18;
  bellPivot.add(bellCrown);

  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), stdMat(0xffe599, 0.2, 0.6));
  clapper.position.y = -2.35;
  bellPivot.add(clapper);

  g.add(bellPivot);

  return { group: g, bellPivot, bellMat: goldMat };
}

function buildBambooSlingshot() {
  const g = new THREE.Group();
  const bambooMat = stdMat(0x7ca94b, 0.52, 0.05);
  const nodeMat = stdMat(0xd4a348, 0.42, 0.18);
  const tieMat = stdMat(0xc93b2b, 0.55);

  // Sturdy wooden base pedestal
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.95, 0.45, 16), stdMat(0x6b4226, 0.72));
  plinth.position.y = 0.22;
  g.add(plinth);

  // Main stem
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.35, 12), bambooMat);
  stem.position.y = 0.95;
  g.add(stem);

  // Silk wrap at fork junction
  const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.28, 12), tieMat);
  wrap.position.y = 1.52;
  g.add(wrap);

  // Left & right Y-fork arms
  const leftTipLocal = new THREE.Vector3(-0.92, 2.55, 0);
  const rightTipLocal = new THREE.Vector3(0.92, 2.55, 0);

  [-1, 1].forEach((side) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.5, 0),
      new THREE.Vector3(side * 0.62, 1.88, 0),
      new THREE.Vector3(side * 0.92, 2.55, 0)
    ]);
    const arm = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.13, 10, false), bambooMat);
    g.add(arm);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 8, 14), nodeMat);
    ring.position.set(side * 0.92, 2.52, 0);
    ring.rotation.x = Math.PI / 2;
    g.add(ring);
  });

  // Dynamic stretchy rubber bands (updated every frame from fork tips to pouch!)
  const bandMat = stdMat(0xe85d04, 0.48, 0.05, { emissive: 0x7a2500, emissiveIntensity: 0.2 });
  const bandGeo = new THREE.CylinderGeometry(0.042, 0.042, 1, 8);
  const leftBand = new THREE.Mesh(bandGeo, bandMat);
  const rightBand = new THREE.Mesh(bandGeo, bandMat);
  g.add(leftBand, rightBand);

  const pouch = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), stdMat(0x8c4a27, 0.68));
  pouch.scale.set(1.2, 0.7, 0.9);
  g.add(pouch);

  g.position.set(SLING_BASE.x, 0, SLING_BASE.z);

  function updateBands(pouchWorldPos) {
    const localPouch = pouchWorldPos.clone().sub(g.position);
    pouch.position.copy(localPouch);
    [
      [leftBand, leftTipLocal],
      [rightBand, rightTipLocal]
    ].forEach(([band, tip]) => {
      const dir = localPouch.clone().sub(tip);
      const len = Math.max(0.05, dir.length());
      band.position.copy(tip).addScaledVector(dir, 0.5);
      band.scale.set(1, len, 1);
      band.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    });
  }

  return { group: g, updateBands };
}

function buildProjectileMesh(isMooncake = false) {
  const g = new THREE.Group();
  if (isMooncake) {
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.28, 18),
      stdMat(0xe08e35, 0.35, 0.1, { emissive: 0x9c4e08, emissiveIntensity: 0.42 })
    );
    body.rotation.x = Math.PI / 2;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.045, 8, 18),
      stdMat(0xffe066, 0.25, 0.35, { emissive: 0xffb703, emissiveIntensity: 0.55 })
    );
    ring.position.z = 0.15;
    g.add(body, ring);
  } else {
    // Glowing Mid-Autumn Lantern projectile
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(0.44, 14, 12),
      stdMat(0xff9f1c, 0.3, 0.08, { emissive: 0xffb703, emissiveIntensity: 0.85 })
    );
    body.scale.set(1.0, 0.92, 1.0);
    const cap1 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.12, 12), stdMat(0xb83227, 0.5));
    cap1.position.y = 0.4;
    const cap2 = cap1.clone();
    cap2.position.y = -0.4;
    g.add(body, cap1, cap2);
  }
  const aura = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe566, transparent: true, opacity: 0.24 })
  );
  g.add(aura);
  return g;
}

export function mountMidAutumn3D(containerEl, gameDef, onCompleteCallback) {
  const shell = create3DStageShell(containerEl, gameDef, onCompleteCallback, {
    skyColor: 0x101836,
    fogColor: 0x162147,
    fogNear: 38,
    fogFar: 135,
    hemiSky: 0xffe8a3,
    hemiGround: 0x22305e,
    hemiIntensity: 1.05,
    sunColor: 0xfff0c2,
    sunIntensity: 1.35,
    sunPos: [8, 22, 18]
  });
  const { scene, camera, webglHost, floatingTagsEl, topLeftEl, bottomAreaEl } = shell;

  // === SCENE ENVIRONMENT: MOONLIT CHINESE COURTYARD ===
  // Twinkling stars
  const starGeo = new THREE.SphereGeometry(0.14, 6, 6);
  const starMat = new THREE.MeshBasicMaterial({ color: 0xfff6d1 });
  const stars = [];
  for (let i = 0; i < 85; i++) {
    const s = new THREE.Mesh(starGeo, starMat);
    s.position.set((Math.random() - 0.5) * 95, 5 + Math.random() * 28, -22 - Math.random() * 48);
    scene.add(s);
    stars.push({ mesh: s, phase: Math.random() * Math.PI * 2 });
  }

  // Giant Luminous 3D Full Moon + soft halo
  const moonGroup = new THREE.Group();
  moonGroup.position.set(0, 12.6, -34);
  const giantMoon = new THREE.Mesh(
    new THREE.SphereGeometry(9.2, 32, 26),
    stdMat(0xffeaa0, 0.35, 0.04, { emissive: 0xffc83d, emissiveIntensity: 0.62 })
  );
  const moonHalo = new THREE.Mesh(
    new THREE.SphereGeometry(10.8, 28, 22),
    new THREE.MeshBasicMaterial({ color: 0xffe082, transparent: true, opacity: 0.14 })
  );
  moonGroup.add(giantMoon, moonHalo);
  scene.add(moonGroup);

  // Courtyard stone floor & circular moon terrace
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), stdMat(0x202b4a, 0.88));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const courtyardDisk = new THREE.Mesh(
    new THREE.CylinderGeometry(17.5, 18.2, 0.3, 36),
    stdMat(0x313e63, 0.8)
  );
  courtyardDisk.position.set(0, 0.15, 4.5);
  courtyardDisk.receiveShadow = true;
  scene.add(courtyardDisk);

  // Decorative background red lanterns framing the courtyard
  [[-15, 7.2, -12], [15, 7.2, -12], [-14, 5.2, 4], [14, 5.2, 4]].forEach(([lx, ly, lz]) => {
    const dec = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 12, 10),
      stdMat(0xd62828, 0.4, 0.05, { emissive: 0xe63946, emissiveIntensity: 0.55 })
    );
    dec.position.set(lx, ly, lz);
    scene.add(dec);
  });

  // Left Tiered Pagoda supporting Target 1
  const pagoda = buildChinesePagoda();
  pagoda.position.set(-12.0, 0, -3.4);
  scene.add(pagoda);

  // Foreground Bamboo Slingshot & Panda
  const slingshot = buildBambooSlingshot();
  scene.add(slingshot.group);

  const panda = create3DPanda({ isDrummer: false, headbandColor: 0xf4b942, scale: 1.12 });
  if (panda.paddle) panda.paddle.visible = false;
  panda.group.position.set(-1.65, 0.25, 14.8);
  panda.group.rotation.y = Math.PI - 0.28;
  scene.add(panda.group);

  // === BUILD 5 PHYSICAL TARGETS ===
  const targets = TARGET_DEFS.map((def) => {
    const qObj =
      (gameDef.questions || []).find((q) => q.id === def.questionId) || {
        id: def.questionId,
        concept: def.shortLabel,
        stamp: '🌕'
      };

    let visual;
    if (def.key === 'pagoda_lantern') visual = buildTargetLantern();
    else if (def.key === 'mooncake_table') visual = buildMooncakeTableTarget();
    else if (def.key === 'jade_rabbit') visual = buildJadeRabbitAlcove();
    else if (def.key === 'change_pavilion') visual = buildChangePavilion();
    else visual = buildReunionBellTarget();

    visual.group.position.copy(def.pos);
    scene.add(visual.group);

    // Glowing active target ring (makes each unlit target unmistakable!)
    const ringMat = new THREE.MeshBasicMaterial({
      color: def.isFinal ? 0x90a4d4 : 0xffd166,
      transparent: true,
      opacity: def.isFinal ? 0.35 : 0.78
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(def.radius * 0.72, 0.09, 8, 32), ringMat);
    ring.position.copy(def.pos);
    scene.add(ring);

    return {
      ...def,
      qObj,
      visual,
      ring,
      ringMat,
      lit: false,
      animTimer: 0
    };
  });

  // === TRAJECTORY ARC DOTS (24 glowing golden spheres) ===
  const ARC_DOT_COUNT = 24;
  const arcDots = [];
  const arcDotGeo = new THREE.SphereGeometry(0.17, 8, 8);
  for (let i = 0; i < ARC_DOT_COUNT; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0.92 - (i / ARC_DOT_COUNT) * 0.55
    });
    const dot = new THREE.Mesh(arcDotGeo, mat);
    scene.add(dot);
    arcDots.push({ mesh: dot, mat });
  }

  // === GAMEPLAY STATE ===
  let aimYaw = DEFAULT_YAW;
  let aimPitch = DEFAULT_PITCH;
  let aimPower = DEFAULT_POWER;
  let elapsed = 0;
  let finished = false;
  let shotsSinceLastHit = 0;
  let targetStartMs = performance.now();
  let shotIndex = 0;
  let cameraShake = 0;
  let pandaCheerTimer = 0;
  let bellUnlockedAnnounced = false;
  let currentSpeech = COPY.introSpeech;

  // Loaded projectile in slingshot pouch
  let loadedMesh = buildProjectileMesh(false);
  scene.add(loadedMesh);

  // Active flying projectile
  let projectile = null; // { mesh, pos, vel, age, trailTimer }

  // Dragging & continuous aim state
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartYaw = 0;
  let dragStartPitch = 0;
  let dragMoved = false;

  const heldKeys = new Set();
  let heldBtnDir = null; // 'left' | 'right' | 'up' | 'down' | null

  function isFinalBellUnlocked() {
    return targets.filter((t) => !t.isFinal).every((t) => t.lit);
  }

  function getLaunchVelocity(yaw = aimYaw, pitch = aimPitch, power = aimPower) {
    const horiz = Math.cos(pitch) * power;
    return new THREE.Vector3(
      Math.sin(yaw) * horiz,
      Math.sin(pitch) * power,
      -Math.cos(yaw) * horiz
    );
  }

  function getPouchWorldPos() {
    const pullback = 0.55 + ((aimPower - 18) / 16) * 1.15;
    const dir = getLaunchVelocity().normalize();
    return LAUNCH_ORIGIN.clone().addScaledVector(dir, -pullback);
  }

  function clampAim() {
    aimYaw = Math.max(-0.68, Math.min(0.68, aimYaw));
    aimPitch = Math.max(0.14, Math.min(0.92, aimPitch));
    aimPower = Math.max(19, Math.min(33, aimPower));
  }

  function updateTrajectoryArc() {
    const showArc = !projectile && !finished;
    const vel = getLaunchVelocity();
    const bellReady = isFinalBellUnlocked();

    // Check whether current arc passes near any active unlit target
    let willHitTarget = false;
    for (let i = 0; i < ARC_DOT_COUNT; i++) {
      const t = (i + 1) * 0.075;
      const px = LAUNCH_ORIGIN.x + vel.x * t;
      const py = LAUNCH_ORIGIN.y + vel.y * t - 0.5 * GRAVITY * t * t;
      const pz = LAUNCH_ORIGIN.z + vel.z * t;
      const dot = arcDots[i];
      dot.mesh.visible = showArc && py > 0.2;
      dot.mesh.position.set(px, py, pz);

      if (showArc && !willHitTarget) {
        for (const tg of targets) {
          if (tg.lit) continue;
          if (tg.isFinal && !bellReady) continue;
          const distSq =
            (px - tg.pos.x) ** 2 + (py - tg.pos.y) ** 2 + (pz - tg.pos.z) ** 2;
          if (distSq <= (tg.radius * 0.92) ** 2) {
            willHitTarget = true;
            break;
          }
        }
      }
    }

    const dotColor = willHitTarget ? 0x72efdd : 0xffd166;
    const dotScale = willHitTarget ? 1.24 : 1.0;
    for (let i = 0; i < ARC_DOT_COUNT; i++) {
      arcDots[i].mat.color.setHex(dotColor);
      arcDots[i].mesh.scale.setScalar(dotScale);
    }
  }

  // === PERMANENT HUD & CONTROLS (Built once — never recreated in click handlers!) ===
  function renderTopBar() {
    topLeftEl.innerHTML = `<div class="db3d-act-pill">${C('topBadge')}</div>`;
  }

  // Floating 3D-projected target tags (purely visual labels, pointer-events: none)
  floatingTagsEl.innerHTML = targets
    .map(
      (t, idx) => `
      <div class="db3d-prop-tag" data-target-tag="${idx}" style="pointer-events:none;">
        <span>${L(t.shortLabel)}</span>
      </div>`
    )
    .join('');
  const tagEls = Array.from(floatingTagsEl.querySelectorAll('[data-target-tag]'));

  function refreshTagTexts() {
    const bellReady = isFinalBellUnlocked();
    targets.forEach((t, idx) => {
      const el = tagEls[idx];
      if (!el) return;
      if (t.lit) {
        el.style.display = 'none';
      } else {
        el.style.display = 'inline-flex';
        if (t.isFinal && !bellReady) {
          el.textContent = C('bellLockedTag');
          el.style.opacity = '0.7';
        } else {
          el.textContent = L(t.shortLabel);
          el.style.opacity = '1';
        }
      }
    });
  }

  // Permanent bottom control bar (Aim Nudges + Launch Button)
  bottomAreaEl.innerHTML = `
    <div class="db3d-river-controls" style="align-items:center;">
      <div class="db3d-steer-pad" style="align-items:center; gap:8px;">
        <button type="button" class="db3d-steer-btn" id="maAimLeft" aria-label="Aim Left">◀</button>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <button type="button" class="db3d-steer-btn" id="maAimUp" style="height:42px; width:54px; font-size:1.05rem;" aria-label="Aim Up">▲</button>
          <button type="button" class="db3d-steer-btn" id="maAimDown" style="height:42px; width:54px; font-size:1.05rem;" aria-label="Aim Down">▼</button>
        </div>
        <button type="button" class="db3d-steer-btn" id="maAimRight" aria-label="Aim Right">▶</button>
      </div>
      <div id="maAimHintPill" style="background:rgba(20,28,58,0.78); color:#ffe8a3; border:1.5px solid rgba(255,209,102,0.5); border-radius:999px; padding:6px 14px; font-size:0.82rem; font-weight:800; pointer-events:none;">
        ${C('aimHint')}
      </div>
      <button type="button" class="db3d-drum-btn" id="maLaunchBtn">
        <span class="db3d-drum-emoji">🏮</span>
        <span class="db3d-drum-text" id="maLaunchText">${C('launchBtn')}</span>
      </button>
    </div>
  `;

  const btnLeft = bottomAreaEl.querySelector('#maAimLeft');
  const btnRight = bottomAreaEl.querySelector('#maAimRight');
  const btnUp = bottomAreaEl.querySelector('#maAimUp');
  const btnDown = bottomAreaEl.querySelector('#maAimDown');
  const btnLaunch = bottomAreaEl.querySelector('#maLaunchBtn');
  const launchTextEl = bottomAreaEl.querySelector('#maLaunchText');
  const aimHintPillEl = bottomAreaEl.querySelector('#maAimHintPill');

  function nudgeAim(dir, step = 1) {
    if (finished) return;
    if (dir === 'left') aimYaw -= 0.055 * step;
    else if (dir === 'right') aimYaw += 0.055 * step;
    else if (dir === 'up') aimPitch += 0.045 * step;
    else if (dir === 'down') aimPitch -= 0.045 * step;
    clampAim();
  }

  function bindHoldButton(btn, dir) {
    if (!btn) return;
    btn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      heldBtnDir = dir;
      nudgeAim(dir, 1);
      Audio.playClick();
    });
    btn.addEventListener('pointerup', () => {
      if (heldBtnDir === dir) heldBtnDir = null;
    });
    btn.addEventListener('pointerleave', () => {
      if (heldBtnDir === dir) heldBtnDir = null;
    });
  }
  bindHoldButton(btnLeft, 'left');
  bindHoldButton(btnRight, 'right');
  bindHoldButton(btnUp, 'up');
  bindHoldButton(btnDown, 'down');

  function launchProjectile() {
    if (projectile || finished) return;
    shotsSinceLastHit += 1;
    shotIndex += 1;
    pandaCheerTimer = 0.45;
    Audio.playLaunch();

    const mesh = buildProjectileMesh(shotIndex % 2 === 0);
    mesh.position.copy(LAUNCH_ORIGIN);
    scene.add(mesh);

    loadedMesh.visible = false;
    projectile = {
      mesh,
      pos: LAUNCH_ORIGIN.clone(),
      vel: getLaunchVelocity(),
      age: 0,
      trailTimer: 0
    };
  }

  btnLaunch?.addEventListener('click', (e) => {
    e.stopPropagation();
    launchProjectile();
  });

  // === HIT RESOLUTION ===
  function handleTargetHit(target) {
    if (target.isFinal && !isFinalBellUnlocked()) {
      Audio.playBounce();
      target.animTimer = 1.1;
      shell.spawnBurst(target.pos, 0xffe599, 14, 4.5, 3.2);
      shell.showToast(C('bellLockedToast'), false, 2.8);
      return;
    }

    target.lit = true;
    target.animTimer = 2.6;
    pandaCheerTimer = 1.4;
    cameraShake = 0.42;

    const responseMs = Math.max(400, Math.round(performance.now() - targetStartMs));
    const hadMistake = shotsSinceLastHit > 3;
    shotsSinceLastHit = 0;
    targetStartMs = performance.now();

    shell.logAndUnlock({
      questionId: target.qObj.id,
      concept: target.qObj.concept,
      stamp: target.qObj.stamp,
      correct: true,
      responseMs,
      hadMistake
    });

    // Target-specific 3D celebration!
    if (target.key === 'pagoda_lantern') {
      target.visual.bodyMat.color.setHex(0xffb703);
      target.visual.bodyMat.emissive.setHex(0xff9f1c);
      target.visual.bodyMat.emissiveIntensity = 0.95;
      target.visual.glowLight.intensity = 2.6;
      shell.spawnBurst(target.pos, 0xffd166, 26, 6.2, 4.8);
      Audio.playCorrect();
    } else if (target.key === 'mooncake_table') {
      target.visual.mooncakeStack.visible = true;
      shell.spawnBurst(target.pos, 0xf4a261, 26, 6.0, 4.5);
      Audio.playCorrect();
    } else if (target.key === 'jade_rabbit') {
      shell.spawnBurst(target.pos, 0x72efdd, 28, 6.4, 5.2);
      Audio.playCorrect();
    } else if (target.key === 'change_pavilion') {
      shell.spawnBurst(target.pos, 0xffb5e8, 28, 6.5, 5.2);
      Audio.playCorrect();
    } else if (target.key === 'reunion_bell') {
      Audio.playGong();
      // Grand multi-burst fireworks around the Full Moon!
      [
        [0, 13.5, -15, 0xffd166],
        [-7, 14.5, -16, 0x72efdd],
        [7, 14.5, -16, 0xff8fab],
        [0, 16.5, -18, 0xffe599]
      ].forEach(([fx, fy, fz, col]) => {
        shell.spawnBurst(new THREE.Vector3(fx, fy, fz), col, 26, 7.8, 5.8);
      });
    }

    target.ring.visible = false;
    currentSpeech = target.hitSpeech;
    shell.setSpeech(target.hitSpeech);
    shell.showToast(`✨ ${L(target.hitToast)}`, true, 2.8);

    // Check if the 4 main targets just finished -> unlock the Golden Reunion Bell!
    if (!target.isFinal && isFinalBellUnlocked() && !bellUnlockedAnnounced) {
      bellUnlockedAnnounced = true;
      const bellTarget = targets.find((t) => t.isFinal);
      if (bellTarget) {
        bellTarget.ringMat.color.setHex(0xffd166);
        bellTarget.ringMat.opacity = 0.92;
        shell.spawnBurst(bellTarget.pos, 0xffd166, 20, 5.5, 4.0);
      }
      setTimeout(() => {
        if (!shell.isDestroyed && !finished) {
          currentSpeech = COPY.bellUnlockedSpeech;
          shell.setSpeech(COPY.bellUnlockedSpeech);
        }
      }, 1500);
    }

    refreshTagTexts();

    // All 5 targets hit (final bell rung) -> finish!
    if (target.isFinal) {
      finished = true;
      shell.finishGame(C('victoryBanner'), 2300);
    }
  }

  function clearProjectile(wasMiss = false) {
    if (!projectile) return;
    scene.remove(projectile.mesh);
    projectile = null;

    if (!finished) {
      scene.remove(loadedMesh);
      loadedMesh = buildProjectileMesh((shotIndex + 1) % 2 === 0);
      scene.add(loadedMesh);
      if (wasMiss) {
        Audio.playBounce();
        shell.showToast(C('missToast'), false, 1.8);
      }
    }
  }

  // Distance squared from point P to segment AB (prevents fast projectiles tunneling through targets)
  function distSqPointToSegment(p, a, b) {
    const ab = b.clone().sub(a);
    const ap = p.clone().sub(a);
    const abLenSq = ab.lengthSq();
    if (abLenSq < 1e-6) return ap.lengthSq();
    const t = Math.max(0, Math.min(1, ap.dot(ab) / abLenSq));
    const closest = a.clone().addScaledVector(ab, t);
    return p.distanceToSquared(closest);
  }

  // === INPUT HANDLERS (Mouse/Touch Slingshot Drag + Keyboard) ===
  function onPointerDown(e) {
    if (finished || projectile) return;
    isDragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartYaw = aimYaw;
    dragStartPitch = aimPitch;
    webglHost.style.cursor = 'grabbing';
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.hypot(dx, dy) > 10) dragMoved = true;

    // Classic Angry Birds pull-back: pull left -> aim right; pull down -> aim higher & stronger
    aimYaw = dragStartYaw - dx * 0.0042;
    aimPitch = dragStartPitch + dy * 0.0032;
    aimPower = 26 + Math.max(-4, Math.min(7, dy * 0.04));
    clampAim();
  }

  function onPointerUp() {
    heldBtnDir = null;
    if (!isDragging) return;
    isDragging = false;
    webglHost.style.cursor = 'grab';
    if (dragMoved && !projectile && !finished) {
      launchProjectile();
    }
  }

  function onKeyDown(e) {
    if (shell.isDestroyed || finished) return;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
      e.preventDefault();
    }
    heldKeys.add(e.key);
    if (e.key === ' ' || e.key === 'Enter') {
      launchProjectile();
    }
  }

  function onKeyUp(e) {
    heldKeys.delete(e.key);
  }

  webglHost.style.cursor = 'grab';
  webglHost.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);

  // Initial UI setup
  renderTopBar();
  shell.setSpeech(currentSpeech);
  refreshTagTexts();

  // === MAIN 3D SIMULATION LOOP ===
  const baseCamPos = new THREE.Vector3(0, 5.6, 21.8);
  const baseCamLook = new THREE.Vector3(0, 5.4, -7.5);
  const currentCamLook = baseCamLook.clone();

  shell.startLoop((dt) => {
    elapsed += dt;

    // Continuous keyboard / hold-button aiming
    if (!finished) {
      const aimSpeedYaw = 0.85 * dt;
      const aimSpeedPitch = 0.68 * dt;
      if (heldKeys.has('ArrowLeft') || heldKeys.has('a') || heldKeys.has('A') || heldBtnDir === 'left') {
        aimYaw -= aimSpeedYaw;
      }
      if (heldKeys.has('ArrowRight') || heldKeys.has('d') || heldKeys.has('D') || heldBtnDir === 'right') {
        aimYaw += aimSpeedYaw;
      }
      if (heldKeys.has('ArrowUp') || heldKeys.has('w') || heldKeys.has('W') || heldBtnDir === 'up') {
        aimPitch += aimSpeedPitch;
      }
      if (heldKeys.has('ArrowDown') || heldKeys.has('s') || heldKeys.has('S') || heldBtnDir === 'down') {
        aimPitch -= aimSpeedPitch;
      }
      clampAim();
    }

    // Update slingshot bands & loaded projectile
    const pouchPos = projectile ? LAUNCH_ORIGIN : getPouchWorldPos();
    slingshot.updateBands(pouchPos);
    if (!projectile && loadedMesh.visible) {
      loadedMesh.position.copy(pouchPos);
      loadedMesh.rotation.y = elapsed * 1.8;
    }

    updateTrajectoryArc();

    // Update flying projectile with parabolic gravity
    if (projectile) {
      const prevPos = projectile.pos.clone();
      projectile.age += dt;
      projectile.vel.y -= GRAVITY * dt;
      projectile.pos.addScaledVector(projectile.vel, dt);
      projectile.mesh.position.copy(projectile.pos);
      projectile.mesh.rotation.x += dt * 6;
      projectile.mesh.rotation.y += dt * 4;

      // Golden flight trail sparkles
      projectile.trailTimer += dt;
      if (projectile.trailTimer >= 0.045) {
        projectile.trailTimer = 0;
        shell.spawnBurst(projectile.pos, 0xffe566, 2, 0.9, 0.4);
      }

      // Check swept collision against all unlit targets
      let hitTarget = null;
      for (const t of targets) {
        if (t.lit) continue;
        if (distSqPointToSegment(t.pos, prevPos, projectile.pos) <= t.radius * t.radius) {
          hitTarget = t;
          break;
        }
      }

      if (hitTarget) {
        clearProjectile(false);
        handleTargetHit(hitTarget);
      } else if (
        projectile.pos.y <= 0.35 ||
        projectile.pos.z < -36 ||
        projectile.age > 3.6
      ) {
        shell.spawnBurst(projectile.pos, 0xffd166, 8, 2.8, 2.2);
        clearProjectile(true);
      }
    }

    // Animate Panda cheering
    if (pandaCheerTimer > 0) {
      pandaCheerTimer = Math.max(0, pandaCheerTimer - dt);
      panda.group.position.y = 0.25 + Math.abs(Math.sin(elapsed * 14)) * 0.55;
      panda.head.rotation.z = Math.sin(elapsed * 16) * 0.16;
    } else {
      panda.group.position.y = 0.25;
      panda.head.rotation.z = Math.sin(elapsed * 2.1) * 0.06;
    }

    // Animate targets & target rings
    const bellReady = isFinalBellUnlocked();
    targets.forEach((t, idx) => {
      if (t.animTimer > 0) t.animTimer = Math.max(0, t.animTimer - dt);

      if (t.ring.visible) {
        t.ring.lookAt(camera.position);
        const pulse = 1 + Math.sin(elapsed * 3.4 + idx) * (t.isFinal && bellReady ? 0.12 : 0.06);
        t.ring.scale.setScalar(pulse);
      }

      if (t.key === 'pagoda_lantern') {
        t.visual.group.rotation.z = Math.sin(elapsed * (t.lit ? 2.6 : 1.3)) * (t.lit ? 0.12 : 0.04);
      } else if (t.key === 'jade_rabbit') {
        const hopAmp = t.lit ? 0.65 : 0.14;
        const hopSpd = t.lit ? 7.5 : 2.2;
        t.visual.rabbit.position.y = Math.abs(Math.sin(elapsed * hopSpd)) * hopAmp;
        if (t.lit) t.visual.rabbit.rotation.y = -0.35 + Math.sin(elapsed * 3.5) * 0.35;
      } else if (t.key === 'change_pavilion') {
        t.visual.fairy.position.y = Math.sin(elapsed * 2.2) * 0.22;
        if (t.lit) {
          t.visual.ribbons.rotation.y += dt * 3.4;
          t.visual.fairy.rotation.y = 0.35 + Math.sin(elapsed * 2.0) * 0.45;
        }
      } else if (t.key === 'reunion_bell') {
        if (t.animTimer > 0) {
          t.visual.bellPivot.rotation.z = Math.sin(elapsed * 16) * 0.34 * Math.min(1, t.animTimer);
        } else if (t.lit) {
          t.visual.bellPivot.rotation.z = Math.sin(elapsed * 2.6) * 0.1;
        }
      }

      // Project floating label for unlit targets
      if (!t.lit && tagEls[idx]) {
        const labelWorld = t.pos.clone().add(t.labelPosOffset);
        const sc = shell.projectToScreen(labelWorld);
        tagEls[idx].style.left = `${sc.x.toFixed(1)}px`;
        tagEls[idx].style.top = `${sc.y.toFixed(1)}px`;
      }
    });

    // Subtle twinkling stars
    stars.forEach((st) => {
      const s = 0.75 + Math.sin(elapsed * 2.6 + st.phase) * 0.35;
      st.mesh.scale.setScalar(s);
    });

    // Dynamic camera framing (subtle follow during shot + celebratory orbit on victory)
    if (finished) {
      const targetCam = new THREE.Vector3(Math.sin(elapsed * 0.55) * 8.5, 10.5, 10.5);
      camera.position.lerp(targetCam, Math.min(1, dt * 2.5));
      currentCamLook.lerp(new THREE.Vector3(0, 10.8, -14.5), Math.min(1, dt * 3));
      camera.lookAt(currentCamLook);
    } else {
      const desiredPos = baseCamPos.clone();
      const desiredLook = baseCamLook.clone();
      if (projectile) {
        desiredPos.x += projectile.pos.x * 0.16;
        desiredPos.y += Math.max(0, (projectile.pos.y - 3) * 0.14);
        desiredPos.z -= Math.min(4.2, projectile.age * 2.4);
        desiredLook.lerp(projectile.pos, 0.32);
      } else {
        desiredLook.x += aimYaw * 4.5;
        desiredLook.y += (aimPitch - DEFAULT_PITCH) * 4.0;
      }

      if (cameraShake > 0) {
        cameraShake = Math.max(0, cameraShake - dt * 1.8);
        desiredPos.x += (Math.random() - 0.5) * cameraShake;
        desiredPos.y += (Math.random() - 0.5) * cameraShake;
      }

      camera.position.lerp(desiredPos, Math.min(1, dt * 5.5));
      currentCamLook.lerp(desiredLook, Math.min(1, dt * 6.0));
      camera.lookAt(currentCamLook);
    }
  });

  return {
    refreshLanguage() {
      shell.renderStampsBar();
      renderTopBar();
      if (!finished) {
        shell.setSpeech(currentSpeech);
        refreshTagTexts();
        if (launchTextEl) launchTextEl.textContent = C('launchBtn');
        if (aimHintPillEl) aimHintPillEl.textContent = C('aimHint');
      } else {
        shell.centerBannerEl.textContent = C('victoryBanner');
      }
    },
    destroy() {
      shell.destroy(() => {
        webglHost.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
      });
    }
  };
}
