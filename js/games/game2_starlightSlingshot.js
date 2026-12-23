// Game 2: 中秋節 — 熊貓星光彈弓手 (Panda Starlight Slingshot)
// Phase A ('play'): Pure slingshot physics fun! Drag & release to pop 3 Bamboo Star Bubbles.
// Phase B ('assess'): Starlight Lock Mode! Read calmly, then click a Sky Lantern (or press 1/2/3)
// so Panda fires a guaranteed homing firework arrow — zero frustrating physics misfires!

import { LOGICAL_W, LOGICAL_H, drawRoundRect, drawTextFit, drawTwoPhaseHUD, drawPandaHero } from '../engine/canvasUtils.js';
import { L } from '../i18n.js';
import * as Audio from '../audio.js';

const SLING_X = 165;
const SLING_Y = 398;
const GRAVITY = 490;
const MAX_PULL = 115;

export function createStarlightSlingshotGame(host) {
  let time = 0;
  let dragging = false;
  let pullX = SLING_X;
  let pullY = SLING_Y;
  let keyAngle = -0.55;
  let projectiles = [];
  let bubbles = [];
  let lanterns = [];
  let hoveredIdx = -1;
  let homingShot = null;

  const stars = Array.from({ length: 42 }, () => ({
    x: Math.random() * LOGICAL_W,
    y: 40 + Math.random() * 290,
    r: 1 + Math.random() * 2.2,
    phase: Math.random() * Math.PI * 2
  }));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function spawnBubbles() {
    bubbles = [];
    const spots = [
      { x: 430, y: 240 },
      { x: 580, y: 190 },
      { x: 720, y: 265 },
      { x: 520, y: 350 },
      { x: 790, y: 365 }
    ];
    spots.forEach((s, i) => {
      bubbles.push({
        x: s.x,
        y: s.y,
        r: 25,
        vy: -14 - (i % 3) * 6,
        phase: i * 1.4
      });
    });
  }

  function firePhysicsOrb(vx, vy) {
    Audio.playLaunch();
    projectiles.push({
      x: SLING_X,
      y: SLING_Y,
      vx,
      vy,
      r: 14,
      bounces: 0,
      trail: []
    });
  }

  function fireHomingAtLantern(lantern) {
    if (!host.isAssessReady() || homingShot || !lantern || lantern.eliminated) return;
    Audio.playLaunch();
    homingShot = {
      startX: SLING_X,
      startY: SLING_Y,
      target: lantern,
      t: 0,
      trail: []
    };
  }

  spawnBubbles();

  return {
    onEnterAssess(q) {
      dragging = false;
      pullX = SLING_X;
      pullY = SLING_Y;
      projectiles = [];
      bubbles = [];
      homingShot = null;
      const shuffled = shuffle(q.options);
      const positions = [
        { x: 430, y: 275 },
        { x: 630, y: 245 },
        { x: 820, y: 305 }
      ];
      lanterns = shuffled.map((opt, idx) => ({
        slot: idx,
        option: opt,
        baseX: positions[idx].x,
        baseY: positions[idx].y,
        x: positions[idx].x,
        y: positions[idx].y,
        phase: idx * 2.1,
        radius: 58,
        eliminated: false
      }));
    },

    onEnterPlay() {
      lanterns = [];
      homingShot = null;
      spawnBubbles();
    },

    onKeyDown(key) {
      if (host.phase === 'play') {
        if (key === 'ArrowUp' || key === 'w' || key === 'W') keyAngle = Math.max(-1.2, keyAngle - 0.09);
        if (key === 'ArrowDown' || key === 's' || key === 'S') keyAngle = Math.min(-0.15, keyAngle + 0.09);
        if (key === ' ' || key === 'Enter') {
          firePhysicsOrb(Math.cos(keyAngle) * 760, Math.sin(keyAngle) * 760);
        }
      } else if (host.phase === 'assess' && host.isAssessReady()) {
        if (key === '1') fireHomingAtLantern(lanterns[0]);
        if (key === '2') fireHomingAtLantern(lanterns[1]);
        if (key === '3') fireHomingAtLantern(lanterns[2]);
      }
    },

    onPointerDown(x, y) {
      if (host.phase === 'assess') {
        if (!host.isAssessReady() || homingShot) return;
        for (const l of lanterns) {
          if (!l.eliminated && Math.hypot(x - l.x, y - l.y) <= l.radius + 16) {
            fireHomingAtLantern(l);
            return;
          }
        }
        return;
      }

      // Phase A: slingshot drag anywhere
      dragging = true;
      const dx = x - SLING_X;
      const dy = y - SLING_Y;
      const dist = Math.hypot(dx, dy);
      if (dist > MAX_PULL) {
        pullX = SLING_X + (dx / dist) * MAX_PULL;
        pullY = SLING_Y + (dy / dist) * MAX_PULL;
      } else {
        pullX = x;
        pullY = y;
      }
    },

    onPointerMove(x, y, down) {
      if (host.phase === 'assess') {
        hoveredIdx = -1;
        lanterns.forEach((l, idx) => {
          if (!l.eliminated && Math.hypot(x - l.x, y - l.y) <= l.radius + 16) {
            hoveredIdx = idx;
          }
        });
        return;
      }
      if (!dragging || !down) return;
      const dx = x - SLING_X;
      const dy = y - SLING_Y;
      const dist = Math.hypot(dx, dy);
      if (dist > MAX_PULL) {
        pullX = SLING_X + (dx / dist) * MAX_PULL;
        pullY = SLING_Y + (dy / dist) * MAX_PULL;
      } else {
        pullX = x;
        pullY = y;
      }
    },

    onPointerUp() {
      if (host.phase !== 'play' || !dragging) return;
      dragging = false;
      let dx = SLING_X - pullX;
      let dy = SLING_Y - pullY;
      const dist = Math.hypot(dx, dy);
      if (dist > 14) {
        if (dx < 10) {
          dx = Math.abs(dx) + 45;
          dy = -Math.abs(dy) - 25;
        }
        firePhysicsOrb(dx * 7.4, dy * 7.4);
      }
      pullX = SLING_X;
      pullY = SLING_Y;
    },

    update(dt) {
      time += dt;

      if (host.phase === 'play') {
        for (const b of bubbles) {
          b.y += b.vy * dt;
          b.x += Math.sin(time * 2 + b.phase) * 18 * dt;
          if (b.y < 110) b.y = LOGICAL_H - 55;
        }

        for (let i = projectiles.length - 1; i >= 0; i--) {
          const p = projectiles[i];
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 14) p.trail.shift();

          p.vy += GRAVITY * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          if (p.y > LOGICAL_H - 34 && p.bounces < 1) {
            p.y = LOGICAL_H - 34;
            p.vy = -Math.abs(p.vy) * 0.74;
            p.bounces += 1;
            Audio.playBounce();
          }

          for (let j = bubbles.length - 1; j >= 0; j--) {
            const b = bubbles[j];
            if (Math.hypot(p.x - b.x, p.y - b.y) < p.r + b.r) {
              const bx = b.x;
              const by = b.y;
              bubbles.splice(j, 1);
              host.addEnergy(1, bx, by);
              if (host.phase === 'play' && bubbles.length < 4) {
                bubbles.push({
                  x: 380 + Math.random() * 480,
                  y: LOGICAL_H - 60,
                  r: 25,
                  vy: -16 - Math.random() * 12,
                  phase: Math.random() * 6
                });
              }
              break;
            }
          }

          if (p.x > LOGICAL_W + 60 || p.x < -60 || p.y > LOGICAL_H + 60) {
            projectiles.splice(i, 1);
          }
        }
      } else if (host.phase === 'assess') {
        lanterns.forEach((l) => {
          l.y = l.baseY + Math.sin(time * 1.8 + l.phase) * 9;
        });

        if (homingShot) {
          homingShot.t += dt * 3.1;
          const t = Math.min(1, homingShot.t);
          const tx = homingShot.target.x;
          const ty = homingShot.target.y;
          // Graceful parabolic arc directly into chosen lantern
          const px = homingShot.startX + (tx - homingShot.startX) * t;
          const py = homingShot.startY + (ty - homingShot.startY) * t - Math.sin(t * Math.PI) * 125;
          homingShot.x = px;
          homingShot.y = py;
          homingShot.trail.push({ x: px, y: py });
          if (homingShot.trail.length > 14) homingShot.trail.shift();

          if (t >= 1) {
            const target = homingShot.target;
            homingShot = null;
            const res = host.submitAnswer(target.option, target.x, target.y);
            if (res === 'wrong') {
              target.eliminated = true;
            }
          }
        }
      }
    },

    draw(ctx) {
      const sky = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      sky.addColorStop(0, '#1d274d');
      sky.addColorStop(0.65, '#34477d');
      sky.addColorStop(1, '#585c8c');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      stars.forEach((s) => {
        const a = 0.45 + 0.5 * Math.sin(time * 2.5 + s.phase);
        ctx.fillStyle = `rgba(255, 245, 200, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Glowing golden full moon
      ctx.save();
      ctx.fillStyle = '#ffe599';
      ctx.shadowColor = '#ffd166';
      ctx.shadowBlur = 40;
      ctx.beginPath();
      ctx.arc(855, 118, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Courtyard hill
      ctx.fillStyle = '#252f52';
      ctx.beginPath();
      ctx.moveTo(0, LOGICAL_H);
      ctx.quadraticCurveTo(220, 445, 480, 485);
      ctx.quadraticCurveTo(740, 520, LOGICAL_W, 455);
      ctx.lineTo(LOGICAL_W, LOGICAL_H);
      ctx.closePath();
      ctx.fill();

      // Phase A: Glowing Bamboo Star Bubbles
      bubbles.forEach((b) => {
        ctx.save();
        ctx.fillStyle = 'rgba(82, 183, 136, 0.34)';
        ctx.strokeStyle = '#b7efc5';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawTextFit(ctx, '🎋', b.x, b.y + 1, 28, 22);
        ctx.restore();
      });

      // Panda Starlight Archer
      drawPandaHero(ctx, SLING_X - 58, SLING_Y + 42, {
        scale: 0.92,
        accessory: 'moon',
        mood: host.feverTimer > 0 || homingShot ? 'happy' : 'normal',
        wave: time * 4
      });

      // Slingshot wooden fork
      ctx.save();
      ctx.strokeStyle = '#9c6644';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(SLING_X, SLING_Y + 75);
      ctx.lineTo(SLING_X, SLING_Y + 20);
      ctx.lineTo(SLING_X - 18, SLING_Y - 12);
      ctx.moveTo(SLING_X, SLING_Y + 20);
      ctx.lineTo(SLING_X + 18, SLING_Y - 12);
      ctx.stroke();

      const orbX = dragging ? pullX : SLING_X;
      const orbY = dragging ? pullY : SLING_Y;

      ctx.strokeStyle = '#f4d35e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(SLING_X - 16, SLING_Y - 10);
      ctx.lineTo(orbX, orbY);
      ctx.lineTo(SLING_X + 16, SLING_Y - 10);
      ctx.stroke();

      if (host.phase === 'play') {
        let aimVx = Math.cos(keyAngle) * 760;
        let aimVy = Math.sin(keyAngle) * 760;
        if (dragging) {
          let dx = SLING_X - pullX;
          let dy = SLING_Y - pullY;
          if (dx < 10) {
            dx = Math.abs(dx) + 45;
            dy = -Math.abs(dy) - 25;
          }
          aimVx = dx * 7.4;
          aimVy = dy * 7.4;
        }
        ctx.fillStyle = 'rgba(255, 232, 150, 0.72)';
        for (let step = 1; step <= 11; step++) {
          const ts = step * 0.065;
          const px = SLING_X + aimVx * ts;
          const py = SLING_Y + aimVy * ts + 0.5 * GRAVITY * ts * ts;
          if (py > LOGICAL_H - 20) break;
          ctx.beginPath();
          ctx.arc(px, py, 4.5 - step * 0.25, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!homingShot) {
        ctx.fillStyle = '#ffe58f';
        ctx.shadowColor = '#ffd166';
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(orbX, orbY, 14, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Phase A Physics projectiles
      projectiles.forEach((p) => {
        p.trail.forEach((pt, idx) => {
          const a = idx / p.trail.length;
          ctx.fillStyle = `rgba(255, 224, 120, ${a * 0.65})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, p.r * a * 0.85, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = '#fff5cc';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Phase B Homing Starlight Arrow
      if (homingShot) {
        homingShot.trail.forEach((pt, idx) => {
          const a = idx / homingShot.trail.length;
          ctx.fillStyle = `rgba(255, 229, 140, ${a * 0.75})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 13 * a, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(homingShot.x, homingShot.y, 14, 0, Math.PI * 2);
        ctx.fill();
      }

      // Phase B Painted Sky Lanterns (3 answer targets)
      if (host.phase === 'assess') {
        const ready = host.isAssessReady();
        lanterns.forEach((l, idx) => {
          ctx.save();
          ctx.globalAlpha = l.eliminated ? 0.2 : (ready ? 1 : 0.72);
          ctx.translate(l.x, l.y);

          const isHover = hoveredIdx === idx && ready && !l.eliminated;
          if (isHover) {
            ctx.strokeStyle = '#ffe58f';
            ctx.lineWidth = 4;
            ctx.setLineDash([8, 6]);
            ctx.beginPath();
            ctx.arc(0, 0, l.radius + 18, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          ctx.fillStyle = 'rgba(255, 196, 86, 0.22)';
          ctx.beginPath();
          ctx.arc(0, 0, l.radius + 12, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#e63946';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(0, 48);
          ctx.lineTo(0, 66);
          ctx.stroke();

          const grad = ctx.createRadialGradient(0, -10, 6, 0, 0, l.radius);
          grad.addColorStop(0, '#fff7dc');
          grad.addColorStop(0.65, '#f4a261');
          grad.addColorStop(1, '#c94a38');
          drawRoundRect(ctx, -70, -48, 140, 96, 28);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.strokeStyle = isHover ? '#ffffff' : '#ffe599';
          ctx.lineWidth = isHover ? 4 : 3;
          ctx.stroke();

          // Key hint badge
          ctx.fillStyle = '#2d3b6b';
          ctx.beginPath();
          ctx.arc(-52, -32, 12, 0, Math.PI * 2);
          ctx.fill();
          drawTextFit(ctx, String(l.slot + 1), -52, -31, 18, 12, '900', '#ffffff');

          drawRoundRect(ctx, -60, 6, 120, 32, 12);
          ctx.fillStyle = 'rgba(255, 251, 242, 0.96)';
          ctx.fill();

          drawTextFit(ctx, l.option.icon, 0, -18, 44, 28);
          drawTextFit(ctx, L(l.option), 0, 22, 110, 17, '900', '#2d2520');
          ctx.restore();
        });
      }

      drawTwoPhaseHUD(ctx, host);
    }
  };
}
