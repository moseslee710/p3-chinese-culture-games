// Game 1: 端午節 — 熊貓浪花衝刺號 (Panda River Wave Dash)
// Phase A ('play'): Pure 3-lane river surf fun! Dodge logs & gather 3 Bamboo Energy Sparks.
// Phase B ('assess'): River calms down, 3 wide glowing Dragon Water Gates hold steady;
// after 1.2s reading lock, select & jet-dash straight through your chosen gate (zero accidental crashes!).

import { LOGICAL_W, LOGICAL_H, drawRoundRect, drawTextFit, drawTwoPhaseHUD, drawPandaHero } from '../engine/canvasUtils.js';
import { L } from '../i18n.js';
import * as Audio from '../audio.js';

const LANES = [215, 325, 435];

export function createRiverDashGame(host) {
  let currentLane = 1;
  let boatX = 195;
  let boatY = LANES[1];
  let boatTilt = 0;
  let scrollX = 0;
  let spawnItemTimer = 0.6;
  let items = [];
  let wakes = [];
  let pointerStartY = null;

  // Phase B steady gates + jet dash animation
  let gates = [];
  let dashingGate = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function switchLane(delta) {
    if (dashingGate) return;
    const next = Math.max(0, Math.min(2, currentLane + delta));
    if (next !== currentLane) {
      currentLane = next;
      Audio.playJump();
    }
  }

  function triggerGateDash(gate) {
    if (!host.isAssessReady() || dashingGate || !gate || gate.eliminated) return;
    currentLane = gate.lane;
    dashingGate = gate;
    Audio.playLaunch();
  }

  return {
    onEnterAssess(q) {
      items = [];
      dashingGate = null;
      boatX = 195;
      const shuffled = shuffle(q.options);
      gates = shuffled.map((opt, idx) => ({
        lane: idx,
        x: 680,
        y: LANES[idx],
        option: opt,
        eliminated: false
      }));
    },

    onEnterPlay() {
      gates = [];
      dashingGate = null;
      boatX = 195;
      spawnItemTimer = 0.55;
    },

    onKeyDown(key) {
      if (key === 'ArrowUp' || key === 'w' || key === 'W') switchLane(-1);
      if (key === 'ArrowDown' || key === 's' || key === 'S') switchLane(1);
      if (host.phase === 'assess' && host.isAssessReady()) {
        if (key === ' ' || key === 'Enter' || key === 'ArrowRight') {
          triggerGateDash(gates[currentLane]);
        }
        if (key === '1') triggerGateDash(gates[0]);
        if (key === '2') triggerGateDash(gates[1]);
        if (key === '3') triggerGateDash(gates[2]);
      }
    },

    onPointerDown(x, y) {
      pointerStartY = y;
      if (host.phase === 'assess') {
        if (!host.isAssessReady() || dashingGate) return;
        // Clicking directly on a gate or its lane immediately dashes Panda through that exact gate!
        for (const g of gates) {
          if (!g.eliminated && Math.abs(y - g.y) < 48 && x > 320) {
            triggerGateDash(g);
            return;
          }
        }
        // Or tapping left side switches lane cleanly
        let closest = 0;
        let bestDist = Infinity;
        LANES.forEach((ly, i) => {
          const d = Math.abs(y - ly);
          if (d < bestDist) {
            bestDist = d;
            closest = i;
          }
        });
        currentLane = closest;
        Audio.playJump();
        return;
      }

      // Phase A: tap any lane to switch smoothly
      let closest = 0;
      let bestDist = Infinity;
      LANES.forEach((ly, i) => {
        const d = Math.abs(y - ly);
        if (d < bestDist) {
          bestDist = d;
          closest = i;
        }
      });
      if (closest !== currentLane) {
        currentLane = closest;
        Audio.playJump();
      }
    },

    onPointerMove(x, y, down) {
      if (!down || pointerStartY === null || host.phase !== 'play') return;
      const dy = y - pointerStartY;
      if (Math.abs(dy) > 36) {
        switchLane(dy > 0 ? 1 : -1);
        pointerStartY = y;
      }
    },

    update(dt) {
      const riverSpeed = host.phase === 'assess' ? 55 : (305 + (host.feverTimer > 0 ? 120 : 0));
      scrollX += riverSpeed * dt;

      // Boat smooth lane follow
      const targetY = LANES[currentLane];
      const dy = targetY - boatY;
      boatY += dy * Math.min(1, dt * 14);
      boatTilt = Math.max(-0.24, Math.min(0.24, dy * 0.0045));

      // Foam wake
      if (Math.random() < (host.phase === 'play' ? 0.78 : 0.35)) {
        wakes.push({
          x: boatX - 42,
          y: boatY + (Math.random() - 0.5) * 18,
          r: 4 + Math.random() * 5.5,
          life: 0.42
        });
      }
      for (let i = wakes.length - 1; i >= 0; i--) {
        wakes[i].x -= riverSpeed * 0.75 * dt;
        wakes[i].life -= dt;
        if (wakes[i].life <= 0) wakes.splice(i, 1);
      }

      if (host.phase === 'play') {
        boatX += (195 - boatX) * Math.min(1, dt * 8);

        spawnItemTimer -= dt;
        if (spawnItemTimer <= 0) {
          spawnItemTimer = 0.72;
          const lane = Math.floor(Math.random() * 3);
          const isLog = Math.random() < 0.34 && host.feverTimer <= 0;
          items.push({
            type: isLog ? 'log' : 'bamboo',
            lane,
            x: LOGICAL_W + 45,
            y: LANES[lane],
            r: isLog ? 24 : 22
          });
        }

        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          it.x -= riverSpeed * dt;
          if (it.x < -60) {
            items.splice(i, 1);
            continue;
          }
          if (Math.hypot(it.x - boatX, it.y - boatY) < it.r + 30) {
            if (it.type === 'bamboo') {
              host.addEnergy(1, it.x, it.y);
            } else {
              Audio.playBounce();
              host.juice.burst(it.x, it.y, '#a8e6cf', 10, 160);
              host.juice.shake(5, 0.14);
            }
            items.splice(i, 1);
          }
        }
      } else if (host.phase === 'assess') {
        if (dashingGate) {
          // Panda Rainbow Jet Dash straight through chosen gate!
          boatX += 1180 * dt;
          if (boatX >= dashingGate.x + 15) {
            const g = dashingGate;
            dashingGate = null;
            const res = host.submitAnswer(g.option, g.x + 40, g.y);
            if (res === 'wrong') {
              g.eliminated = true;
              boatX = 195;
            }
          }
        } else {
          boatX += (195 - boatX) * Math.min(1, dt * 9);
        }
      }
    },

    draw(ctx) {
      // Sunlit watercolor sky & emerald hills
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 155);
      skyGrad.addColorStop(0, '#fdf2d6');
      skyGrad.addColorStop(1, '#bfe6dc');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, LOGICAL_W, 158);

      ctx.fillStyle = '#5fa897';
      ctx.beginPath();
      ctx.moveTo(0, 158);
      for (let x = 0; x <= LOGICAL_W + 60; x += 60) {
        const y = 128 + Math.sin((x + scrollX * 0.14) * 0.012) * 16;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(LOGICAL_W, 158);
      ctx.closePath();
      ctx.fill();

      // Sparkling turquoise river
      const riverGrad = ctx.createLinearGradient(0, 152, 0, LOGICAL_H);
      riverGrad.addColorStop(0, '#2a9d8f');
      riverGrad.addColorStop(0.55, '#1f7a8c');
      riverGrad.addColorStop(1, '#185b6d');
      ctx.fillStyle = riverGrad;
      ctx.fillRect(0, 152, LOGICAL_W, LOGICAL_H - 152);

      // Lane wave dividers
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 2;
      ctx.setLineDash([18, 16]);
      [270, 380].forEach((divY) => {
        ctx.beginPath();
        ctx.moveTo(-(scrollX % 34), divY);
        ctx.lineTo(LOGICAL_W + 34, divY);
        ctx.stroke();
      });
      ctx.restore();

      // Shimmering wave crests
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 12; i++) {
        const wx = ((i * 115 - (scrollX * 0.6) % 1380) + 1380) % (LOGICAL_W + 120) - 60;
        const wy = 185 + (i % 4) * 86;
        ctx.beginPath();
        ctx.arc(wx, wy, 14, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }

      // Wakes
      wakes.forEach((w) => {
        ctx.fillStyle = `rgba(255, 255, 255, ${w.life * 1.25})`;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Phase A: Bamboo Energy & Logs
      items.forEach((it) => {
        ctx.save();
        ctx.translate(it.x, it.y);
        if (it.type === 'bamboo') {
          ctx.fillStyle = '#52b788';
          ctx.shadowColor = '#b7efc5';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(0, 0, 19, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = '#d8f3dc';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          drawTextFit(ctx, '🎋', 0, 1, 26, 20);
        } else {
          drawRoundRect(ctx, -26, -13, 52, 26, 11);
          ctx.fillStyle = '#7f4f24';
          ctx.fill();
          ctx.strokeStyle = '#b08968';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          drawTextFit(ctx, '🪵', 0, 1, 26, 18);
        }
        ctx.restore();
      });

      // Phase B: Calm Steady Glowing Dragon Water Gates
      if (host.phase === 'assess') {
        const ready = host.isAssessReady();
        gates.forEach((g) => {
          ctx.save();
          ctx.globalAlpha = g.eliminated ? 0.22 : (ready ? 1 : 0.72);
          ctx.translate(g.x, g.y);

          const isSelected = currentLane === g.lane && !g.eliminated && ready;
          if (isSelected) {
            // Subtle water jet preview line
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 232, 150, 0.55)';
            ctx.lineWidth = 4;
            ctx.setLineDash([10, 10]);
            ctx.beginPath();
            ctx.moveTo(-420, 0);
            ctx.lineTo(-22, 0);
            ctx.stroke();
            ctx.restore();
          }

          drawRoundRect(ctx, -24, -38, 224, 76, 18);
          ctx.fillStyle = isSelected ? '#fff9e6' : '#fffdf8';
          ctx.shadowColor = isSelected ? '#ffd166' : 'rgba(255, 214, 102, 0.45)';
          ctx.shadowBlur = isSelected ? 20 : 10;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = isSelected ? '#c94a38' : '#e8a838';
          ctx.lineWidth = isSelected ? 4 : 2.5;
          ctx.stroke();

          // Key hint circle (1/2/3)
          ctx.fillStyle = '#2f7d6d';
          ctx.beginPath();
          ctx.arc(2, 0, 14, 0, Math.PI * 2);
          ctx.fill();
          drawTextFit(ctx, String(g.lane + 1), 2, 1, 20, 13, '900', '#ffffff');

          drawTextFit(ctx, g.option.icon, 42, 1, 36, 28);
          drawTextFit(ctx, L(g.option), 126, 1, 132, 18, '900', '#2d2520');
          ctx.restore();
        });
      }

      // Panda Dragon Boat
      ctx.save();
      ctx.translate(boatX, boatY);
      ctx.rotate(boatTilt);
      if (host.feverTimer > 0 || dashingGate) {
        ctx.strokeStyle = 'rgba(255, 224, 102, 0.88)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 58, 30, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = '#d9483b';
      ctx.beginPath();
      ctx.moveTo(-46, -10);
      ctx.quadraticCurveTo(0, -24, 48, 0);
      ctx.quadraticCurveTo(0, 24, -46, 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 3;
      ctx.stroke();
      drawTextFit(ctx, '🐉', 36, -2, 34, 24);
      drawPandaHero(ctx, -6, -14, {
        scale: 0.72,
        accessory: 'headband',
        mood: host.feverTimer > 0 || dashingGate ? 'happy' : 'normal',
        wave: scrollX * 0.04
      });
      ctx.restore();

      drawTwoPhaseHUD(ctx, host);
    }
  };
}
