// Game 6: 冬至 — 熊貓團圓抓寶爪 (Panda Reunion Golden Claw)
// Phase A ('play'): Classic Gold-Miner swinging claw! Time your drops to reel in 3 Golden Bamboo Pearls.
// Phase B ('assess'): Precision Lock Mode! Claw points smoothly to your chosen Tangyuan Orb (click or 1/2/3);
// zero frantic swing misfires — reels in the exact orb you chose!

import { LOGICAL_W, LOGICAL_H, drawRoundRect, drawTextFit, drawTwoPhaseHUD, drawPandaHero } from '../engine/canvasUtils.js';
import { L } from '../i18n.js';
import * as Audio from '../audio.js';

const PIVOT_X = LOGICAL_W / 2;
const PIVOT_Y = 178;
const BASE_LEN = 46;

export function createGoldenClawGame(host) {
  let time = 0;
  let angle = 0;
  let swingDir = 1;
  let state = 'swing'; // 'swing' | 'extend' | 'retract'
  let clawLen = BASE_LEN;
  let grabbed = null;
  let targetOrb = null;
  let pearls = [];
  let orbs = [];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function spawnPearls() {
    pearls = [
      { x: 185, y: 315, r: 24, alive: true },
      { x: 345, y: 395, r: 24, alive: true },
      { x: 480, y: 350, r: 24, alive: true },
      { x: 615, y: 395, r: 24, alive: true },
      { x: 775, y: 315, r: 24, alive: true }
    ];
  }

  function clawTip() {
    return {
      x: PIVOT_X + Math.sin(angle) * clawLen,
      y: PIVOT_Y + Math.cos(angle) * clawLen
    };
  }

  function launchSwingClaw() {
    if (host.phase !== 'play' || state !== 'swing' || host.finished) return;
    state = 'extend';
    grabbed = null;
    Audio.playLaunch();
  }

  function launchPrecisionOrbGrab(orb) {
    if (!host.isAssessReady() || state !== 'swing' || !orb || orb.eliminated) return;
    // Aim claw directly at the chosen orb's exact center!
    angle = Math.atan2(orb.x - PIVOT_X, orb.y - PIVOT_Y);
    targetOrb = orb;
    state = 'extend';
    grabbed = null;
    Audio.playLaunch();
  }

  spawnPearls();

  return {
    onEnterAssess(q) {
      pearls = [];
      state = 'swing';
      clawLen = BASE_LEN;
      grabbed = null;
      targetOrb = null;
      angle = 0;

      const shuffled = shuffle(q.options);
      const spots = [
        { x: 215, y: 382 },
        { x: 480, y: 410 },
        { x: 745, y: 382 }
      ];
      orbs = shuffled.map((opt, idx) => ({
        slot: idx,
        option: opt,
        baseX: spots[idx].x,
        baseY: spots[idx].y,
        x: spots[idx].x,
        y: spots[idx].y,
        r: 60,
        phase: idx * 1.9,
        eliminated: false
      }));
    },

    onEnterPlay() {
      orbs = [];
      state = 'swing';
      clawLen = BASE_LEN;
      grabbed = null;
      targetOrb = null;
      spawnPearls();
    },

    onKeyDown(key) {
      if (host.phase === 'play') {
        if (key === ' ' || key === 'ArrowDown' || key === 's' || key === 'S' || key === 'Enter') {
          launchSwingClaw();
        }
      } else if (host.phase === 'assess' && host.isAssessReady()) {
        if (key === '1') launchPrecisionOrbGrab(orbs[0]);
        if (key === '2') launchPrecisionOrbGrab(orbs[1]);
        if (key === '3') launchPrecisionOrbGrab(orbs[2]);
        if (key === ' ' || key === 'ArrowDown' || key === 'Enter') {
          // Pick orb closest to current aim angle
          let best = null;
          let bestDiff = Infinity;
          orbs.forEach((o) => {
            if (o.eliminated) return;
            const oa = Math.atan2(o.x - PIVOT_X, o.y - PIVOT_Y);
            const diff = Math.abs(oa - angle);
            if (diff < bestDiff) {
              bestDiff = diff;
              best = o;
            }
          });
          if (best) launchPrecisionOrbGrab(best);
        }
      }
    },

    onPointerMove(x, y) {
      if (host.phase === 'assess' && state === 'swing') {
        if (y > PIVOT_Y + 10) {
          angle = Math.max(-1.18, Math.min(1.18, Math.atan2(x - PIVOT_X, y - PIVOT_Y)));
        }
      }
    },

    onPointerDown(x, y) {
      if (host.phase === 'play') {
        launchSwingClaw();
        return;
      }
      if (host.phase === 'assess' && host.isAssessReady() && state === 'swing') {
        for (const o of orbs) {
          if (!o.eliminated && Math.hypot(x - o.x, y - o.y) <= o.r + 18) {
            launchPrecisionOrbGrab(o);
            return;
          }
        }
      }
    },

    update(dt) {
      time += dt;

      if (host.phase === 'play') {
        if (state === 'swing') {
          angle += swingDir * 1.42 * dt;
          if (angle > 1.12) {
            angle = 1.12;
            swingDir = -1;
          } else if (angle < -1.12) {
            angle = -1.12;
            swingDir = 1;
          }
        } else if (state === 'extend') {
          clawLen += 580 * dt;
          const tip = clawTip();
          for (const p of pearls) {
            if (!p.alive) continue;
            if (Math.hypot(tip.x - p.x, tip.y - p.y) < p.r + 18) {
              p.alive = false;
              grabbed = { type: 'pearl', ref: p };
              state = 'retract';
              Audio.playBounce();
              break;
            }
          }
          if (!grabbed && (tip.x < 24 || tip.x > LOGICAL_W - 24 || tip.y > LOGICAL_H - 22 || clawLen > 450)) {
            state = 'retract';
          }
        } else if (state === 'retract') {
          clawLen -= 620 * dt;
          const tip = clawTip();
          if (grabbed) {
            grabbed.ref.x = tip.x;
            grabbed.ref.y = tip.y + 10;
          }
          if (clawLen <= BASE_LEN) {
            clawLen = BASE_LEN;
            state = 'swing';
            if (grabbed) {
              grabbed = null;
              host.addEnergy(1, PIVOT_X, PIVOT_Y + 46);
            }
          }
        }
      } else if (host.phase === 'assess') {
        // Keyboard smooth aim in Precision Mode
        if (state === 'swing') {
          if (host.keys.has('ArrowLeft') || host.keys.has('a') || host.keys.has('A')) {
            angle = Math.max(-1.15, angle - 1.9 * dt);
          }
          if (host.keys.has('ArrowRight') || host.keys.has('d') || host.keys.has('D')) {
            angle = Math.min(1.15, angle + 1.9 * dt);
          }
        }

        orbs.forEach((o) => {
          if (o.eliminated || (grabbed && grabbed.ref === o)) return;
          o.y = o.baseY + Math.sin(time * 2.0 + o.phase) * 7;
        });

        if (state === 'extend' && targetOrb) {
          clawLen += 760 * dt;
          const tip = clawTip();
          const targetDist = Math.hypot(targetOrb.x - PIVOT_X, targetOrb.y - PIVOT_Y);
          if (clawLen >= targetDist - 12 || Math.hypot(tip.x - targetOrb.x, tip.y - targetOrb.y) < 34) {
            grabbed = { type: 'orb', ref: targetOrb };
            state = 'retract';
            Audio.playBounce();
          }
        } else if (state === 'retract') {
          clawLen -= 700 * dt;
          const tip = clawTip();
          if (grabbed) {
            grabbed.ref.x = tip.x;
            grabbed.ref.y = tip.y + 12;
          }
          if (clawLen <= BASE_LEN) {
            clawLen = BASE_LEN;
            state = 'swing';
            if (grabbed) {
              const orb = grabbed.ref;
              grabbed = null;
              targetOrb = null;
              const res = host.submitAnswer(orb.option, PIVOT_X, PIVOT_Y + 55);
              if (res === 'wrong') {
                orb.eliminated = true;
                orb.x = orb.baseX;
                orb.y = orb.baseY;
              }
            }
          }
        }
      }
    },

    draw(ctx) {
      const bg = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      bg.addColorStop(0, '#3e1e26');
      bg.addColorStop(0.45, '#5c2b29');
      bg.addColorStop(1, '#2f171b');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      const glow = ctx.createRadialGradient(PIVOT_X, 220, 20, PIVOT_X, 280, 440);
      glow.addColorStop(0, 'rgba(255, 210, 120, 0.22)');
      glow.addColorStop(1, 'rgba(255, 210, 120, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Wooden beam positioned cleanly below Phase B prompt card
      ctx.fillStyle = '#7f4f24';
      ctx.fillRect(0, PIVOT_Y - 16, LOGICAL_W, 16);
      ctx.fillStyle = '#d99b26';
      ctx.fillRect(0, PIVOT_Y - 2, LOGICAL_W, 4);

      if (state === 'swing') {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 232, 160, 0.36)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([8, 10]);
        ctx.beginPath();
        ctx.moveTo(PIVOT_X, PIVOT_Y);
        ctx.lineTo(PIVOT_X + Math.sin(angle) * 340, PIVOT_Y + Math.cos(angle) * 340);
        ctx.stroke();
        ctx.restore();
      }

      // Phase A: Sparkling Golden Bamboo Pearls
      pearls.forEach((p) => {
        if (!p.alive && !(grabbed && grabbed.ref === p)) return;
        ctx.save();
        ctx.fillStyle = '#52b788';
        ctx.shadowColor = '#ffd166';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ffe599';
        ctx.lineWidth = 3;
        ctx.stroke();
        drawTextFit(ctx, '🎋', p.x, p.y + 1, 28, 22);
        ctx.restore();
      });

      // Phase B: Glowing Tangyuan Treasure Orbs
      if (host.phase === 'assess') {
        const ready = host.isAssessReady();
        orbs.forEach((o) => {
          ctx.save();
          ctx.globalAlpha = o.eliminated ? 0.18 : (ready ? 1 : 0.72);
          ctx.translate(o.x, o.y);

          const grad = ctx.createRadialGradient(-12, -16, 8, 0, 0, o.r);
          grad.addColorStop(0, '#fffef9');
          grad.addColorStop(0.72, '#fde8c8');
          grad.addColorStop(1, '#e8a858');
          ctx.fillStyle = grad;
          ctx.shadowColor = 'rgba(255, 212, 128, 0.55)';
          ctx.shadowBlur = 18;
          ctx.beginPath();
          ctx.arc(0, 0, o.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = '#d99b26';
          ctx.lineWidth = 3.5;
          ctx.stroke();

          ctx.fillStyle = '#9c3d3d';
          ctx.beginPath();
          ctx.arc(-42, -38, 12, 0, Math.PI * 2);
          ctx.fill();
          drawTextFit(ctx, String(o.slot + 1), -42, -37, 18, 12, '900', '#ffffff');

          drawRoundRect(ctx, -68, 6, 136, 32, 12);
          ctx.fillStyle = 'rgba(255, 252, 244, 0.96)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(156, 61, 61, 0.45)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          drawTextFit(ctx, o.option.icon, 0, -18, 44, 28);
          drawTextFit(ctx, L(o.option), 0, 22, 124, 17, '900', '#2d2520');
          ctx.restore();
        });
      }

      // Golden Rope & Claw
      const tip = clawTip();
      ctx.save();
      ctx.strokeStyle = '#f4d35e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(PIVOT_X, PIVOT_Y);
      ctx.lineTo(tip.x, tip.y);
      ctx.stroke();

      // Cozy Chef Panda operating the golden claw winch
      drawPandaHero(ctx, PIVOT_X - 54, PIVOT_Y - 12, {
        scale: 0.72,
        accessory: 'chef',
        mood: host.feverTimer > 0 || grabbed ? 'happy' : 'normal',
        wave: time * 5
      });

      ctx.fillStyle = '#d99b26';
      ctx.beginPath();
      ctx.arc(PIVOT_X, PIVOT_Y, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff3b0';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.translate(tip.x, tip.y);
      ctx.rotate(-angle);
      ctx.strokeStyle = '#ffe599';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.lineTo(-18, 14);
      ctx.lineTo(-10, 26);
      ctx.moveTo(4, 0);
      ctx.lineTo(18, 14);
      ctx.lineTo(10, 26);
      ctx.stroke();
      ctx.restore();

      drawTwoPhaseHUD(ctx, host);
    }
  };
}
