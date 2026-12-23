// Game 3: 農曆新年 — 熊貓醒獅打磚塊 (Panda Lion Bounce Breaker)
// Phase A ('play'): Pure juicy Breakout! Bounce silk ball to smash festival bricks & catch 3 Bamboo Sparks!
// Phase B ('assess'): Lion Power Shot! Silk ball docks with Panda; after 1.2s reading lock,
// aim & blast a direct golden orb straight into your chosen Golden Ingot (zero stray ricochets!).

import { LOGICAL_W, LOGICAL_H, drawRoundRect, drawTextFit, drawTwoPhaseHUD, drawPandaHero } from '../engine/canvasUtils.js';
import { L } from '../i18n.js';
import * as Audio from '../audio.js';

export function createLionBrickBreakerGame(host) {
  let paddleX = LOGICAL_W / 2;
  const paddleW = 152;
  const paddleH = 22;
  const paddleY = LOGICAL_H - 54;

  let ball = null;
  let bricks = [];
  let drops = [];
  let answerBricks = [];
  let powerShot = null;

  const petals = Array.from({ length: 18 }, () => ({
    x: Math.random() * LOGICAL_W,
    y: Math.random() * LOGICAL_H,
    vx: -12 - Math.random() * 18,
    vy: 20 + Math.random() * 24,
    r: 4 + Math.random() * 3
  }));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function resetBall() {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.65;
    const speed = 400;
    ball = {
      x: paddleX,
      y: paddleY - 24,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: 12,
      trail: []
    };
  }

  function buildPlayBricks() {
    bricks = [];
    drops = [];
    const colors = ['#e63946', '#f4a261', '#e9c46a', '#e76f51'];
    // 3 rows of 8 festive bricks; highlight 6 of them with glowing Bamboo icons!
    const total = 24;
    const bambooIndices = new Set([2, 5, 9, 14, 18, 21]);
    let idx = 0;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 8; col++) {
        bricks.push({
          x: 84 + col * 100,
          y: 96 + row * 40,
          w: 88,
          h: 30,
          color: bambooIndices.has(idx) ? '#3b9682' : colors[(row + col) % colors.length],
          hasBamboo: bambooIndices.has(idx),
          alive: true
        });
        idx++;
      }
    }
  }

  function rectCircleCollide(rx, ry, rw, rh, cx, cy, cr) {
    const closestX = Math.max(rx, Math.min(cx, rx + rw));
    const closestY = Math.max(ry, Math.min(cy, ry + rh));
    const dx = cx - closestX;
    const dy = cy - closestY;
    return dx * dx + dy * dy <= cr * cr;
  }

  function firePowerShot(targetBrick) {
    if (!host.isAssessReady() || powerShot || !targetBrick || targetBrick.eliminated) return;
    paddleX = targetBrick.x + targetBrick.w / 2;
    Audio.playLaunch();
    powerShot = {
      x: paddleX,
      y: paddleY - 22,
      target: targetBrick,
      trail: []
    };
  }

  buildPlayBricks();
  resetBall();

  return {
    onEnterAssess(q) {
      drops = [];
      powerShot = null;
      const shuffled = shuffle(q.options);
      answerBricks = shuffled.map((opt, idx) => ({
        slot: idx,
        option: opt,
        x: 90 + idx * 280,
        y: 215,
        w: 220,
        h: 86,
        pulse: idx * 1.4,
        eliminated: false
      }));
    },

    onEnterPlay() {
      answerBricks = [];
      powerShot = null;
      if (bricks.filter((b) => b.alive && b.hasBamboo).length < 3) {
        buildPlayBricks();
      }
      resetBall();
    },

    onKeyDown(key) {
      if (host.phase === 'assess' && host.isAssessReady()) {
        if (key === '1') firePowerShot(answerBricks[0]);
        if (key === '2') firePowerShot(answerBricks[1]);
        if (key === '3') firePowerShot(answerBricks[2]);
        if (key === ' ' || key === 'Enter') {
          // Pick closest alive answer brick to paddleX
          let best = null;
          let bestDist = Infinity;
          answerBricks.forEach((ab) => {
            if (ab.eliminated) return;
            const d = Math.abs(paddleX - (ab.x + ab.w / 2));
            if (d < bestDist) {
              bestDist = d;
              best = ab;
            }
          });
          if (best) firePowerShot(best);
        }
      }
    },

    onPointerDown(x, y) {
      if (host.phase === 'assess') {
        if (!host.isAssessReady() || powerShot) return;
        for (const ab of answerBricks) {
          if (!ab.eliminated && x >= ab.x && x <= ab.x + ab.w && y >= ab.y && y <= ab.y + ab.h) {
            firePowerShot(ab);
            return;
          }
        }
        return;
      }
      paddleX = Math.max(paddleW / 2 + 12, Math.min(LOGICAL_W - paddleW / 2 - 12, x));
    },

    onPointerMove(x) {
      if (powerShot) return;
      paddleX = Math.max(paddleW / 2 + 12, Math.min(LOGICAL_W - paddleW / 2 - 12, x));
    },

    update(dt) {
      const moveSpeed = 620;
      if (!powerShot) {
        if (host.keys.has('ArrowLeft') || host.keys.has('a') || host.keys.has('A')) paddleX -= moveSpeed * dt;
        if (host.keys.has('ArrowRight') || host.keys.has('d') || host.keys.has('D')) paddleX += moveSpeed * dt;
        paddleX = Math.max(paddleW / 2 + 12, Math.min(LOGICAL_W - paddleW / 2 - 12, paddleX));
      }

      petals.forEach((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y > LOGICAL_H + 10) {
          p.y = -10;
          p.x = Math.random() * LOGICAL_W;
        }
        if (p.x < -10) p.x = LOGICAL_W + 10;
      });

      if (host.phase === 'play' && ball) {
        ball.trail.push({ x: ball.x, y: ball.y });
        if (ball.trail.length > 10) ball.trail.shift();

        ball.x += ball.vx * dt;
        ball.y += ball.vy * dt;

        if (ball.x - ball.r < 12) {
          ball.x = 12 + ball.r;
          ball.vx = Math.abs(ball.vx);
          Audio.playBounce();
        }
        if (ball.x + ball.r > LOGICAL_W - 12) {
          ball.x = LOGICAL_W - 12 - ball.r;
          ball.vx = -Math.abs(ball.vx);
          Audio.playBounce();
        }
        if (ball.y - ball.r < 68) {
          ball.y = 68 + ball.r;
          ball.vy = Math.abs(ball.vy);
          Audio.playBounce();
        }
        // Friendly cushion at bottom
        if (ball.y + ball.r > LOGICAL_H - 10) {
          ball.y = LOGICAL_H - 10 - ball.r;
          ball.vy = -Math.abs(ball.vy);
          Audio.playBounce();
        }

        if (
          ball.vy > 0 &&
          rectCircleCollide(paddleX - paddleW / 2, paddleY, paddleW, paddleH, ball.x, ball.y, ball.r)
        ) {
          const hitRatio = (ball.x - paddleX) / (paddleW / 2);
          const bounceAngle = -Math.PI / 2 + hitRatio * 1.02;
          const speed = Math.min(460, Math.hypot(ball.vx, ball.vy) * 1.01);
          ball.vx = Math.cos(bounceAngle) * speed;
          ball.vy = Math.sin(bounceAngle) * speed;
          ball.y = paddleY - ball.r - 1;
          Audio.playBounce();
          host.juice.burst(ball.x, paddleY, '#ffe599', 8, 130);
        }

        for (const br of bricks) {
          if (!br.alive) continue;
          if (rectCircleCollide(br.x, br.y, br.w, br.h, ball.x, ball.y, ball.r)) {
            br.alive = false;
            ball.vy = -ball.vy;
            Audio.playBounce();
            host.juice.burst(br.x + br.w / 2, br.y + br.h / 2, br.color, 10, 170);
            if (br.hasBamboo) {
              // Immediately reward Bamboo Energy on breaking a Bamboo Brick!
              host.addEnergy(1, br.x + br.w / 2, br.y + br.h / 2);
            } else if (Math.random() < 0.35) {
              // Bonus falling Bamboo drop for extra fun!
              drops.push({ x: br.x + br.w / 2, y: br.y + br.h / 2, vy: 195 });
            }
            break;
          }
        }

        // Catch falling Bamboo drops
        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];
          d.y += d.vy * dt;
          if (
            d.y >= paddleY - 22 &&
            d.y <= paddleY + paddleH + 10 &&
            Math.abs(d.x - paddleX) < paddleW / 2 + 18
          ) {
            drops.splice(i, 1);
            host.addEnergy(1, d.x, paddleY - 12);
            continue;
          }
          if (d.y > LOGICAL_H + 30) drops.splice(i, 1);
        }
      } else if (host.phase === 'assess') {
        answerBricks.forEach((ab) => {
          ab.pulse += dt * 3;
        });
        if (powerShot) {
          powerShot.trail.push({ x: powerShot.x, y: powerShot.y });
          if (powerShot.trail.length > 10) powerShot.trail.shift();
          powerShot.y -= 1100 * dt;
          if (powerShot.y <= powerShot.target.y + powerShot.target.h) {
            const target = powerShot.target;
            powerShot = null;
            const res = host.submitAnswer(target.option, target.x + target.w / 2, target.y + target.h / 2);
            if (res === 'wrong') {
              target.eliminated = true;
            }
          }
        }
      }
    },

    draw(ctx) {
      const bg = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      bg.addColorStop(0, '#591616');
      bg.addColorStop(0.55, '#82231e');
      bg.addColorStop(1, '#3b1010');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      ctx.strokeStyle = 'rgba(255, 212, 112, 0.25)';
      ctx.lineWidth = 3;
      drawRoundRect(ctx, 12, 66, LOGICAL_W - 24, LOGICAL_H - 76, 18);
      ctx.stroke();

      petals.forEach((p) => {
        ctx.fillStyle = 'rgba(255, 190, 205, 0.45)';
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.r, p.r * 0.6, 0.4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Phase A Bricks & Drops
      if (host.phase === 'play') {
        bricks.forEach((br) => {
          if (!br.alive) return;
          drawRoundRect(ctx, br.x, br.y, br.w, br.h, 8);
          ctx.fillStyle = br.color;
          ctx.fill();
          ctx.strokeStyle = br.hasBamboo ? '#d8f3dc' : 'rgba(255, 245, 200, 0.55)';
          ctx.lineWidth = br.hasBamboo ? 2.5 : 1.5;
          ctx.stroke();
          if (br.hasBamboo) {
            drawTextFit(ctx, '🎋', br.x + br.w / 2, br.y + br.h / 2 + 1, 22, 18);
          }
        });

        drops.forEach((d) => {
          ctx.fillStyle = '#52b788';
          ctx.beginPath();
          ctx.arc(d.x, d.y, 16, 0, Math.PI * 2);
          ctx.fill();
          drawTextFit(ctx, '🎋', d.x, d.y + 1, 22, 16);
        });
      }

      // Phase B: 3 Glowing Golden Ingot Bricks
      if (host.phase === 'assess') {
        const ready = host.isAssessReady();
        answerBricks.forEach((ab) => {
          ctx.save();
          ctx.globalAlpha = ab.eliminated ? 0.2 : (ready ? 1 : 0.72);
          const isAimed = ready && !ab.eliminated && Math.abs(paddleX - (ab.x + ab.w / 2)) < ab.w / 2 + 12;

          if (isAimed && !powerShot) {
            ctx.strokeStyle = 'rgba(255, 232, 150, 0.6)';
            ctx.lineWidth = 4;
            ctx.setLineDash([8, 8]);
            ctx.beginPath();
            ctx.moveTo(ab.x + ab.w / 2, paddleY - 32);
            ctx.lineTo(ab.x + ab.w / 2, ab.y + ab.h + 6);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          drawRoundRect(ctx, ab.x, ab.y, ab.w, ab.h, 18);
          const grad = ctx.createLinearGradient(ab.x, ab.y, ab.x, ab.y + ab.h);
          grad.addColorStop(0, '#fff7dc');
          grad.addColorStop(1, '#f4b942');
          ctx.fillStyle = grad;
          ctx.shadowColor = '#ffd166';
          ctx.shadowBlur = isAimed ? 22 : 10;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = isAimed ? '#ffffff' : '#c94a38';
          ctx.lineWidth = isAimed ? 4 : 3;
          ctx.stroke();

          ctx.fillStyle = '#c94a38';
          ctx.beginPath();
          ctx.arc(ab.x + 22, ab.y + 22, 12, 0, Math.PI * 2);
          ctx.fill();
          drawTextFit(ctx, String(ab.slot + 1), ab.x + 22, ab.y + 23, 18, 12, '900', '#ffffff');

          drawTextFit(ctx, ab.option.icon, ab.x + ab.w / 2, ab.y + 28, 44, 28);
          drawTextFit(ctx, L(ab.option), ab.x + ab.w / 2, ab.y + 62, ab.w - 20, 18, '900', '#3d1c0c');
          ctx.restore();
        });
      }

      // Panda Lion-Dancer Paddle
      ctx.save();
      drawRoundRect(ctx, paddleX - paddleW / 2, paddleY, paddleW, paddleH, 12);
      const pGrad = ctx.createLinearGradient(paddleX - paddleW / 2, paddleY, paddleX + paddleW / 2, paddleY);
      pGrad.addColorStop(0, '#ffd166');
      pGrad.addColorStop(0.5, '#e63946');
      pGrad.addColorStop(1, '#ffd166');
      ctx.fillStyle = pGrad;
      ctx.fill();
      ctx.strokeStyle = '#fff5cc';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      drawPandaHero(ctx, paddleX, paddleY - 12, {
        scale: 0.66,
        accessory: 'lion',
        mood: host.feverTimer > 0 || powerShot ? 'happy' : 'normal',
        wave: performance.now() * 0.006
      });
      ctx.restore();

      // Phase A Ball OR Phase B Docked/Firing Power Orb
      if (host.phase === 'play' && ball) {
        ball.trail.forEach((pt, idx) => {
          const a = idx / ball.trail.length;
          ctx.fillStyle = `rgba(255, 224, 102, ${a * 0.55})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, ball.r * a * 0.8, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = '#fff3b0';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#d9483b';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      } else if (host.phase === 'assess') {
        const orbX = powerShot ? powerShot.x : paddleX;
        const orbY = powerShot ? powerShot.y : paddleY - 46;
        if (powerShot) {
          powerShot.trail.forEach((pt, idx) => {
            const a = idx / powerShot.trail.length;
            ctx.fillStyle = `rgba(255, 232, 130, ${a * 0.7})`;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 14 * a, 0, Math.PI * 2);
            ctx.fill();
          });
        }
        ctx.fillStyle = '#fff5cc';
        ctx.shadowColor = '#ffd166';
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(orbX, orbY, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      drawTwoPhaseHUD(ctx, host);
    }
  };
}
