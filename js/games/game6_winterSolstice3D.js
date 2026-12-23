// Flagship Zero-Quiz 3D Game 6: 冬至 — Overcooked 風格 3D 暖廚煮湯圓與團圓開席
// Cozy Chinese Kitchen & Round Family Dining Hall:
// 1) Flip the Lantern Switch by the starry winter night window (unlocks ws-5: 冬至晝夜特點)
// 2) Pick up rice dough -> Roll pink & white 3D Tangyuan -> Boil in steaming sweet soup pot (unlocks ws-2: 應節食品：湯圓)
// 3) Serve steaming bowls to all 4 seated Panda family members (2nd served unlocks ws-3: 冬大過年; all 4 unlocks ws-4: 家庭聚餐習俗)
// 4) Ring the Reunion Dinner Bell so all 5 Pandas cheer together (unlocks ws-1: 冬至核心意義：團圓)

import { THREE, stdMat, create3DStageShell } from './shared3D.js';
import { create3DPanda } from './dragonBoat3D/models.js';
import { L, getLang } from '../i18n.js';
import * as Audio from '../audio.js';

// === PROCEDURAL COZY TEXTURES ===

function createWoodFloorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b98252';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const tone = row % 2 === 0 ? '#c38c5b' : '#b17849';
    ctx.fillStyle = tone;
    ctx.fillRect(0, y, 512, plankH - 2);
    ctx.fillStyle = 'rgba(72, 40, 18, 0.35)';
    ctx.fillRect(0, y + plankH - 2, 512, 2);

    const offset = (row % 2) * 128;
    for (let x = offset; x < 512; x += 256) {
      ctx.fillRect(x, y, 2, plankH);
    }
    ctx.strokeStyle = 'rgba(80, 44, 18, 0.14)';
    ctx.lineWidth = 1.4;
    for (let g = 0; g < 6; g++) {
      const gy = y + 8 + g * 9;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(170, gy + ((row + g) % 3 - 1) * 4, 340, gy - ((row + g) % 2) * 3, 512, gy);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.5, 3);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStarryNightTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#0c1535');
  grad.addColorStop(0.65, '#192a56');
  grad.addColorStop(1, '#2c3e6b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Twinkling winter stars
  for (let i = 0; i < 65; i++) {
    const sx = (i * 73 + 29) % 500 + 6;
    const sy = (i * 47 + 17) % 220 + 10;
    const r = (i % 4 === 0) ? 2.6 : 1.4;
    ctx.fillStyle = i % 5 === 0 ? '#ffeaa7' : '#ffffff';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crescent winter moon
  ctx.fillStyle = '#ffe599';
  ctx.beginPath();
  ctx.arc(395, 74, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#121f45';
  ctx.beginPath();
  ctx.arc(408, 66, 26, 0, Math.PI * 2);
  ctx.fill();

  // Distant snowy mountain silhouette
  ctx.fillStyle = '#1b2848';
  ctx.beginPath();
  ctx.moveTo(0, 256);
  ctx.lineTo(0, 198);
  ctx.lineTo(95, 152);
  ctx.lineTo(190, 195);
  ctx.lineTo(310, 145);
  ctx.lineTo(425, 188);
  ctx.lineTo(512, 160);
  ctx.lineTo(512, 256);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRugTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9e2a2b';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#f4b942';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(128, 128, 114, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(128, 128, 96, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 224, 140, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(128 + Math.cos(a) * 105, 128 + Math.sin(a) * 105, 7, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// === 3D PROP & CHARACTER HELPERS ===

function createChefHat() {
  const hat = new THREE.Group();
  const whiteMat = stdMat(0xffffff, 0.55);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.27, 0.16, 16), whiteMat);
  band.position.y = 0.08;
  hat.add(band);

  const puffs = [
    [0, 0.28, 0, 0.24],
    [-0.14, 0.23, 0.08, 0.16],
    [0.14, 0.23, 0.08, 0.16],
    [-0.12, 0.23, -0.1, 0.16],
    [0.12, 0.23, -0.1, 0.16]
  ];
  puffs.forEach(([x, y, z, r]) => {
    const p = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), whiteMat);
    p.position.set(x, y, z);
    p.castShadow = true;
    hat.add(p);
  });

  const redTrim = new THREE.Mesh(
    new THREE.TorusGeometry(0.275, 0.022, 8, 20),
    stdMat(0xd62828, 0.4)
  );
  redTrim.rotation.x = Math.PI / 2;
  redTrim.position.y = 0.02;
  hat.add(redTrim);
  return hat;
}

function createSteamingBowlModel({ withSteam = true, scale = 1 } = {}) {
  const g = new THREE.Group();
  const bowlMat = stdMat(0xfffdf6, 0.35, 0.08);
  const rimMat = stdMat(0xc93b2b, 0.4, 0.1);
  const soupMat = stdMat(0xf4c078, 0.25, 0.05);

  const outer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.18, 0.22, 18),
    bowlMat
  );
  outer.position.y = 0.11;
  outer.castShadow = true;
  g.add(outer);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.315, 0.025, 8, 20), rimMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.21;
  g.add(rim);

  const soup = new THREE.Mesh(new THREE.CircleGeometry(0.28, 16), soupMat);
  soup.rotation.x = -Math.PI / 2;
  soup.position.y = 0.19;
  g.add(soup);

  const ballColors = [0xffb3c6, 0xfffdf8, 0xffd166, 0xffb3c6];
  const ballPos = [
    [-0.1, 0.22, -0.05],
    [0.1, 0.22, -0.04],
    [0, 0.22, 0.11],
    [0.01, 0.24, -0.02]
  ];
  ballPos.forEach(([x, y, z], i) => {
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 12, 10),
      stdMat(ballColors[i], 0.35)
    );
    ball.position.set(x, y, z);
    g.add(ball);
  });

  const spoon = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.34), stdMat(0xf4b942, 0.35, 0.2));
  spoon.position.set(0.18, 0.26, -0.04);
  spoon.rotation.set(-0.35, 0.5, 0);
  g.add(spoon);

  const steamPuffs = [];
  if (withSteam) {
    const steamMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.5
    });
    for (let i = 0; i < 3; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.055 + i * 0.012, 8, 8), steamMat);
      puff.position.set((i - 1) * 0.07, 0.34 + i * 0.12, 0);
      puff.userData.phase = i * 2.1;
      g.add(puff);
      steamPuffs.push(puff);
    }
  }
  g.userData.steamPuffs = steamPuffs;
  g.scale.setScalar(scale);
  return g;
}

function createHeldItemModels() {
  const container = new THREE.Group();

  // 1) Raw white rice dough ball
  const doughGroup = new THREE.Group();
  const doughMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 12),
    stdMat(0xfff9ee, 0.72)
  );
  doughMesh.scale.set(1.1, 0.88, 1.05);
  doughMesh.castShadow = true;
  doughGroup.add(doughMesh);
  doughGroup.visible = false;
  container.add(doughGroup);

  // 2) Rolled 3 plump pink & white raw Tangyuan on a bamboo tray
  const rawGroup = new THREE.Group();
  const tray = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.31, 0.05, 18),
    stdMat(0xd4a36a, 0.7)
  );
  tray.castShadow = true;
  rawGroup.add(tray);
  [
    [-0.13, 0.1, -0.06, 0xffb3c6],
    [0.13, 0.1, -0.06, 0xfffdf8],
    [0, 0.1, 0.13, 0xffccd5]
  ].forEach(([x, y, z, col]) => {
    const ty = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), stdMat(col, 0.42));
    ty.position.set(x, y, z);
    ty.castShadow = true;
    rawGroup.add(ty);
  });
  rawGroup.visible = false;
  container.add(rawGroup);

  // 3) Cooked steaming bowl of Tangyuan
  const cookedGroup = createSteamingBowlModel({ withSteam: true, scale: 1.08 });
  cookedGroup.visible = false;
  container.add(cookedGroup);

  return { container, doughGroup, rawGroup, cookedGroup };
}

function createHitbox(radius, height, interactId) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, height, 12),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.001,
      depthWrite: false
    })
  );
  mesh.position.y = height * 0.5;
  mesh.userData.interactId = interactId;
  return mesh;
}

function createGuideRing(radius = 0.95, color = 0xffd166) {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.065, 10, 32),
    stdMat(color, 0.3, 0.25, { emissive: color, emissiveIntensity: 0.85 })
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.06;
  ring.visible = false;
  return ring;
}

// === MAIN EXPORT ===

