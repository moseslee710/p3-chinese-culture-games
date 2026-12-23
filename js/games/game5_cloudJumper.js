// Game 5: 重陽節 — 熊貓秋風登高跳 (Panda Autumn Sky Hopper)
// Phase A ('play'): Pure Doodle-Jump cloud hopping! Steer Panda up autumn clouds to gather 3 Golden Flowers.
// Phase B ('assess'): Scenic Rest Cloud! Panda rests calmly below 3 Answer Clouds; after 1.2s reading lock,
// choose a cloud (click or press 1/2/3) for Panda to leap gracefully straight onto that exact cloud!

import { LOGICAL_W, LOGICAL_H, drawRoundRect, drawTextFit, drawTwoPhaseHUD, drawPandaHero } from '../engine/canvasUtils.js';
import { L } from '../i18n.js';
import * as Audio from '../audio.js';

export function createCloudJumperGame(host) {
  let cameraY = 0;
  let hero = { x: LOGICAL_W / 2, y: 400, vx: 0, vy: -520, r: 24 };
  let pointerTargetX = null;
  let platforms = [];
  let coins = [];
  let highestPlatY = 460;

  // Phase B steady clouds & leaping animation
  let answerClouds = [];
  let leapAnim = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function initClouds() {
    platforms = [];
    coins = [];
    cameraY = 0;
    hero = { x: LOGICAL_W / 2, y: 400, vx: 0, vy: -540, r: 24 };
    platforms.push({ x: LOGICAL_W / 2 - 150, y: 465, w: 300, h: 24 });
    highestPlatY = 465;
    for (let i = 0; i < 9; i++) spawnNextCloud();
  }

  function spawnNextCloud() {
    highestPlatY -= 80;
    const w = 140;
    const x = 90 + Math.random() * (LOGICAL_W - w - 180);
    platforms.push({ x, y: highestPlatY, w, h: 22 });
    if (Math.random() < 0.78) {
      coins.push({ x: x + w / 2, y: highestPlatY - 28, r: 19, alive: true });
    }
  }

  function startLeapToCloud(ac) {
    if (!host.isAssessReady() || leapAnim || !ac || ac.eliminated) return;
    Audio.playJump();
    leapAnim = {
      startX: hero.x,
      startY: 428,
      target: ac,
      t: 0
    };
  }

  initClouds();

  return {
    onEnterAssess(q) {
      leapAnim = null;
      const shuffled = shuffle(q.options);
      const xs = [95, 375, 655];
      answerClouds = shuffled.map((opt, idx) => ({
        slot: idx,
        option: opt,
        x: xs[idx],
        y: 235,
        w: 210,
        h: 78,
        eliminated: false
      }));
      hero.x = LOGICAL_W / 2;
    },

    onEnterPlay() {
      answerClouds = [];
      leapAnim = null;
      initClouds();
      hero.vy = -780; // Autumn rocket boost!
    },

    onKeyDown(key) {
      if (host.phase === 'assess' && host.isAssessReady()) {
        if (key === '1') startLeapToCloud(answerClouds[0]);
        if (key === '2') startLeapToCloud(answerClouds[1]);
        if (key === '3') startLeapToCloud(answerClouds[2]);
        if (key === ' ' || key === 'ArrowUp' || key === 'Enter') {
          let best = null;
          let bestDist = Infinity;
          answerClouds.forEach((ac) => {
            if (ac.eliminated) return;
            const d = Math.abs(hero.x - (ac.x + ac.w / 2));
            if (d < bestDist) {
              bestDist = d;
              best = ac;
            }
          });
          if (best) startLeapToCloud(best);
        }
      }
    },

    onPointerDown(x, y) {
      if (host.phase === 'assess') {
        if (!host.isAssessReady() || leapAnim) return;
        for (const ac of answerClouds) {
          if (!ac.eliminated && x >= ac.x && x <= ac.x + ac.w && y >= ac.y - 10 && y <= ac.y + ac.h + 15) {
            startLeapToCloud(ac);
            return;
          }
        }
        return;
      }
      pointerTargetX = x;
    },

    onPointerMove(x) {
      pointerTargetX = x;
    },

    update(dt) {
      if (host.phase === 'play') {
        const keySpeed = 480;
        let usedKeys = false;
        if (host.keys.has('ArrowLeft') || host.keys.has('a') || host.keys.has('A')) {
          hero.vx = -keySpeed;
          usedKeys = true;
        } else if (host.keys.has('ArrowRight') || host.keys.has('d') || host.keys.has('D')) {
          hero.vx = keySpeed;
          usedKeys = true;
        }

        if (!usedKeys && pointerTargetX !== null) {
          const dx = pointerTargetX - hero.x;
          hero.vx = Math.max(-520, Math.min(520, dx * 6.5));
        } else if (!usedKeys) {
          hero.vx *= 0.88;
        }

        hero.vy += 1060 * dt;
        hero.x += hero.vx * dt;
        hero.y += hero.vy * dt;

        if (hero.x < -20) hero.x = LOGICAL_W + 20;
        if (hero.x > LOGICAL_W + 20) hero.x = -20;

        const desiredCam = hero.y - 295;
        if (desiredCam < cameraY) {
          cameraY += (desiredCam - cameraY) * Math.min(1, dt * 8);
        }

        while (highestPlatY > cameraY - 240) spawnNextCloud();

        // Safety cloud bounce at bottom
        if (hero.y > cameraY + LOGICAL_H - 28 && hero.vy > 0) {
          hero.y = cameraY + LOGICAL_H - 28;
          hero.vy = -610;
          Audio.playJump();
        }

        for (const c of coins) {
          if (!c.alive) continue;
          if (Math.hypot(hero.x - c.x, hero.y - c.y) < hero.r + c.r) {
            c.alive = false;
            host.addEnergy(1, c.x, c.y - cameraY);
            if (host.phase !== 'play') return;
          }
        }

        if (hero.vy > 0) {
          for (const p of platforms) {
            if (
              hero.x + 16 > p.x &&
              hero.x - 16 < p.x + p.w &&
              hero.y + hero.r >= p.y &&
              hero.y + hero.r <= p.y + p.h + 18
            ) {
              hero.y = p.y - hero.r;
              hero.vy = -590;
              Audio.playJump();
              host.juice.burst(hero.x, p.y - cameraY, '#ffffff', 6, 100);
              break;
            }
          }
        }

        platforms = platforms.filter((p) => p.y < cameraY + LOGICAL_H + 140);
        coins = coins.filter((c) => c.alive && c.y < cameraY + LOGICAL_H + 140);
      } else if (host.phase === 'assess') {
        if (leapAnim) {
          leapAnim.t += dt * 2.8;
          const t = Math.min(1, leapAnim.t);
          const tx = leapAnim.target.x + leapAnim.target.w / 2;
          const ty = leapAnim.target.y - 18;
          hero.x = leapAnim.startX + (tx - leapAnim.startX) * t;
          hero.screenY = leapAnim.startY + (ty - leapAnim.startY) * t - Math.sin(t * Math.PI) * 90;
          if (t >= 1) {
            const target = leapAnim.target;
            leapAnim = null;
            const res = host.submitAnswer(target.option, tx, target.y + 30);
            if (res === 'wrong') {
              target.eliminated = true;
              hero.screenY = 428;
            }
          }
        } else {
          // Gentle horizontal strolling on the wide Scenic Rest Cloud
          if (host.keys.has('ArrowLeft') || host.keys.has('a') || host.keys.has('A')) hero.x -= 420 * dt;
          if (host.keys.has('ArrowRight') || host.keys.has('d') || host.keys.has('D')) hero.x += 420 * dt;
          else if (pointerTargetX !== null) hero.x += (pointerTargetX - hero.x) * Math.min(1, dt * 8);
          hero.x = Math.max(120, Math.min(LOGICAL_W - 120, hero.x));
          hero.screenY = 428 + Math.sin(performance.now() * 0.007) * 4;
        }
      }
    },

    draw(ctx) {
      const sky = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      sky.addColorStop(0, '#5a9ec9');
      sky.addColorStop(0.55, '#f6d8a8');
      sky.addColorStop(1, '#e89d58');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const parallax = host.phase === 'play' ? Math.max(0, Math.min(120, -cameraY * 0.05)) : 30;
      ctx.fillStyle = 'rgba(154, 92, 54, 0.34)';
      ctx.beginPath();
      ctx.moveTo(0, LOGICAL_H);
      ctx.lineTo(180, 360 + parallax);
      ctx.lineTo(390, 440 + parallax);
      ctx.lineTo(640, 330 + parallax);
      ctx.lineTo(LOGICAL_W, 430 + parallax);
      ctx.lineTo(LOGICAL_W, LOGICAL_H);
      ctx.closePath();
      ctx.fill();

      if (host.phase === 'play') {
        platforms.forEach((p) => {
          const sy = p.y - cameraY;
          if (sy < -40 || sy > LOGICAL_H + 40) return;
          ctx.fillStyle = 'rgba(255, 253, 246, 0.92)';
          drawRoundRect(ctx, p.x, sy, p.w, p.h, 12);
          ctx.fill();
          ctx.strokeStyle = 'rgba(217, 155, 38, 0.35)';
          ctx.lineWidth = 2;
          ctx.stroke();
        });

        coins.forEach((c) => {
          if (!c.alive) return;
          const sy = c.y - cameraY;
          if (sy < -30 || sy > LOGICAL_H + 30) return;
          ctx.fillStyle = 'rgba(255, 236, 153, 0.9)';
          ctx.strokeStyle = '#52b788';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(c.x, sy, c.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          drawTextFit(ctx, '🌻', c.x, sy + 1, 26, 20);
        });
      } else if (host.phase === 'assess') {
        // Wide Golden Scenic Rest Cloud at bottom
        ctx.fillStyle = 'rgba(255, 253, 246, 0.95)';
        drawRoundRect(ctx, 90, 456, LOGICAL_W - 180, 30, 15);
        ctx.fill();
        ctx.strokeStyle = '#d99b26';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // 3 Steady Answer Clouds above
        const ready = host.isAssessReady();
        answerClouds.forEach((ac) => {
          ctx.save();
          ctx.globalAlpha = ac.eliminated ? 0.2 : (ready ? 1 : 0.72);
          const isUnder = ready && !ac.eliminated && Math.abs(hero.x - (ac.x + ac.w / 2)) < ac.w / 2 + 10;

          drawRoundRect(ctx, ac.x, ac.y, ac.w, ac.h, 22);
          const grad = ctx.createLinearGradient(ac.x, ac.y, ac.x, ac.y + ac.h);
          grad.addColorStop(0, '#fffdf5');
          grad.addColorStop(1, '#ffe2a8');
          ctx.fillStyle = grad;
          ctx.shadowColor = 'rgba(217, 119, 36, 0.55)';
          ctx.shadowBlur = isUnder ? 22 : 12;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = isUnder ? '#c94a38' : '#d97724';
          ctx.lineWidth = isUnder ? 4 : 3;
          ctx.stroke();

          ctx.fillStyle = '#d97724';
          ctx.beginPath();
          ctx.arc(ac.x + 22, ac.y + 22, 12, 0, Math.PI * 2);
          ctx.fill();
          drawTextFit(ctx, String(ac.slot + 1), ac.x + 22, ac.y + 23, 18, 12, '900', '#ffffff');

          drawTextFit(ctx, ac.option.icon, ac.x + ac.w / 2, ac.y + 25, 42, 26);
          drawTextFit(ctx, L(ac.option), ac.x + ac.w / 2, ac.y + 56, ac.w - 20, 17, '900', '#2d2520');
          ctx.restore();
        });
      }

      // Cute Panda Explorer Hero
      const hy = host.phase === 'play' ? (hero.y - cameraY) : (hero.screenY ?? 428);
      ctx.save();
      ctx.translate(hero.x, hy);
      if (host.feverTimer > 0 || leapAnim) {
        ctx.fillStyle = 'rgba(255, 215, 102, 0.45)';
        ctx.beginPath();
        ctx.arc(0, 0, 38, 0, Math.PI * 2);
        ctx.fill();
      }
      drawPandaHero(ctx, 0, -4, {
        scale: 0.88,
        accessory: 'autumn',
        mood: hero.vy < -650 || host.feverTimer > 0 || leapAnim ? 'happy' : 'normal',
        wave: performance.now() * 0.01
      });
      ctx.restore();

      drawTwoPhaseHUD(ctx, host);
    }
  };
}
