// Shared Three.js 3D Stage Foundation for ALL Flagship Zero-Quiz 3D Festival Games
// Provides crisp WebGL setup, warm lighting, 3D particles, reliable transparent raycast pedestals,
// floating 3D-projected tags, Panda Master speech bubbles, and clean lifecycle teardown.

import * as THREE from '../vendor/three/three.module.js';
import { L, getLang } from '../i18n.js';
import { recordAssessment, recordStampCollected, recordGameFinish } from '../assessmentStore.js';
import * as Audio from '../audio.js';

export { THREE };

export function stdMat(color, roughness = 0.52, metalness = 0.08, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    flatShading: false,
    ...extra
  });
}

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Creates a reusable Three.js 3D stage shell inside `containerEl` with HUD overlays,
 * 3D particle bursts, stamp tracking, assessment logging, and reliable Raycasting.
 */
export function create3DStageShell(containerEl, gameDef, onCompleteCallback, {
  skyColor = 0xcdece6,
  fogColor = 0xdaf1eb,
  fogNear = 36,
  fogFar = 140,
  hemiSky = 0xfff9e6,
  hemiGround = 0x3b8c7e,
  hemiIntensity = 1.05,
  sunColor = 0xfff4d6,
  sunIntensity = 1.35,
  sunPos = [16, 26, 18]
} = {}) {
  let destroyed = false;
  let rafId = null;
  let lastTs = performance.now();
  let toastState = null;

  const unlockedStamps = new Set();
  const sessionResults = [];
  let firstTryCount = 0;

  containerEl.innerHTML = `
    <div class="db3d-root">
      <div class="db3d-webgl"></div>
      <div class="db3d-floating-tags" id="s3dFloatingTags"></div>
      <div class="db3d-hud">
        <div class="db3d-top-row">
          <div class="db3d-top-left" id="s3dTopLeft"></div>
          <div class="db3d-stamps-bar" id="s3dStampsBar"></div>
        </div>
        <div class="db3d-speech-bubble hidden" id="s3dSpeechBubble"></div>
        <div class="db3d-center-banner hidden" id="s3dCenterBanner"></div>
        <div class="db3d-toast hidden" id="s3dToast"></div>
        <div class="db3d-bottom-area" id="s3dBottomArea"></div>
      </div>
    </div>
  `;

  const webglHost = containerEl.querySelector('.db3d-webgl');
  const floatingTagsEl = containerEl.querySelector('#s3dFloatingTags');
  const topLeftEl = containerEl.querySelector('#s3dTopLeft');
  const stampsBarEl = containerEl.querySelector('#s3dStampsBar');
  const speechBubbleEl = containerEl.querySelector('#s3dSpeechBubble');
  const centerBannerEl = containerEl.querySelector('#s3dCenterBanner');
  const toastEl = containerEl.querySelector('#s3dToast');
  const bottomAreaEl = containerEl.querySelector('#s3dBottomArea');

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(skyColor);
  scene.fog = new THREE.Fog(fogColor, fogNear, fogFar);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  webglHost.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.2, 220);

  const hemiLight = new THREE.HemisphereLight(hemiSky, hemiGround, hemiIntensity);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(sunColor, sunIntensity);
  sunLight.position.set(sunPos[0], sunPos[1], sunPos[2]);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 90;
  sunLight.shadow.camera.left = -22;
  sunLight.shadow.camera.right = 22;
  sunLight.shadow.camera.top = 22;
  sunLight.shadow.camera.bottom = -22;
  scene.add(sunLight);

  // 3D Particle System
  const particles = [];
  const particleGeo = new THREE.SphereGeometry(0.14, 6, 6);

  function spawnBurst(pos, colorHex, count = 16, speed = 5.0, upward = 4.0) {
    const pMat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(particleGeo, pMat);
      m.position.copy(pos);
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.4 + Math.random() * 0.8);
      scene.add(m);
      particles.push({
        mesh: m,
        vx: Math.cos(ang) * spd,
        vy: upward * (0.4 + Math.random() * 0.9),
        vz: Math.sin(ang) * spd,
        life: 0.6 + Math.random() * 0.45,
        maxLife: 1.05
      });
    }
  }

  function resize() {
    const rect = webglHost.getBoundingClientRect();
    const w = Math.max(320, rect.width || 960);
    const h = Math.max(180, rect.height || 540);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();

  function renderStampsBar() {
    stampsBarEl.innerHTML = gameDef.questions
      .map((q) => {
        const lit = unlockedStamps.has(q.id);
        return `<span class="db3d-stamp ${lit ? 'lit' : ''}" title="${L(q.concept)}">${q.stamp}</span>`;
      })
      .join('');
  }
  renderStampsBar();

  function setSpeech(biOrStr, speakerName = { zh: '熊貓師傅', en: 'Master Panda' }) {
    if (!biOrStr) {
      speechBubbleEl.classList.add('hidden');
      return;
    }
    const msg = typeof biOrStr === 'string' ? biOrStr : L(biOrStr);
    speechBubbleEl.innerHTML = `<span class="db3d-speech-avatar">🐼</span><span><strong>${L(speakerName)}：</strong>${msg}</span>`;
    speechBubbleEl.classList.remove('hidden');
  }

  function showToast(text, isPositive = true, duration = 2.8) {
    toastState = { timer: duration };
    toastEl.textContent = typeof text === 'string' ? text : L(text);
    toastEl.className = `db3d-toast ${isPositive ? 'ok' : 'hint'}`;
  }

  function logAndUnlock({ questionId, concept, stamp, correct, responseMs, hadMistake }) {
    recordAssessment({
      gameId: gameDef.id,
      questionId,
      concept,
      correct,
      responseMs
    });
    if (correct) {
      recordStampCollected(gameDef.id, questionId);
      unlockedStamps.add(questionId);
      if (!hadMistake) firstTryCount += 1;
      if (!sessionResults.some((r) => r.questionId === questionId)) {
        sessionResults.push({
          questionId,
          concept,
          stamp,
          firstTry: !hadMistake
        });
      }
      renderStampsBar();
    }
  }

  function finishGame(victoryText, delayMs = 2100) {
    Audio.playVictory();
    recordGameFinish(gameDef.id);
    centerBannerEl.textContent = typeof victoryText === 'string' ? victoryText : L(victoryText);
    centerBannerEl.classList.remove('hidden');
    bottomAreaEl.innerHTML = '';
    floatingTagsEl.innerHTML = '';
    setSpeech(null);

    setTimeout(() => {
      if (!destroyed && onCompleteCallback) {
        onCompleteCallback({
          stampsUnlocked: unlockedStamps.size,
          stampsTotal: gameDef.questions.length,
          firstTryCount,
          results: sessionResults
        });
      }
    }, delayMs);
  }

  // Reusable 3D Pedestal Picker Helper (zero-stuck transparent hitboxes + recursive raycast + floating tags)
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2(-9, -9);

  function findSlotIndex(obj) {
    let cur = obj;
    while (cur) {
      if (cur.userData && typeof cur.userData.slotIndex === 'number') return cur.userData.slotIndex;
      cur = cur.parent;
    }
    return -1;
  }

  function projectToScreen(worldPos) {
    const rect = webglHost.getBoundingClientRect();
    const p = worldPos.clone().project(camera);
    return {
      x: (p.x * 0.5 + 0.5) * (rect.width || 960),
      y: (-p.y * 0.5 + 0.5) * (rect.height || 540)
    };
  }

  function updateBase(dt) {
    if (toastState) {
      toastState.timer -= dt;
      if (toastState.timer <= 0) {
        toastState = null;
        toastEl.classList.add('hidden');
      }
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        scene.remove(p.mesh);
        particles.splice(i, 1);
        continue;
      }
      p.vy -= 10.5 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.scale.setScalar(Math.max(0.05, p.life / p.maxLife));
    }
  }

  function startLoop(onTick) {
    lastTs = performance.now();
    const tick = (now) => {
      if (destroyed) return;
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      updateBase(dt);
      onTick(dt);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);

  return {
    scene,
    camera,
    renderer,
    webglHost,
    floatingTagsEl,
    topLeftEl,
    stampsBarEl,
    speechBubbleEl,
    centerBannerEl,
    toastEl,
    bottomAreaEl,
    raycaster,
    pointerNDC,
    unlockedStamps,
    get isDestroyed() { return destroyed; },
    getLang,
    spawnBurst,
    renderStampsBar,
    setSpeech,
    showToast,
    logAndUnlock,
    finishGame,
    findSlotIndex,
    projectToScreen,
    startLoop,
    updatePointerNDC(e) {
      const rect = webglHost.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    },
    destroy(cleanupFn) {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (cleanupFn) cleanupFn();
      renderer.dispose();
      containerEl.innerHTML = '';
    }
  };
}