export function mountWinterSolstice3D(containerEl, gameDef, onCompleteCallback) {
  const shell = create3DStageShell(containerEl, gameDef, onCompleteCallback, {
    skyColor: 0x1b233d,
    fogColor: 0x202944,
    fogNear: 24,
    fogFar: 65,
    hemiSky: 0xcbd5f0,
    hemiGround: 0x5c3c28,
    hemiIntensity: 0.72,
    sunColor: 0xffe4b5,
    sunIntensity: 0.85,
    sunPos: [10, 18, 14]
  });

  const { scene, camera, renderer, webglHost, floatingTagsEl, topLeftEl, bottomAreaEl } = shell;

  // Isometric / elevated cozy kitchen camera
  camera.fov = 42;
  camera.position.set(0, 12.6, 13.4);
  camera.lookAt(0, 0.7, -0.2);
  camera.updateProjectionMatrix();

  // Warm ambient & hanging lantern lights (brighten dramatically when Lantern Switch is turned on!)
  const hallWarmLight = new THREE.PointLight(0xffb85c, 0.5, 26, 1.4);
  hallWarmLight.position.set(0, 5.2, 0.5);
  scene.add(hallWarmLight);

  const kitchenLight = new THREE.PointLight(0xffd28a, 0.6, 18, 1.5);
  kitchenLight.position.set(-4.5, 4.4, 0.5);
  scene.add(kitchenLight);

  const tableLight = new THREE.PointLight(0xffb24c, 0.5, 18, 1.5);
  tableLight.position.set(3.2, 4.4, 0.6);
  scene.add(tableLight);

  const stoveGlow = new THREE.PointLight(0xff6b35, 1.4, 7, 1.8);
  stoveGlow.position.set(-4.6, 0.8, 3.2);
  scene.add(stoveGlow);

  // Lookup curriculum questions by ID
  const qById = {};
  (gameDef.questions || []).forEach((q) => { qById[q.id] = q; });

  function unlockMilestone(questionId) {
    if (shell.unlockedStamps.has(questionId)) return;
    const q = qById[questionId];
    if (!q) return;
    const responseMs = Math.max(800, Math.round(performance.now() - startTime));
    shell.logAndUnlock({
      questionId: q.id,
      concept: q.concept,
      stamp: q.stamp,
      correct: true,
      responseMs,
      hadMistake: false
    });
  }

  // === BUILD COZY CHINESE KITCHEN & REUNION DINING HALL ===

  const clickableObjects = [];

  // Floor
  const floorMat = new THREE.MeshStandardMaterial({
    map: createWoodFloorTexture(),
    roughness: 0.72,
    metalness: 0.04
  });
  const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(18.5, 12.6), floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.receiveShadow = true;
  floorMesh.userData.isFloor = true;
  scene.add(floorMesh);

  // Festive crimson rug under the round dining table
  const rug = new THREE.Mesh(
    new THREE.CylinderGeometry(3.45, 3.45, 0.03, 36),
    new THREE.MeshStandardMaterial({ map: createRugTexture(), roughness: 0.88 })
  );
  rug.position.set(3.2, 0.015, 0.6);
  rug.receiveShadow = true;
  rug.userData.isFloor = true;
  scene.add(rug);

  // Cozy Walls
  const plasterMat = stdMat(0xf5e6cc, 0.86);
  const wainscotMat = stdMat(0x7c4a2a, 0.75);
  const beamMat = stdMat(0x5c331c, 0.78);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(18.6, 6.2, 0.4), plasterMat);
  backWall.position.set(0, 3.1, -5.6);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const backWainscot = new THREE.Mesh(new THREE.BoxGeometry(18.5, 1.5, 0.48), wainscotMat);
  backWainscot.position.set(0, 0.75, -5.56);
  scene.add(backWainscot);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6.2, 12.6), plasterMat);
  leftWall.position.set(-8.6, 3.1, 0.5);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  const leftWainscot = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.5, 12.5), wainscotMat);
  leftWainscot.position.set(-8.56, 0.75, 0.5);
  scene.add(leftWainscot);

  // Decorative wooden ceiling beams
  [-6, 0, 6].forEach((bx) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 6.2, 0.36), beamMat);
    pillar.position.set(bx, 3.1, -5.36);
    scene.add(pillar);
  });

  // Festive red "冬至團圓" banner scroll on the right back wall
  const bannerGroup = new THREE.Group();
  bannerGroup.position.set(3.8, 3.5, -5.32);
  const bannerCloth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.05, 0.08), stdMat(0xb82924, 0.55));
  bannerGroup.add(bannerCloth);
  const bannerGold = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.1, 0.1), stdMat(0xf4b942, 0.35, 0.3));
  bannerGold.position.y = 0.54;
  bannerGroup.add(bannerGold);
  const bannerGoldBot = bannerGold.clone();
  bannerGoldBot.position.y = -0.54;
  bannerGroup.add(bannerGoldBot);
  scene.add(bannerGroup);

  // === STARRY WINTER NIGHT WINDOW (Back Wall Center-Left) ===
  const windowGroup = new THREE.Group();
  windowGroup.position.set(-0.6, 3.15, -5.32);
  const winFrame = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.35, 0.2), beamMat);
  windowGroup.add(winFrame);
  const skyPane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.45, 2.0),
    new THREE.MeshBasicMaterial({ map: createStarryNightTexture() })
  );
  skyPane.position.z = 0.11;
  windowGroup.add(skyPane);

  // Traditional wooden lattice bars
  [-0.86, 0, 0.86].forEach((lx) => {
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.04, 0.08), beamMat);
    vBar.position.set(lx, 0, 0.13);
    windowGroup.add(vBar);
  });
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.08, 0.08), beamMat);
  hBar.position.set(0, 0, 0.13);
  windowGroup.add(hBar);
  scene.add(windowGroup);

  // === HANGING FESTIVE RED LANTERNS (Controlled by Lantern Switch) ===
  const lanterns = [];
  const lanternBodyMats = [];
  [
    [-3.6, 5.2, -3.4],
    [0.2, 5.3, -3.4],
    [3.8, 5.2, -3.4],
    [3.2, 5.2, 0.6]
  ].forEach(([lx, ly, lz], idx) => {
    const lg = new THREE.Group();
    lg.position.set(lx, ly, lz);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.2, 6), stdMat(0x5c331c));
    cord.position.y = 0.6;
    lg.add(cord);

    const bodyMat = stdMat(0xd62828, 0.38, 0.1, {
      emissive: 0xff6b2b,
      emissiveIntensity: 0.12
    });
    lanternBodyMats.push(bodyMat);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 14), bodyMat);
    body.scale.set(1.12, 0.88, 1.12);
    lg.add(body);

    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.1, 12), stdMat(0xf4b942, 0.3, 0.4));
    capTop.position.y = 0.36;
    lg.add(capTop);
    const capBot = capTop.clone();
    capBot.position.y = -0.36;
    lg.add(capBot);

    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.07, 0.34, 8), stdMat(0xe63946, 0.5));
    tassel.position.y = -0.56;
    lg.add(tassel);

    lg.userData.phase = idx * 1.3;
    scene.add(lg);
    lanterns.push(lg);
  });

  // === INTERACTIVE STATIONS ===

  const stations = {};

  // 1) 🏮 暖燈開關 (Lantern Switch by the Starry Window)
  {
    const g = new THREE.Group();
    g.position.set(-0.6, 0, -4.55);

    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 1.35, 12), stdMat(0x6d3b1e, 0.72));
    stand.position.y = 0.675;
    stand.castShadow = true;
    g.add(stand);

    const switchBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.28), stdMat(0xb82924, 0.42));
    switchBox.position.set(0, 1.5, 0.05);
    switchBox.castShadow = true;
    g.add(switchBox);

    const leverMat = stdMat(0xf4b942, 0.3, 0.45, { emissive: 0xffb703, emissiveIntensity: 0.45 });
    const lever = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), leverMat);
    lever.position.set(0, 1.5, 0.24);
    g.add(lever);

    const guide = createGuideRing(0.85, 0xffd166);
    g.add(guide);

    const hitbox = createHitbox(1.1, 2.3, 'lantern_switch');
    g.add(hitbox);
    clickableObjects.push(hitbox);
    scene.add(g);

    stations.lantern_switch = {
      id: 'lantern_switch',
      group: g,
      pos: new THREE.Vector3(-0.6, 0, -4.55),
      standPos: new THREE.Vector3(-0.6, 0, -3.25),
      tagOffset: new THREE.Vector3(0, 2.45, 0),
      guide,
      lever,
      leverMat
    };
  }

  // Kitchen counter base builder
  const counterWoodMat = stdMat(0x8d5524, 0.72);
  const counterTopMat = stdMat(0xf2e3c6, 0.55);

  function createCounterBase(w, d) {
    const cg = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 1.05, d), counterWoodMat);
    base.position.y = 0.525;
    base.castShadow = true;
    base.receiveShadow = true;
    cg.add(base);
    const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, 0.12, d + 0.14), counterTopMat);
    top.position.y = 1.1;
    top.castShadow = true;
    top.receiveShadow = true;
    cg.add(top);
    return cg;
  }

  // 2) 🥣 糯米粉糰桶 (Dough Counter)
  {
    const g = new THREE.Group();
    g.position.set(-5.8, 0, -2.55);
    g.add(createCounterBase(1.9, 2.0));

    const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.48, 0.46, 16), stdMat(0x9c6644, 0.75));
    tub.position.set(0.05, 1.38, 0);
    tub.castShadow = true;
    g.add(tub);

    const tubBand = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.03, 8, 20), stdMat(0xf4b942, 0.35, 0.4));
    tubBand.rotation.x = Math.PI / 2;
    tubBand.position.set(0.05, 1.45, 0);
    g.add(tubBand);

    // Plump white dough mounds inside tub
    [
      [-0.14, 1.62, -0.08, 0.24],
      [0.18, 1.61, 0.05, 0.22],
      [0.02, 1.68, 0.12, 0.2]
    ].forEach(([dx, dy, dz, r]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), stdMat(0xfffaf0, 0.7));
      m.position.set(dx, dy, dz);
      m.castShadow = true;
      g.add(m);
    });

    const guide = createGuideRing(1.05, 0x80ed99);
    guide.position.x = 1.65;
    g.add(guide);

    const hitbox = createHitbox(1.35, 2.2, 'dough_counter');
    g.add(hitbox);
    clickableObjects.push(hitbox);
    scene.add(g);

    stations.dough_counter = {
      id: 'dough_counter',
      group: g,
      pos: new THREE.Vector3(-5.8, 0, -2.55),
      standPos: new THREE.Vector3(-4.15, 0, -2.55),
      tagOffset: new THREE.Vector3(0, 2.35, 0),
      guide
    };
  }

  // 3) 🪵 搓湯圓木案板 (Rolling Board)
  {
    const g = new THREE.Group();
    g.position.set(-5.8, 0, 0.45);
    g.add(createCounterBase(1.9, 2.1));

    const board = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.7, 0.1, 20),
      stdMat(0xd4a36a, 0.65)
    );
    board.position.set(0.08, 1.21, 0);
    board.castShadow = true;
    g.add(board);

    const flourPatch = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 16),
      stdMat(0xfffdf8, 0.9)
    );
    flourPatch.rotation.x = -Math.PI / 2;
    flourPatch.position.set(0.08, 1.265, 0);
    g.add(flourPatch);

    // Decorative rolling pin
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.85, 10), stdMat(0xb07d4f, 0.6));
    pin.rotation.z = Math.PI / 2;
    pin.rotation.y = 0.4;
    pin.position.set(0.1, 1.32, -0.35);
    g.add(pin);

    // Preview pink & white balls that bounce during kneading
    const kneadBalls = new THREE.Group();
    kneadBalls.position.set(0.08, 1.36, 0.05);
    [
      [-0.16, 0, -0.05, 0xffb3c6],
      [0.16, 0, -0.05, 0xfffdf8],
      [0, 0, 0.15, 0xffccd5]
    ].forEach(([bx, by, bz, col]) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), stdMat(col, 0.42));
      b.position.set(bx, by, bz);
      kneadBalls.add(b);
    });
    kneadBalls.visible = false;
    g.add(kneadBalls);

    const guide = createGuideRing(1.05, 0xffb3c6);
    guide.position.x = 1.65;
    g.add(guide);

    const hitbox = createHitbox(1.35, 2.2, 'rolling_board');
    g.add(hitbox);
    clickableObjects.push(hitbox);
    scene.add(g);

    stations.rolling_board = {
      id: 'rolling_board',
      group: g,
      pos: new THREE.Vector3(-5.8, 0, 0.45),
      standPos: new THREE.Vector3(-4.15, 0, 0.45),
      tagOffset: new THREE.Vector3(0, 2.35, 0),
      guide,
      kneadBalls
    };
  }

  // 4) 🍲 滾水甜湯鍋 (Steaming Boiling Pot)
  {
    const g = new THREE.Group();
    g.position.set(-5.8, 0, 3.35);
    g.add(createCounterBase(1.95, 2.0));

    // Hearth burner ring with glowing coals
    const burner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.72, 0.14, 18),
      stdMat(0x3d3430, 0.8)
    );
    burner.position.set(0.08, 1.22, 0);
    g.add(burner);

    const ember = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.06, 8, 20),
      stdMat(0xff5a26, 0.3, 0.1, { emissive: 0xff4500, emissiveIntensity: 1.1 })
    );
    ember.rotation.x = Math.PI / 2;
    ember.position.set(0.08, 1.28, 0);
    g.add(ember);

    // Big red festive cooking pot
    const potBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.66, 0.56, 0.54, 22),
      stdMat(0xc13226, 0.36, 0.15)
    );
    potBody.position.set(0.08, 1.56, 0);
    potBody.castShadow = true;
    g.add(potBody);

    const potRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.66, 0.045, 8, 24),
      stdMat(0xf4b942, 0.3, 0.4)
    );
    potRim.rotation.x = Math.PI / 2;
    potRim.position.set(0.08, 1.83, 0);
    g.add(potRim);

    const soupSurface = new THREE.Mesh(
      new THREE.CircleGeometry(0.61, 20),
      stdMat(0xf4b860, 0.22, 0.08, { emissive: 0xd9822b, emissiveIntensity: 0.25 })
    );
    soupSurface.rotation.x = -Math.PI / 2;
    soupSurface.position.set(0.08, 1.79, 0);
    g.add(soupSurface);

    // 3 Tangyuan floating inside the pot when cooking/ready
    const potTangyuan = new THREE.Group();
    potTangyuan.position.set(0.08, 1.81, 0);
    [
      [-0.2, 0, -0.1, 0xffb3c6],
      [0.22, 0, -0.06, 0xfffdf8],
      [-0.02, 0, 0.2, 0xffccd5],
      [0.14, 0, 0.16, 0xfffdf8]
    ].forEach(([tx, ty, tz, col], i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), stdMat(col, 0.35));
      m.position.set(tx, ty, tz);
      m.userData.baseX = tx;
      m.userData.baseZ = tz;
      m.userData.phase = i * 1.6;
      potTangyuan.add(m);
    });
    potTangyuan.visible = false;
    g.add(potTangyuan);

    // 3D Cooking Progress Halo Ring above pot
    const progressRingMat = stdMat(0x52b788, 0.25, 0.2, { emissive: 0x52b788, emissiveIntensity: 0.9 });
    const progressRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.84, 0.055, 8, 28),
      progressRingMat
    );
    progressRing.rotation.x = Math.PI / 2;
    progressRing.position.set(0.08, 1.9, 0);
    progressRing.visible = false;
    g.add(progressRing);

    // Rising steam puffs above pot
    const potSteam = [];
    const steamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 });
    for (let i = 0; i < 6; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.1 + (i % 3) * 0.04, 8, 8), steamMat);
      puff.position.set(0.08 + Math.cos(i * 1.1) * 0.22, 2.0 + i * 0.24, Math.sin(i * 1.1) * 0.22);
      puff.userData.phase = i * 1.05;
      g.add(puff);
      potSteam.push(puff);
    }

    const guide = createGuideRing(1.08, 0xff9f1c);
    guide.position.x = 1.65;
    g.add(guide);

    const hitbox = createHitbox(1.4, 2.5, 'boiling_pot');
    g.add(hitbox);
    clickableObjects.push(hitbox);
    scene.add(g);

    stations.boiling_pot = {
      id: 'boiling_pot',
      group: g,
      pos: new THREE.Vector3(-5.8, 0, 3.35),
      standPos: new THREE.Vector3(-4.1, 0, 3.35),
      tagOffset: new THREE.Vector3(0, 2.75, 0),
      guide,
      potTangyuan,
      progressRing,
      progressRingMat,
      potSteam
    };
  }

  // === ROUND FAMILY DINING TABLE & 4 SEATED PANDAS ===

  const TABLE_CENTER = new THREE.Vector3(3.2, 0, 0.6);
  const TABLE_RADIUS = 2.05;
  const TABLE_COLLIDE_R = 2.68;

  {
    const tg = new THREE.Group();
    tg.position.copy(TABLE_CENTER);

    // Pedestal leg
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.72, 1.15, 16), stdMat(0x5c331c, 0.7));
    leg.position.y = 0.575;
    leg.castShadow = true;
    tg.add(leg);

    // Lacquered round tabletop
    const top = new THREE.Mesh(new THREE.CylinderGeometry(TABLE_RADIUS, TABLE_RADIUS, 0.16, 36), stdMat(0x8c3b2b, 0.42, 0.12));
    top.position.y = 1.22;
    top.castShadow = true;
    top.receiveShadow = true;
    tg.add(top);

    const goldEdge = new THREE.Mesh(new THREE.TorusGeometry(TABLE_RADIUS, 0.045, 8, 36), stdMat(0xf4b942, 0.3, 0.4));
    goldEdge.rotation.x = Math.PI / 2;
    goldEdge.position.y = 1.26;
    tg.add(goldEdge);

    // Center festive lazy-susan & warm hotpot centerpiece
    const susan = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.06, 24), stdMat(0xd62828, 0.45));
    susan.position.y = 1.33;
    tg.add(susan);

    const centerPot = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.38, 0.3, 18), stdMat(0xf4b942, 0.3, 0.45));
    centerPot.position.y = 1.5;
    centerPot.castShadow = true;
    tg.add(centerPot);

    const centerSoup = new THREE.Mesh(new THREE.CircleGeometry(0.4, 16), stdMat(0xf4a261, 0.25));
    centerSoup.rotation.x = -Math.PI / 2;
    centerSoup.position.y = 1.66;
    tg.add(centerSoup);

    // Small teapot & cups
    const teapot = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), stdMat(0xb56576, 0.38));
    teapot.position.set(0.58, 1.48, 0.15);
    tg.add(teapot);

    scene.add(tg);
  }

  // 4 Seated Panda Family Members
  const FAMILY_SPECS = [
    {
      id: 'grandpa',
      name: { zh: '爺爺', en: 'Grandpa' },
      emoji: '👴',
      angle: -Math.PI * 0.72,
      headband: 0x8d2b2b,
      scale: 0.96,
      accessory: 'grandpa'
    },
    {
      id: 'grandma',
      name: { zh: '奶奶', en: 'Grandma' },
      emoji: '👵',
      angle: -Math.PI * 0.25,
      headband: 0x9b4d7c,
      scale: 0.93,
      accessory: 'grandma'
    },
    {
      id: 'mom',
      name: { zh: '媽媽', en: 'Mom' },
      emoji: '👩',
      angle: Math.PI * 0.25,
      headband: 0xe05a47,
      scale: 0.94,
      accessory: 'mom'
    },
    {
      id: 'sister',
      name: { zh: '妹妹', en: 'Sister' },
      emoji: '👧',
      angle: Math.PI * 0.72,
      headband: 0xff8fab,
      scale: 0.8,
      accessory: 'sister'
    }
  ];

  const familyMembers = FAMILY_SPECS.map((spec) => {
    const seatR = TABLE_RADIUS + 0.62;
    const sx = TABLE_CENTER.x + Math.cos(spec.angle) * seatR;
    const sz = TABLE_CENTER.z + Math.sin(spec.angle) * seatR;

    const standR = TABLE_RADIUS + 1.55;
    const standPos = new THREE.Vector3(
      Math.min(7.5, Math.max(-3.6, TABLE_CENTER.x + Math.cos(spec.angle) * standR)),
      0,
      Math.min(4.7, Math.max(-4.3, TABLE_CENTER.z + Math.sin(spec.angle) * standR))
    );

    const holder = new THREE.Group();
    holder.position.set(sx, 0, sz);

    // Wooden stool
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.56, 12), stdMat(0x7c4a2a, 0.72));
    stool.position.y = 0.28;
    stool.castShadow = true;
    holder.add(stool);

    const panda = create3DPanda({ isDrummer: false, headbandColor: spec.headband, scale: spec.scale });
    if (panda.paddle) panda.group.remove(panda.paddle);
    panda.group.position.y = 0.45;
    // Face toward table center
    panda.group.rotation.y = Math.atan2(TABLE_CENTER.x - sx, TABLE_CENTER.z - sz);
    holder.add(panda.group);

    // Cute distinguishing family accessories
    if (spec.accessory === 'grandpa') {
      // Round gold glasses
      [-0.14, 0.14].forEach((gx) => {
        const lens = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.016, 6, 16), stdMat(0xf4b942, 0.25, 0.55));
        lens.position.set(gx, 0.04, 0.39);
        panda.head.add(lens);
      });
    } else if (spec.accessory === 'grandma') {
      // Hair bun + jade pin
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), stdMat(0x4a4a4a, 0.7));
      bun.position.set(0, 0.34, -0.18);
      panda.head.add(bun);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.38, 6), stdMat(0x52b788, 0.3, 0.2));
      pin.rotation.z = Math.PI / 2;
      pin.position.set(0, 0.35, -0.18);
      panda.head.add(pin);
    } else if (spec.accessory === 'sister') {
      // Cute pink bow
      [-0.12, 0.12].forEach((bx) => {
        const bow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), stdMat(0xff758f, 0.45));
        bow.scale.set(1.2, 0.75, 0.6);
        bow.position.set(bx, 0.34, 0.12);
        panda.head.add(bow);
      });
    }

    // Served bowl on the table in front of this family member (hidden until served)
    const bowlR = TABLE_RADIUS - 0.52;
    const bx = TABLE_CENTER.x + Math.cos(spec.angle) * bowlR;
    const bz = TABLE_CENTER.z + Math.sin(spec.angle) * bowlR;
    const servedBowl = createSteamingBowlModel({ withSteam: true, scale: 0.95 });
    servedBowl.position.set(bx, 1.3, bz);
    servedBowl.visible = false;
    scene.add(servedBowl);

    const guide = createGuideRing(0.82, 0xffd166);
    holder.add(guide);

    const hitbox = createHitbox(1.05, 2.2, `family_${spec.id}`);
    holder.add(hitbox);
    clickableObjects.push(hitbox);
    scene.add(holder);

    return {
      ...spec,
      interactId: `family_${spec.id}`,
      holder,
      panda,
      pos: new THREE.Vector3(sx, 0, sz),
      standPos,
      servedBowl,
      guide,
      served: false,
      cheerTimer: 0
    };
  });

  // 5) 🔔 圓桌開席團圓鐘 (Reunion Dinner Bell Stand)
  {
    const g = new THREE.Group();
    g.position.set(0.35, 0, 3.35);

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 1.05, 16), stdMat(0x9e2a2b, 0.45));
    ped.position.y = 0.525;
    ped.castShadow = true;
    g.add(ped);

    const cushion = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.1, 16), stdMat(0xf4b942, 0.35, 0.35));
    cushion.position.y = 1.08;
    g.add(cushion);

    const bellMat = stdMat(0xffd166, 0.25, 0.6, { emissive: 0xffb703, emissiveIntensity: 0.15 });
    const bell = new THREE.Group();
    bell.position.y = 1.14;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), bellMat);
    dome.castShadow = true;
    bell.add(dome);
    const button = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 10), stdMat(0xd62828, 0.35));
    button.position.y = 0.3;
    bell.add(button);
    g.add(bell);

    const guide = createGuideRing(0.95, 0xffd166);
    g.add(guide);

    const hitbox = createHitbox(1.15, 2.1, 'dinner_bell');
    g.add(hitbox);
    clickableObjects.push(hitbox);
    scene.add(g);

    stations.dinner_bell = {
      id: 'dinner_bell',
      group: g,
      pos: new THREE.Vector3(0.35, 0, 3.35),
      standPos: new THREE.Vector3(-0.85, 0, 3.35),
      tagOffset: new THREE.Vector3(0, 2.2, 0),
      guide,
      bell,
      bellMat
    };
  }

  // === CHEF PANDA (Player Character) ===

  const chefHolder = new THREE.Group();
  chefHolder.position.set(-1.3, 0, 0.6);
  scene.add(chefHolder);

  const chefPanda = create3DPanda({ isDrummer: false, headbandColor: 0xd62828, scale: 1.04 });
  if (chefPanda.paddle) chefPanda.group.remove(chefPanda.paddle);
  chefHolder.add(chefPanda.group);

  // Cute white chef hat on Chef Panda's head
  const chefHat = createChefHat();
  chefHat.position.set(0, 0.28, -0.02);
  chefPanda.head.add(chefHat);

  // Held items anchor visibly in front of Chef Panda's paws
  const heldItems = createHeldItemModels();
  heldItems.container.position.set(0, 0.62, 0.64);
  chefPanda.group.add(heldItems.container);

  // Floor click destination ripple ring
  const clickRipple = new THREE.Mesh(
    new THREE.TorusGeometry(0.45, 0.045, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0 })
  );
  clickRipple.rotation.x = Math.PI / 2;
  clickRipple.position.y = 0.05;
  scene.add(clickRipple);
  let clickRippleTimer = 0;

  // === GAME STATE ===

  const startTime = performance.now();
  let lanternsLit = false;
  let lanternLightLerp = 0;
  let carrying = 'none'; // 'none' | 'dough' | 'raw_tangyuan' | 'cooked_bowl'
  let potState = 'empty'; // 'empty' | 'cooking' | 'ready'
  let potProgress = 0; // 0 .. 1 over COOK_DURATION
  const COOK_DURATION = 2.6;
  let servedCount = 0;
  let gameFinished = false;
  let celebrationTimer = 0;

  let kneadAnimTimer = 0;
  let bellRingAnim = 0;
  let walkCycle = 0;
  let elapsed = 0;
  let currentSpeech = null;

  // Movement & auto-walk state
  const keys = { up: false, down: false, left: false, right: false };
  let moveTarget = null; // { x, z, interactId }
  let hoveredInteractId = null;

  function syncHeldVisuals() {
    heldItems.doughGroup.visible = carrying === 'dough';
    heldItems.rawGroup.visible = carrying === 'raw_tangyuan';
    heldItems.cookedGroup.visible = carrying === 'cooked_bowl';
  }

  function say(bi) {
    currentSpeech = bi;
    shell.setSpeech(bi, { zh: '熊貓大廚', en: 'Chef Panda' });
  }

  // Determine the single clearest recommended next interactId for glowing floor guides & smart action button
  function getRecommendedInteractId() {
    if (gameFinished) return null;
    if (!lanternsLit) return 'lantern_switch';
    if (servedCount >= 4) return 'dinner_bell';
    if (carrying === 'cooked_bowl') {
      const nextFam = familyMembers.find((f) => !f.served);
      return nextFam ? nextFam.interactId : 'dinner_bell';
    }
    if (potState === 'ready') return 'boiling_pot';
    if (carrying === 'raw_tangyuan') return 'boiling_pot';
    if (carrying === 'dough') return 'rolling_board';
    if (potState === 'cooking') {
      // While pot is boiling, if more bowls are still needed after this one, suggest prepping next dough; otherwise wait by pot
      return (servedCount + 1 < 4) ? 'dough_counter' : 'boiling_pot';
    }
    return 'dough_counter';
  }

  // === PERMANENT FLOATING TAGS & BOTTOM HUD ===

  const tagElements = {};

  function createTagButton(id, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'db3d-prop-tag';
    btn.style.pointerEvents = 'auto';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      onClick();
    });
    floatingTagsEl.appendChild(btn);
    tagElements[id] = btn;
    return btn;
  }

  createTagButton('lantern_switch', () => walkToInteract('lantern_switch'));
  createTagButton('dough_counter', () => walkToInteract('dough_counter'));
  createTagButton('rolling_board', () => walkToInteract('rolling_board'));
  createTagButton('boiling_pot', () => walkToInteract('boiling_pot'));
  createTagButton('dinner_bell', () => walkToInteract('dinner_bell'));
  familyMembers.forEach((f) => {
    createTagButton(f.interactId, () => walkToInteract(f.interactId));
  });

  // Top-left pill
  topLeftEl.innerHTML = `<div class="db3d-act-pill" id="ws3dActPill"></div>`;
  const actPillEl = topLeftEl.querySelector('#ws3dActPill');

  // Permanent Bottom HUD (updated in-place, never destroyed inside click handlers)
  bottomAreaEl.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:0 12px 6px;pointer-events:none;">
      <div id="ws3dCarryPill" class="db3d-act-pill" style="pointer-events:auto;background:rgba(255,251,240,0.95);color:#2b2118;border:2px solid #d99b26;"></div>
      <div id="ws3dServePill" class="db3d-act-pill" style="pointer-events:auto;background:rgba(255,251,240,0.95);color:#2b2118;border:2px solid #c94a38;"></div>
      <button type="button" id="ws3dActionBtn" class="db3d-zongzi-skill-btn ready" style="pointer-events:auto;padding:10px 22px;font-size:0.95rem;"></button>
    </div>
  `;
  const carryPillEl = bottomAreaEl.querySelector('#ws3dCarryPill');
  const servePillEl = bottomAreaEl.querySelector('#ws3dServePill');
  const actionBtnEl = bottomAreaEl.querySelector('#ws3dActionBtn');

  function getInteractTargetById(interactId) {
    if (stations[interactId]) return stations[interactId];
    return familyMembers.find((f) => f.interactId === interactId) || null;
  }

  function findNearestInteractable(maxDist = 2.65) {
    let best = null;
    let bestDist = maxDist;
    const cx = chefHolder.position.x;
    const cz = chefHolder.position.z;

    Object.values(stations).forEach((st) => {
      const d = Math.hypot(st.standPos.x - cx, st.standPos.z - cz);
      if (d < bestDist) {
        bestDist = d;
        best = st.id;
      }
    });
    familyMembers.forEach((f) => {
      const d = Math.hypot(f.standPos.x - cx, f.standPos.z - cz);
      if (d < bestDist) {
        bestDist = d;
        best = f.interactId;
      }
    });
    return best;
  }

  function walkToInteract(interactId) {
    if (gameFinished) return;
    const target = getInteractTargetById(interactId);
    if (!target) return;
    const d = Math.hypot(target.standPos.x - chefHolder.position.x, target.standPos.z - chefHolder.position.z);
    if (d <= 1.25) {
      moveTarget = null;
      triggerInteraction(interactId);
    } else {
      Audio.playClick();
      moveTarget = { x: target.standPos.x, z: target.standPos.z, interactId };
      clickRipple.position.set(target.standPos.x, 0.05, target.standPos.z);
      clickRippleTimer = 0.55;
    }
  }

  actionBtnEl.addEventListener('click', () => {
    if (gameFinished) return;
    const nearId = findNearestInteractable(1.65);
    const recId = getRecommendedInteractId();
    // If standing right next to the recommended station, interact directly; else if near a useful station interact, else walk to recommended
    if (nearId && nearId === recId) {
      triggerInteraction(nearId);
    } else if (recId) {
      walkToInteract(recId);
    } else if (nearId) {
      triggerInteraction(nearId);
    }
  });

  // === STATION & FAMILY INTERACTION LOGIC ===

  function triggerInteraction(interactId) {
    if (gameFinished) return;

    // Face the interacted object
    const targetObj = getInteractTargetById(interactId);
    if (targetObj) {
      const dx = targetObj.pos.x - chefHolder.position.x;
      const dz = targetObj.pos.z - chefHolder.position.z;
      if (Math.hypot(dx, dz) > 0.05) {
        chefHolder.rotation.y = Math.atan2(dx, dz);
      }
    }

    // 1) Lantern Switch
    if (interactId === 'lantern_switch') {
      if (!lanternsLit) {
        lanternsLit = true;
        Audio.playCorrect();
        shell.spawnBurst(new THREE.Vector3(-0.6, 1.8, -4.4), 0xffd166, 22, 4.5, 4.5);
        lanterns.forEach((lg) => shell.spawnBurst(lg.position, 0xffb703, 10, 3.2, 2.2));
        unlockMilestone('ws-5');
        shell.showToast({
          zh: '🏮 暖燈亮起！冬至白晝最短、黑夜最長，家裡真溫暖！',
          en: '🏮 Warm lanterns lit! Winter Solstice has the shortest day and longest night!'
        }, true, 3.4);
        say({
          zh: '燈火通明！現在請到左邊「糯米粉糰桶」拿取粉糰，開始搓冬至湯圓吧！',
          en: 'So warm and bright! Head to the Rice Dough Tub on the left to start making Tangyuan!'
        });
      } else {
        Audio.playClick();
        shell.showToast({
          zh: '🏮 暖紅燈籠已全部點亮，快去準備熱湯圓吧！',
          en: '🏮 All festive lanterns are already glowing brightly!'
        }, true, 2.0);
      }
      refreshHUD();
      return;
    }

    // 2) Dough Counter
    if (interactId === 'dough_counter') {
      if (carrying === 'none') {
        carrying = 'dough';
        syncHeldVisuals();
        Audio.playCollect();
        shell.spawnBurst(new THREE.Vector3(-5.5, 1.7, -2.55), 0xfff9ee, 14, 3.5, 3.5);
        say({
          zh: '拿到軟糯的粉糰了！快拿到「搓湯圓木案板」搓成粉白圓滾滾的湯圓！',
          en: 'Got soft rice dough! Bring it to the Rolling Board to roll round pink & white Tangyuan!'
        });
      } else if (carrying === 'dough') {
        Audio.playBounce();
        shell.showToast({
          zh: '手上已經拿著糯米粉糰，快去「搓湯圓木案板」搓圓吧！',
          en: 'You already have dough! Take it to the Rolling Board!'
        }, false, 2.2);
      } else {
        Audio.playWrong();
        shell.showToast({
          zh: carrying === 'raw_tangyuan'
            ? '手上正拿著生湯圓，快放進「滾水甜湯鍋」烹煮吧！'
            : '手上正端著熱湯圓，快送給圓桌旁的家人享用吧！',
          en: carrying === 'raw_tangyuan'
            ? 'Hands full with raw Tangyuan—drop them in the Boiling Pot!'
            : 'Hands full with a hot bowl—serve it to a family member!'
        }, false, 2.4);
      }
      refreshHUD();
      return;
    }

    // 3) Rolling Board
    if (interactId === 'rolling_board') {
      if (carrying === 'dough') {
        carrying = 'raw_tangyuan';
        kneadAnimTimer = 0.52;
        syncHeldVisuals();
        Audio.playBounce();
        setTimeout(() => { if (!shell.isDestroyed) Audio.playBounce(); }, 140);
        shell.spawnBurst(new THREE.Vector3(-5.6, 1.5, 0.45), 0xffb3c6, 18, 4.2, 4.2);
        say({
          zh: '搓出三顆粉白圓潤的湯圓了！快放進「滾水甜湯鍋」煮熟吧！',
          en: 'Rolled 3 plump pink & white Tangyuan! Put them into the Boiling Sweet Soup Pot!'
        });
      } else if (carrying === 'none') {
        Audio.playWrong();
        shell.showToast({
          zh: '請先到「糯米粉糰桶」拿取糯米粉糰，再來木案板搓湯圓！',
          en: 'Pick up rice dough from the Dough Tub first!'
        }, false, 2.4);
      } else if (carrying === 'raw_tangyuan') {
        Audio.playBounce();
        shell.showToast({
          zh: '湯圓已經搓圓了，快放到「滾水甜湯鍋」裡煮熟！',
          en: 'Tangyuan are rolled! Place them in the Boiling Pot!'
        }, false, 2.2);
      } else {
        Audio.playWrong();
        shell.showToast({
          zh: '快把熱騰騰的湯圓端給圓桌旁的熊貓家人吧！',
          en: 'Serve that steaming bowl to the family table first!'
        }, false, 2.2);
      }
      refreshHUD();
      return;
    }

    // 4) Boiling Pot
    if (interactId === 'boiling_pot') {
      if (potState === 'empty') {
        if (carrying === 'raw_tangyuan') {
          carrying = 'none';
          potState = 'cooking';
          potProgress = 0;
          syncHeldVisuals();
          stations.boiling_pot.potTangyuan.visible = true;
          stations.boiling_pot.progressRing.visible = true;
          Audio.playLaunch();
          shell.spawnBurst(new THREE.Vector3(-5.7, 1.9, 3.35), 0xfff3b0, 14, 3.2, 4.0);
          say({
            zh: '湯圓下鍋啦！等進度環轉成金色，就可以盛起熱騰騰的甜湯圓！',
            en: 'Tangyuan are simmering! Wait for the golden ring, then scoop a steaming bowl!'
          });
        } else if (carrying === 'dough') {
          Audio.playWrong();
          shell.showToast({
            zh: '粉糰還沒搓成湯圓喔！先去「搓湯圓木案板」搓圓再下鍋！',
            en: 'Roll the dough into round Tangyuan on the Rolling Board first!'
          }, false, 2.5);
        } else {
          Audio.playWrong();
          shell.showToast({
            zh: '鍋裡還沒有湯圓！先拿粉糰並到木案板搓圓再放進來！',
            en: 'The pot is empty! Grab dough and roll it on the board first!'
          }, false, 2.5);
        }
      } else if (potState === 'cooking') {
        Audio.playClick();
        shell.showToast({
          zh: '🍲 甜湯正在沸騰中，再等一下就熟了！',
          en: '🍲 Simmering nicely—almost ready!'
        }, true, 1.8);
      } else if (potState === 'ready') {
        if (carrying === 'none') {
          carrying = 'cooked_bowl';
          potState = 'empty';
          potProgress = 0;
          stations.boiling_pot.potTangyuan.visible = false;
          stations.boiling_pot.progressRing.visible = false;
          syncHeldVisuals();
          Audio.playCorrect();
          shell.spawnBurst(new THREE.Vector3(-5.7, 2.0, 3.35), 0xffd166, 20, 4.5, 4.5);
          if (!shell.unlockedStamps.has('ws-2')) {
            unlockMilestone('ws-2');
            shell.showToast({
              zh: '🍡 盛起第一碗熱湯圓！圓潤湯圓象徵團圓美滿！',
              en: '🍡 First steaming Tangyuan bowl ready! Round Tangyuan symbolize reunion!'
            }, true, 3.4);
          }
          const nextFam = familyMembers.find((f) => !f.served);
          say(nextFam ? {
            zh: `熱騰騰的甜湯圓出鍋了！快端到圓桌奉給${nextFam.name.zh}吧！`,
            en: `Steaming Tangyuan ready! Serve this warm bowl to ${nextFam.name.en} at the round table!`
          } : {
            zh: '熱湯圓準備好了！',
            en: 'Steaming Tangyuan ready!'
          });
        } else if (carrying === 'raw_tangyuan') {
          // Slick Overcooked swap: drop fresh raw Tangyuan in AND scoop out the cooked bowl!
          carrying = 'cooked_bowl';
          potState = 'cooking';
          potProgress = 0;
          stations.boiling_pot.potTangyuan.visible = true;
          stations.boiling_pot.progressRing.visible = true;
          syncHeldVisuals();
          Audio.playCorrect();
          shell.spawnBurst(new THREE.Vector3(-5.7, 2.0, 3.35), 0xffd166, 20, 4.5, 4.5);
          if (!shell.unlockedStamps.has('ws-2')) unlockMilestone('ws-2');
          say({
            zh: '好俐落的廚藝！盛起熱湯圓同時又下了新的一鍋，快端去圓桌吧！',
            en: 'Pro chef move! Scooped the hot bowl and dropped a fresh batch in—serve the table!'
          });
        } else {
          Audio.playWrong();
          shell.showToast({
            zh: '手上正拿著東西，先把手上的食材處理好再來盛碗吧！',
            en: 'Your paws are full! Clear your paws to scoop the hot bowl!'
          }, false, 2.2);
        }
      }
      refreshHUD();
      return;
    }

    // 5) Seated Family Members
    if (interactId.startsWith('family_')) {
      const fam = familyMembers.find((f) => f.interactId === interactId);
      if (!fam) return;
      if (fam.served) {
        Audio.playBounce();
        fam.cheerTimer = 0.8;
        shell.showToast({
          zh: `${fam.emoji} ${fam.name.zh}已經開心地享用熱湯圓了！`,
          en: `${fam.emoji} ${fam.name.en} is already happily enjoying warm Tangyuan!`
        }, true, 2.0);
        return;
      }
      if (carrying !== 'cooked_bowl') {
        Audio.playWrong();
        shell.showToast({
          zh: `${fam.emoji} ${fam.name.zh}在等熱騰騰的甜湯圓喔！請先到左邊暖廚煮好再端過來！`,
          en: `${fam.emoji} ${fam.name.en} is waiting for hot Tangyuan—cook a bowl in the kitchen first!`
        }, false, 2.6);
        return;
      }

      // Serve this family member!
      carrying = 'none';
      syncHeldVisuals();
      fam.served = true;
      fam.servedBowl.visible = true;
      fam.cheerTimer = 1.6;
      servedCount += 1;

      Audio.playCorrect();
      shell.spawnBurst(fam.servedBowl.position.clone().add(new THREE.Vector3(0, 0.4, 0)), 0xffd166, 22, 4.5, 4.8);

      if (servedCount === 2) {
        unlockMilestone('ws-3');
        shell.showToast({
          zh: '🏮 冬大過年！長輩與家人都誇你孝順，冬至團聚比過年更隆重！',
          en: '🏮 "Winter Solstice is bigger than New Year!" Warm family cheer fills the room!'
        }, true, 3.8);
        say({
          zh: '太溫馨了！傳統諺語說「冬大過年」，快繼續為其餘家人煮好熱湯圓吧！',
          en: 'Heartwarming! "Winter Solstice is bigger than New Year"—keep serving the rest of the family!'
        });
      } else if (servedCount >= 4) {
        unlockMilestone('ws-4');
        shell.showToast({
          zh: '🍲 滿桌熱湯圓！全家圍坐共享冬至家庭聚餐，太幸福了！',
          en: '🍲 All 4 steaming bowls served! The whole family is gathered for the Winter Solstice feast!'
        }, true, 3.8);
        say(lanternsLit ? {
          zh: '四位家人都端上熱湯圓了！快去搖響「開席團圓鐘」，全家一起慶祝團圓吧！',
          en: 'Everyone has their steaming bowl! Ring the glowing Reunion Dinner Bell to celebrate together!'
        } : {
          zh: '四位家人都端上湯圓了！先到星空窗旁開啟「暖燈開關」，再搖響團圓鐘開席吧！',
          en: 'All bowls served! Flip the Lantern Switch by the starry window, then ring the Reunion Bell!'
        });
      } else {
        const remaining = 4 - servedCount;
        shell.showToast({
          zh: `${fam.emoji} 奉給${fam.name.zh}成功！還有 ${remaining} 位家人等著享用熱湯圓！`,
          en: `${fam.emoji} Served ${fam.name.en}! ${remaining} more family member(s) to serve!`
        }, true, 2.6);
        say({
          zh: `${fam.name.zh}吃得笑咪咪！快回暖廚繼續為其他家人準備熱湯圓吧！`,
          en: `${fam.name.en} is smiling ear to ear! Head back to the kitchen for the next bowl!`
        });
      }
      refreshHUD();
      return;
    }

    // 6) Reunion Dinner Bell
    if (interactId === 'dinner_bell') {
      if (!lanternsLit) {
        Audio.playWrong();
        shell.showToast({
          zh: '🏮 先到星空窗旁開啟「暖燈開關」，讓冬至長夜亮起來吧！',
          en: '🏮 Turn on the Lantern Switch by the starry window first!'
        }, false, 2.6);
        return;
      }
      if (servedCount < 4) {
        Audio.playWrong();
        const left = 4 - servedCount;
        shell.showToast({
          zh: `🔔 還有 ${left} 位家人還沒享用熱湯圓喔，全部端上桌再搖鐘開席！`,
          en: `🔔 ${left} family member(s) still need steaming Tangyuan before ringing the bell!`
        }, false, 2.6);
        return;
      }

      // Grand Finale: Ring Reunion Dinner Bell!
      gameFinished = true;
      bellRingAnim = 1.4;
      celebrationTimer = 2.6;
      Audio.playGong();
      unlockMilestone('ws-1');

      // Fireworks bursts around the round table & all 5 Pandas!
      shell.spawnBurst(stations.dinner_bell.pos.clone().add(new THREE.Vector3(0, 1.5, 0)), 0xffd166, 28, 6.0, 6.0);
      shell.spawnBurst(TABLE_CENTER.clone().add(new THREE.Vector3(0, 2.2, 0)), 0xff6b6b, 32, 6.5, 6.2);
      familyMembers.forEach((f) => {
        f.cheerTimer = 3.0;
        shell.spawnBurst(f.pos.clone().add(new THREE.Vector3(0, 2.0, 0)), 0xffe599, 14, 4.0, 4.5);
      });

      shell.finishGame({
        zh: '🏮 冬至快樂！冬大過年，一家團圓開席啦！🍡',
        en: '🏮 Happy Winter Solstice! Warm Family Reunion Feast! 🍡'
      }, 2400);
    }
  }

  // === UI & LANGUAGE REFRESH ===

  function getCarryText() {
    if (carrying === 'dough') return L({ zh: '🥣 手持：糯米粉糰', en: '🥣 Holding: Rice Dough' });
    if (carrying === 'raw_tangyuan') return L({ zh: '🍡 手持：粉白生湯圓', en: '🍡 Holding: Raw Tangyuan' });
    if (carrying === 'cooked_bowl') return L({ zh: '🍲 手持：熱騰騰甜湯圓', en: '🍲 Holding: Hot Tangyuan Bowl' });
    return L({ zh: '🐾 手持：空手', en: '🐾 Holding: Empty Paws' });
  }

  function getActionBtnLabel() {
    const recId = getRecommendedInteractId();
    if (recId === 'lantern_switch') return L({ zh: '🏮 開啟暖燈（空白鍵）', en: '🏮 Turn On Lanterns (Space)' });
    if (recId === 'dough_counter') return L({ zh: '🥣 拿取糯米粉糰（空白鍵）', en: '🥣 Grab Rice Dough (Space)' });
    if (recId === 'rolling_board') return L({ zh: '🪵 搓粉白湯圓（空白鍵）', en: '🪵 Roll Tangyuan (Space)' });
    if (recId === 'boiling_pot') {
      if (potState === 'ready') return L({ zh: '🍲 盛起熱湯圓（空白鍵）', en: '🍲 Scoop Hot Bowl (Space)' });
      if (potState === 'cooking') return L({ zh: '⏳ 甜湯沸騰中…', en: '⏳ Simmering Sweet Soup…' });
      return L({ zh: '🍲 下鍋煮湯圓（空白鍵）', en: '🍲 Boil Tangyuan (Space)' });
    }
    if (recId && recId.startsWith('family_')) {
      const fam = familyMembers.find((f) => f.interactId === recId);
      if (fam) return L({ zh: `🍡 奉熱湯圓給${fam.name.zh}（空白鍵）`, en: `🍡 Serve ${fam.name.en} (Space)` });
    }
    if (recId === 'dinner_bell') return L({ zh: '🔔 搖響開席團圓鐘！（空白鍵）', en: '🔔 Ring Reunion Bell! (Space)' });
    return L({ zh: '🐾 互動（空白鍵）', en: '🐾 Interact (Space)' });
  }

  function refreshHUD() {
    if (gameFinished) return;
    actPillEl.textContent = L({
      zh: '🏮 冬至暖廚・點擊走過去或 WASD 移動',
      en: '🏮 Winter Solstice Kitchen · Click to Walk or WASD'
    });
    carryPillEl.textContent = getCarryText();
    servePillEl.textContent = L({
      zh: `🪑 圓桌上菜：${servedCount} / 4`,
      en: `🪑 Served: ${servedCount} / 4`
    });
    actionBtnEl.textContent = getActionBtnLabel();

    const recId = getRecommendedInteractId();

    // Update station floating tags
    const lsTag = tagElements.lantern_switch;
    lsTag.textContent = lanternsLit
      ? L({ zh: '🏮 暖燈已亮 ✨', en: '🏮 Lanterns Lit ✨' })
      : L({ zh: '🏮 點擊開啟暖燈', en: '🏮 Flip Lantern Switch' });
    lsTag.style.borderColor = recId === 'lantern_switch' ? '#e63946' : '#d99b26';
    lsTag.classList.toggle('hovered', hoveredInteractId === 'lantern_switch' || recId === 'lantern_switch');

    const doughTag = tagElements.dough_counter;
    doughTag.textContent = L({ zh: '🥣 糯米粉糰桶', en: '🥣 Rice Dough Tub' });
    doughTag.classList.toggle('hovered', hoveredInteractId === 'dough_counter' || recId === 'dough_counter');

    const rollTag = tagElements.rolling_board;
    rollTag.textContent = L({ zh: '🪵 搓湯圓木案板', en: '🪵 Rolling Board' });
    rollTag.classList.toggle('hovered', hoveredInteractId === 'rolling_board' || recId === 'rolling_board');

    const potTag = tagElements.boiling_pot;
    if (potState === 'cooking') {
      const pct = Math.min(99, Math.round(potProgress * 100));
      potTag.textContent = L({ zh: `🍲 煮湯圓中 ${pct}%`, en: `🍲 Boiling ${pct}%` });
      potTag.style.borderColor = '#52b788';
      potTag.style.background = 'rgba(235, 255, 242, 0.96)';
    } else if (potState === 'ready') {
      potTag.textContent = L({ zh: '✨ 熟了！快盛碗 🍲', en: '✨ Ready! Scoop Bowl 🍲' });
      potTag.style.borderColor = '#f4b942';
      potTag.style.background = 'rgba(255, 244, 194, 0.98)';
    } else {
      potTag.textContent = L({ zh: '🍲 滾水甜湯鍋', en: '🍲 Boiling Soup Pot' });
      potTag.style.borderColor = '#d99b26';
      potTag.style.background = 'rgba(255, 251, 240, 0.94)';
    }
    potTag.classList.toggle('hovered', hoveredInteractId === 'boiling_pot' || recId === 'boiling_pot' || potState === 'ready');

    const bellTag = tagElements.dinner_bell;
    if (servedCount >= 4 && lanternsLit) {
      bellTag.textContent = L({ zh: '🔔 搖響開席團圓鐘！', en: '🔔 Ring Reunion Bell!' });
      bellTag.style.borderColor = '#e63946';
      bellTag.style.background = 'rgba(255, 243, 196, 0.98)';
    } else {
      bellTag.textContent = L({ zh: `🔔 團圓鐘 (${servedCount}/4)`, en: `🔔 Reunion Bell (${servedCount}/4)` });
      bellTag.style.borderColor = '#b08968';
      bellTag.style.background = 'rgba(255, 251, 240, 0.86)';
    }
    bellTag.classList.toggle('hovered', hoveredInteractId === 'dinner_bell' || recId === 'dinner_bell');

    // Family member floating order tags
    familyMembers.forEach((f) => {
      const tag = tagElements[f.interactId];
      if (f.served) {
        tag.textContent = L({ zh: `${f.emoji} ${f.name.zh}：好滿足 😋`, en: `${f.emoji} ${f.name.en}: Yummy! 😋` });
        tag.style.borderColor = '#52b788';
        tag.style.background = 'rgba(232, 252, 238, 0.94)';
      } else {
        tag.textContent = L({ zh: `${f.emoji} ${f.name.zh}：想吃熱湯圓 🍡`, en: `${f.emoji} ${f.name.en}: Tangyuan 🍡` });
        tag.style.borderColor = carrying === 'cooked_bowl' ? '#e63946' : '#d99b26';
        tag.style.background = 'rgba(255, 251, 240, 0.95)';
      }
      tag.classList.toggle('hovered', hoveredInteractId === f.interactId || (carrying === 'cooked_bowl' && !f.served));
    });

    // Update glowing 3D floor guide rings
    Object.values(stations).forEach((st) => {
      st.guide.visible = (st.id === recId) || (st.id === 'boiling_pot' && potState === 'ready');
    });
    familyMembers.forEach((f) => {
      f.guide.visible = carrying === 'cooked_bowl' && !f.served;
    });
  }

  // Initial welcome prompt
  say({
    zh: '冬至夜幕最早降臨啦！先點擊星空窗旁的「暖燈開關」點亮滿屋紅燈籠，再煮湯圓款待全家！',
    en: 'Winter Solstice brings the earliest nightfall! Flip the Lantern Switch by the starry window, then cook Tangyuan for the family!'
  });
  refreshHUD();

  // === INPUT HANDLERS (Click-to-Walk/Interact + WASD/Arrows + Space/E) ===

  function findInteractId(obj) {
    let cur = obj;
    while (cur) {
      if (cur.userData && cur.userData.interactId) return cur.userData.interactId;
      cur = cur.parent;
    }
    return null;
  }

  function onPointerMove(e) {
    if (gameFinished) return;
    shell.updatePointerNDC(e);
    shell.raycaster.setFromCamera(shell.pointerNDC, camera);
    const hits = shell.raycaster.intersectObjects(clickableObjects, true);
    const nextHover = hits.length > 0 ? findInteractId(hits[0].object) : null;
    if (nextHover !== hoveredInteractId) {
      hoveredInteractId = nextHover;
      webglHost.style.cursor = nextHover ? 'pointer' : 'default';
      refreshHUD();
    }
  }

  function onPointerDown(e) {
    if (gameFinished) return;
    if (e.button !== 0) return;
    shell.updatePointerNDC(e);
    shell.raycaster.setFromCamera(shell.pointerNDC, camera);

    // 1) Check interactive 3D stations & family members first
    const hits = shell.raycaster.intersectObjects(clickableObjects, true);
    if (hits.length > 0) {
      const id = findInteractId(hits[0].object);
      if (id) {
        walkToInteract(id);
        return;
      }
    }

    // 2) Otherwise walk to clicked floor point
    const floorHits = shell.raycaster.intersectObjects([floorMesh, rug], false);
    if (floorHits.length > 0) {
      const pt = floorHits[0].point;
      const tx = Math.min(7.5, Math.max(-4.15, pt.x));
      const tz = Math.min(4.7, Math.max(-4.2, pt.z));
      moveTarget = { x: tx, z: tz, interactId: null };
      clickRipple.position.set(tx, 0.05, tz);
      clickRippleTimer = 0.55;
      Audio.playClick();
    }
  }

  function onKeyDown(e) {
    if (gameFinished) return;
    const k = e.key.toLowerCase();
    if (k === 'w' || e.key === 'ArrowUp') { keys.up = true; moveTarget = null; }
    else if (k === 's' || e.key === 'ArrowDown') { keys.down = true; moveTarget = null; }
    else if (k === 'a' || e.key === 'ArrowLeft') { keys.left = true; moveTarget = null; }
    else if (k === 'd' || e.key === 'ArrowRight') { keys.right = true; moveTarget = null; }
    else if (e.code === 'Space' || k === 'e') {
      e.preventDefault();
      const nearId = findNearestInteractable(2.15);
      if (nearId) {
        triggerInteraction(nearId);
      } else {
        const recId = getRecommendedInteractId();
        if (recId) walkToInteract(recId);
      }
    }
  }

  function onKeyUp(e) {
    const k = e.key.toLowerCase();
    if (k === 'w' || e.key === 'ArrowUp') keys.up = false;
    else if (k === 's' || e.key === 'ArrowDown') keys.down = false;
    else if (k === 'a' || e.key === 'ArrowLeft') keys.left = false;
    else if (k === 'd' || e.key === 'ArrowRight') keys.right = false;
  }

  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  // === MOVEMENT & COLLISION RESOLUTION ===

  function resolveCollisions(pos) {
    // Keep inside walkable hall (clear of left kitchen counters & walls)
    pos.x = Math.min(7.6, Math.max(-4.2, pos.x));
    pos.z = Math.min(4.75, Math.max(-4.2, pos.z));

    // Push smoothly out of Round Family Table circle
    const dx = pos.x - TABLE_CENTER.x;
    const dz = pos.z - TABLE_CENTER.z;
    const dist = Math.hypot(dx, dz);
    if (dist < TABLE_COLLIDE_R && dist > 0.001) {
      pos.x = TABLE_CENTER.x + (dx / dist) * TABLE_COLLIDE_R;
      pos.z = TABLE_CENTER.z + (dz / dist) * TABLE_COLLIDE_R;
    }

    // Push smoothly out of Dinner Bell stand
    const bdx = pos.x - stations.dinner_bell.pos.x;
    const bdz = pos.z - stations.dinner_bell.pos.z;
    const bDist = Math.hypot(bdx, bdz);
    if (bDist < 0.92 && bDist > 0.001) {
      pos.x = stations.dinner_bell.pos.x + (bdx / bDist) * 0.92;
      pos.z = stations.dinner_bell.pos.z + (bdz / bDist) * 0.92;
    }
  }

  // === ANIMATION & SIMULATION LOOP ===

  const CHEF_SPEED = 6.4;
  let lastPctDisplayed = -1;

  function updateFloatingTagPosition(id, worldPos) {
    const el = tagElements[id];
    if (!el) return;
    if (gameFinished) {
      el.style.display = 'none';
      return;
    }
    const p = shell.projectToScreen(worldPos);
    el.style.display = 'inline-flex';
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y}px`;
  }

  shell.startLoop((dt) => {
    elapsed += dt;

    // 1) Smooth Lantern Lighting Transition
    const targetLit = lanternsLit ? 1 : 0;
    lanternLightLerp += (targetLit - lanternLightLerp) * Math.min(1, dt * 4.0);
    hallWarmLight.intensity = 0.55 + lanternLightLerp * 2.1;
    kitchenLight.intensity = 0.65 + lanternLightLerp * 1.45;
    tableLight.intensity = 0.55 + lanternLightLerp * 1.7;
    stoveGlow.intensity = 1.25 + Math.sin(elapsed * 7) * 0.28;

    lanternBodyMats.forEach((m) => {
      m.emissiveIntensity = 0.12 + lanternLightLerp * 0.95 + Math.sin(elapsed * 3) * 0.06 * lanternLightLerp;
    });
    lanterns.forEach((lg) => {
      lg.rotation.z = Math.sin(elapsed * 1.4 + lg.userData.phase) * 0.055;
    });
    stations.lantern_switch.lever.position.y = 1.5 + (lanternsLit ? 0.08 : -0.04);
    stations.lantern_switch.leverMat.emissiveIntensity = lanternsLit ? 0.95 : 0.35 + Math.sin(elapsed * 5) * 0.2;

    // 2) Boiling Pot Cooking Progress
    if (potState === 'cooking') {
      potProgress = Math.min(1, potProgress + dt / COOK_DURATION);
      const pct = Math.round(potProgress * 100);
      if (pct !== lastPctDisplayed) {
        lastPctDisplayed = pct;
        refreshHUD();
      }
      const ring = stations.boiling_pot.progressRing;
      ring.scale.setScalar(0.75 + potProgress * 0.35);
      ring.rotation.z = elapsed * 2.5;
      stations.boiling_pot.progressRingMat.color.setHex(0x52b788);
      stations.boiling_pot.progressRingMat.emissive.setHex(0x52b788);

      if (potProgress >= 1) {
        potState = 'ready';
        lastPctDisplayed = 100;
        Audio.playSnap();
        shell.spawnBurst(new THREE.Vector3(-5.7, 2.0, 3.35), 0xffd166, 16, 3.8, 4.2);
        refreshHUD();
      }
    } else if (potState === 'ready') {
      const ring = stations.boiling_pot.progressRing;
      ring.scale.setScalar(1.06 + Math.sin(elapsed * 6.5) * 0.09);
      stations.boiling_pot.progressRingMat.color.setHex(0xffd166);
      stations.boiling_pot.progressRingMat.emissive.setHex(0xffb703);
    }

    // Bobbing Tangyuan inside the pot
    if (stations.boiling_pot.potTangyuan.visible) {
      stations.boiling_pot.potTangyuan.children.forEach((ball) => {
        const ph = ball.userData.phase;
        ball.position.y = Math.sin(elapsed * 5.2 + ph) * 0.04 + (potState === 'ready' ? 0.05 : 0);
        ball.position.x = ball.userData.baseX + Math.cos(elapsed * 2.4 + ph) * 0.04;
        ball.position.z = ball.userData.baseZ + Math.sin(elapsed * 2.4 + ph) * 0.04;
      });
    }

    // Rising steam puffs above the boiling pot
    stations.boiling_pot.potSteam.forEach((puff) => {
      const t = (elapsed * 0.85 + puff.userData.phase) % 1;
      puff.position.y = 1.95 + t * 1.15;
      puff.scale.setScalar(0.6 + t * 0.9);
      puff.material.opacity = (1 - t) * (potState === 'empty' ? 0.22 : 0.55);
    });

    // Kneading animation on rolling board
    if (kneadAnimTimer > 0) {
      kneadAnimTimer -= dt;
      stations.rolling_board.kneadBalls.visible = true;
      const bounce = Math.abs(Math.sin(kneadAnimTimer * 24));
      stations.rolling_board.kneadBalls.scale.set(1 + bounce * 0.18, 1 - bounce * 0.16, 1 + bounce * 0.18);
      if (kneadAnimTimer <= 0) {
        stations.rolling_board.kneadBalls.visible = false;
      }
    }

    // 3) Chef Panda Movement (Keyboard OR Click-to-Walk with smart table-circumference steering)
    let moveX = 0;
    let moveZ = 0;
    if (!gameFinished) {
      if (keys.up) moveZ -= 1;
      if (keys.down) moveZ += 1;
      if (keys.left) moveX -= 1;
      if (keys.right) moveX += 1;

      if (moveX !== 0 || moveZ !== 0) {
        const len = Math.hypot(moveX, moveZ);
        moveX /= len;
        moveZ /= len;
        chefHolder.position.x += moveX * CHEF_SPEED * dt;
        chefHolder.position.z += moveZ * CHEF_SPEED * dt;
        resolveCollisions(chefHolder.position);
      } else if (moveTarget) {
        let dx = moveTarget.x - chefHolder.position.x;
        let dz = moveTarget.z - chefHolder.position.z;
        const dist = Math.hypot(dx, dz);

        if (dist <= 0.32) {
          const arrivedId = moveTarget.interactId;
          moveTarget = null;
          if (arrivedId) triggerInteraction(arrivedId);
        } else {
          let dirX = dx / dist;
          let dirZ = dz / dist;

          // If walking near the round table and heading into it, steer smoothly tangentially around it
          const tx = chefHolder.position.x - TABLE_CENTER.x;
          const tz = chefHolder.position.z - TABLE_CENTER.z;
          const tDist = Math.hypot(tx, tz);
          if (tDist < TABLE_COLLIDE_R + 0.55) {
            const nx = tx / (tDist || 1);
            const nz = tz / (tDist || 1);
            const dot = dirX * nx + dirZ * nz;
            if (dot < -0.05) {
              // Choose tangent direction closer to goal
              const tan1x = -nz; const tan1z = nx;
              const tan2x = nz;  const tan2z = -nx;
              const pick1 = (tan1x * dirX + tan1z * dirZ) >= (tan2x * dirX + tan2z * dirZ);
              dirX = (pick1 ? tan1x : tan2x) * 0.92 + nx * 0.15;
              dirZ = (pick1 ? tan1z : tan2z) * 0.92 + nz * 0.15;
              const nLen = Math.hypot(dirX, dirZ) || 1;
              dirX /= nLen;
              dirZ /= nLen;
            }
          }

          const step = Math.min(dist, CHEF_SPEED * dt);
          chefHolder.position.x += dirX * step;
          chefHolder.position.z += dirZ * step;
          moveX = dirX;
          moveZ = dirZ;
          resolveCollisions(chefHolder.position);
        }
      }
    }

    const isMoving = Math.hypot(moveX, moveZ) > 0.05;
    if (isMoving) {
      const targetAngle = Math.atan2(moveX, moveZ);
      let diff = targetAngle - chefHolder.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      chefHolder.rotation.y += diff * Math.min(1, dt * 14);
      walkCycle += dt * 13;
      chefPanda.group.position.y = Math.abs(Math.sin(walkCycle)) * 0.14;
      chefPanda.group.rotation.z = Math.sin(walkCycle) * 0.08;
      if (carrying === 'none') {
        chefPanda.leftArm.rotation.x = Math.sin(walkCycle) * 0.45;
        chefPanda.rightArm.rotation.x = -Math.sin(walkCycle) * 0.45;
      } else {
        chefPanda.leftArm.rotation.x = -0.65;
        chefPanda.rightArm.rotation.x = -0.65;
      }
    } else {
      chefPanda.group.position.y *= 0.85;
      chefPanda.group.rotation.z *= 0.85;
      if (gameFinished) {
        // Victory jump!
        chefPanda.group.position.y = Math.abs(Math.sin(elapsed * 7.5)) * 0.36;
        chefPanda.leftArm.rotation.x = -1.6 + Math.sin(elapsed * 10) * 0.25;
        chefPanda.rightArm.rotation.x = -1.6 - Math.sin(elapsed * 10) * 0.25;
      } else if (carrying !== 'none') {
        chefPanda.leftArm.rotation.x = -0.65;
        chefPanda.rightArm.rotation.x = -0.65;
      } else {
        chefPanda.leftArm.rotation.x *= 0.85;
        chefPanda.rightArm.rotation.x *= 0.85;
      }
    }

    // Animate held steaming bowl steam puffs
    if (heldItems.cookedGroup.visible && heldItems.cookedGroup.userData.steamPuffs) {
      heldItems.cookedGroup.userData.steamPuffs.forEach((p) => {
        const t = (elapsed * 1.1 + p.userData.phase) % 1;
        p.position.y = 0.28 + t * 0.32;
        p.material.opacity = (1 - t) * 0.55;
      });
    }

    // Floor click ripple fade
    if (clickRippleTimer > 0) {
      clickRippleTimer -= dt;
      const p = 1 - Math.max(0, clickRippleTimer / 0.55);
      clickRipple.scale.setScalar(0.5 + p * 1.15);
      clickRipple.material.opacity = (1 - p) * 0.85;
    } else {
      clickRipple.material.opacity = 0;
    }

    // 4) Seated Family Members Idle & Cheer Animation
    familyMembers.forEach((f, idx) => {
      if (f.cheerTimer > 0) {
        f.cheerTimer -= dt;
        const hop = Math.abs(Math.sin(elapsed * 9 + idx)) * 0.24;
        f.panda.group.position.y = 0.45 + hop;
        f.panda.leftArm.rotation.x = -1.45 + Math.sin(elapsed * 12) * 0.22;
        f.panda.rightArm.rotation.x = -1.45 - Math.sin(elapsed * 12) * 0.22;
      } else {
        f.panda.group.position.y = 0.45 + Math.sin(elapsed * 2.2 + idx * 1.5) * 0.03;
        f.panda.head.rotation.y = Math.sin(elapsed * 1.3 + idx * 1.8) * 0.16;
        f.panda.leftArm.rotation.x = f.served ? -0.35 + Math.sin(elapsed * 3.5 + idx) * 0.12 : 0;
        f.panda.rightArm.rotation.x = f.served ? -0.35 - Math.sin(elapsed * 3.5 + idx) * 0.12 : 0;
      }

      if (f.served && f.servedBowl.userData.steamPuffs) {
        f.servedBowl.userData.steamPuffs.forEach((p) => {
          const t = (elapsed * 0.9 + p.userData.phase) % 1;
          p.position.y = 0.28 + t * 0.34;
          p.material.opacity = (1 - t) * 0.45;
        });
      }

      if (f.guide.visible) {
        f.guide.scale.setScalar(1 + Math.sin(elapsed * 5.2 + idx) * 0.09);
      }
    });

    // Pulse station guide rings & Dinner Bell glow
    Object.values(stations).forEach((st) => {
      if (st.guide.visible) {
        st.guide.scale.setScalar(1 + Math.sin(elapsed * 5.2) * 0.09);
      }
    });
    const bellReady = servedCount >= 4 && lanternsLit && !gameFinished;
    stations.dinner_bell.bellMat.emissiveIntensity = bellReady ? 0.65 + Math.sin(elapsed * 7) * 0.35 : 0.12;
    if (bellRingAnim > 0) {
      bellRingAnim -= dt;
      stations.dinner_bell.bell.rotation.z = Math.sin(bellRingAnim * 34) * 0.32;
    } else {
      stations.dinner_bell.bell.rotation.z = 0;
    }

    // 5) Project 3D Floating Tags
    Object.values(stations).forEach((st) => {
      updateFloatingTagPosition(st.id, st.pos.clone().add(st.tagOffset));
    });
    familyMembers.forEach((f) => {
      updateFloatingTagPosition(f.interactId, f.pos.clone().add(new THREE.Vector3(0, 2.35, 0)));
    });

    if (celebrationTimer > 0) {
      celebrationTimer -= dt;
    }
  });

  return {
    refreshLanguage() {
      shell.renderStampsBar();
      if (currentSpeech && !gameFinished) say(currentSpeech);
      refreshHUD();
    },
    destroy() {
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      shell.destroy();
    }
  };
}
