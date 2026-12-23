// Game 4: 清明節 — 熊貓春風切卷軸 (Panda Spring Breeze Slicer)
// Phase A ('play'): Pure Fruit-Ninja joy! Swipe wind blades across leaping bamboo dew leaves to gather 3 Sparks.
// Phase B ('assess'): Calm Floating Scrolls! 3 Memory Scrolls hover steadily in mid-air (never falling off!);
// after 1.2s reading lock, cleanly swipe through (or tap / press 1-3) your chosen scroll!

import { LOGICAL_W, LOGICAL_H, drawRoundRect, drawTextFit, drawTwoPhaseHUD, drawPandaHero } from '../engine/canvasUtils.js';
import { L } from '../i18n.js';
import * as Audio from '../audio.js';

export function createWindSliceGame(host) {
  let time = 0;
  let bladePoints = [];
  let bonusLeaves = [];
  let scrolls = [];
  let leafTimer = 0.45;
  let slicedHalves = [];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function sliceScroll(sc) {
    if (!host.isAssessReady() || sc.eliminated) return;
    Audio.playSlice();

    [-1, 1].forEach((dir) => {
      slicedHalves.push({
        x: sc.x + dir * 20,
        y: sc.y,
        vx: dir * 150,
        vy: -120,
        rot: 0,
        vrot: dir * 6,
        color: sc.option.correct ? '#52b788' : '#e07a5f',
        life: 0.72
      });
    });

    const res = host.submitAnswer(sc.option, sc.x, sc.y);
    if (res === 'wrong') {
      sc.eliminated = true;
    }
  }

  function testSegmentHit(x1, y1, x2, y2, cx, cy, r) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    let tParam = 0;
    if (lenSq > 0.001) {
      tParam = Math.max(0, Math.min(1, ((cx - x1) * dx + (cy - y1) * dy) / lenSq));
    }
    const px = x1 + tParam * dx;
    const py = y1 + tParam * dy;
    return Math.hypot(cx - px, cy - py) <= r;
  }

  function handleSlashSegment(x1, y1, x2, y2) {
    if (host.phase === 'play') {
      for (let i = bonusLeaves.length - 1; i >= 0; i--) {
        const lf = bonusLeaves[i];
        if (testSegmentHit(x1, y1, x2, y2, lf.x, lf.y, lf.r + 16)) {
          Audio.playSlice();
          bonusLeaves.splice(i, 1);
          host.addEnergy(1, lf.x, lf.y);
          if (host.phase !== 'play') break;
        }
      }
    } else if (host.phase === 'assess' && host.isAssessReady()) {
      for (const sc of scrolls) {
        if (!sc.eliminated && testSegmentHit(x1, y1, x2, y2, sc.x, sc.y, sc.r)) {
          sliceScroll(sc);
          break;
        }
      }
    }
  }

  return {
    onEnterAssess(q) {
      bonusLeaves = [];
      bladePoints = [];
      const shuffled = shuffle(q.options);
      const xs = [235, 480, 725];
      scrolls = shuffled.map((opt, idx) => ({
        slot: idx,
        option: opt,
        x: xs[idx],
        baseY: 305,
        y: 305,
        r: 68,
        phase: idx * 1.9,
        eliminated: false
      }));
    },

    onEnterPlay() {
      scrolls = [];
      leafTimer = 0.35;
    },

    onKeyDown(key) {
      if (host.phase === 'assess' && host.isAssessReady()) {
        const idx = key === '1' ? 0 : key === '2' ? 1 : key === '3' ? 2 : -1;
        if (idx >= 0 && scrolls[idx] && !scrolls[idx].eliminated) {
          const target = scrolls[idx];
          bladePoints.push(
            { x: target.x - 85, y: target.y + 52, life: 0.28 },
            { x: target.x, y: target.y, life: 0.28 },
            { x: target.x + 85, y: target.y - 52, life: 0.28 }
          );
          sliceScroll(target);
        }
      }
    },

    onPointerDown(x, y) {
      bladePoints.push({ x, y, life: 0.22 });
      handleSlashSegment(x - 10, y - 10, x + 10, y + 10);
    },

    onPointerMove(x, y, down) {
      if (!down) return;
      const prev = bladePoints[bladePoints.length - 1];
      bladePoints.push({ x, y, life: 0.22 });
      if (bladePoints.length > 22) bladePoints.shift();
      if (prev && Math.hypot(x - prev.x, y - prev.y) > 4) {
        handleSlashSegment(prev.x, prev.y, x, y);
      }
    },

    update(dt) {
      time += dt;

      for (let i = bladePoints.length - 1; i >= 0; i--) {
        bladePoints[i].life -= dt;
        if (bladePoints[i].life <= 0) bladePoints.splice(i, 1);
      }

      if (host.phase === 'play') {
        leafTimer -= dt;
        if (leafTimer <= 0) {
          leafTimer = 0.68;
          bonusLeaves.push({
            x: 160 + Math.random() * (LOGICAL_W - 320),
            y: LOGICAL_H + 25,
            vx: (Math.random() - 0.5) * 140,
            vy: -495 - Math.random() * 110,
            r: 26,
            icon: Math.random() < 0.65 ? '🎋' : '🍃'
          });
        }
        for (let i = bonusLeaves.length - 1; i >= 0; i--) {
          const lf = bonusLeaves[i];
          lf.vy += 410 * dt;
          lf.x += lf.vx * dt;
          lf.y += lf.vy * dt;
          if (lf.y > LOGICAL_H + 60) bonusLeaves.splice(i, 1);
        }
      } else if (host.phase === 'assess') {
        scrolls.forEach((sc) => {
          sc.y = sc.baseY + Math.sin(time * 2.1 + sc.phase) * 10;
        });
      }

      for (let i = slicedHalves.length - 1; i >= 0; i--) {
        const h = slicedHalves[i];
        h.life -= dt;
        h.vy += 450 * dt;
        h.x += h.vx * dt;
        h.y += h.vy * dt;
        h.rot += h.vrot * dt;
        if (h.life <= 0) slicedHalves.splice(i, 1);
      }
    },

    draw(ctx) {
      const sky = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      sky.addColorStop(0, '#e6f5ea');
      sky.addColorStop(0.55, '#cbead7');
      sky.addColorStop(1, '#74b49b');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      ctx.fillStyle = '#529b7e';
      ctx.beginPath();
      ctx.moveTo(0, LOGICAL_H);
      ctx.quadraticCurveTo(260, 355, 520, 425);
      ctx.quadraticCurveTo(780, 485, LOGICAL_W, 370);
      ctx.lineTo(LOGICAL_W, LOGICAL_H);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#3b7f66';
      ctx.beginPath();
      ctx.moveTo(0, LOGICAL_H);
      ctx.quadraticCurveTo(300, 450, 660, 445);
      ctx.quadraticCurveTo(840, 445, LOGICAL_W, 480);
      ctx.lineTo(LOGICAL_W, LOGICAL_H);
      ctx.closePath();
      ctx.fill();

      drawPandaHero(ctx, 76, LOGICAL_H - 66, {
        scale: 0.96,
        accessory: 'spring',
        mood: host.feverTimer > 0 ? 'happy' : 'normal',
        wave: time * 4.5
      });

      // Phase A: Leaping Bamboo Dew Leaves
      bonusLeaves.forEach((lf) => {
        ctx.save();
        ctx.translate(lf.x, lf.y);
        ctx.fillStyle = 'rgba(255, 252, 236, 0.88)';
        ctx.strokeStyle = '#2f7d6d';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, lf.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawTextFit(ctx, lf.icon, 0, 2, 32, 24);
        ctx.restore();
      });

      slicedHalves.forEach((h) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, h.life);
        ctx.translate(h.x, h.y);
        ctx.rotate(h.rot);
        drawRoundRect(ctx, -30, -24, 60, 48, 10);
        ctx.fillStyle = h.color;
        ctx.fill();
        ctx.restore();
      });

      // Phase B: Calm Hovering Memory Scrolls
      if (host.phase === 'assess') {
        const ready = host.isAssessReady();
        scrolls.forEach((sc) => {
          ctx.save();
          ctx.globalAlpha = sc.eliminated ? 0.18 : (ready ? 1 : 0.72);
          ctx.translate(sc.x, sc.y);

          ctx.fillStyle = '#7f4f24';
          drawRoundRect(ctx, -84, -48, 15, 96, 6);
          ctx.fill();
          drawRoundRect(ctx, 69, -48, 15, 96, 6);
          ctx.fill();

          drawRoundRect(ctx, -74, -44, 148, 88, 14);
          ctx.fillStyle = '#fffaf0';
          ctx.shadowColor = 'rgba(47, 125, 109, 0.45)';
          ctx.shadowBlur = 18;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = ready ? '#2f7d6d' : '#95c5b8';
          ctx.lineWidth = 3.5;
          ctx.stroke();

          ctx.fillStyle = '#2f7d6d';
          ctx.beginPath();
          ctx.arc(-56, -28, 12, 0, Math.PI * 2);
          ctx.fill();
          drawTextFit(ctx, String(sc.slot + 1), -56, -27, 18, 12, '900', '#ffffff');

          drawTextFit(ctx, sc.option.icon, 4, -14, 44, 28);
          drawTextFit(ctx, L(sc.option), 0, 20, 134, 18, '900', '#2d2520');
          ctx.restore();
        });
      }

      if (bladePoints.length > 1) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < bladePoints.length; i++) {
          const p0 = bladePoints[i - 1];
          const p1 = bladePoints[i];
          const ratio = i / bladePoints.length;
          ctx.strokeStyle = `rgba(210, 255, 224, ${ratio * 0.94})`;
          ctx.lineWidth = 3 + ratio * 10;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      drawTwoPhaseHUD(ctx, host);
    }
  };
}
