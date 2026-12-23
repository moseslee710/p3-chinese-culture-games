// Shared 2D Canvas Drawing, Panda Mascot, Juice, Particles & Two-Phase HUD Utilities
// Logical coordinate space: 960 x 540 (16:9 crisp DPR scaled)

import { t, L } from '../i18n.js';

export const LOGICAL_W = 960;
export const LOGICAL_H = 540;

export function setupHiDPICanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = LOGICAL_W * dpr;
  canvas.height = LOGICAL_H * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function clientToLogical(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * LOGICAL_W,
    y: ((clientY - rect.top) / rect.height) * LOGICAL_H
  };
}

export function drawRoundRect(ctx, x, y, w, h, r = 12) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function drawTextFit(ctx, text, x, y, maxWidth, fontSize, weight = '800', color = '#ffffff', align = 'center') {
  ctx.save();
  let size = fontSize;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Noto Sans TC", "Nunito", sans-serif`;
  while (size > 11 && ctx.measureText(text).width > maxWidth) {
    size -= 1;
    ctx.font = `${weight} ${size}px "Noto Sans TC", "Nunito", sans-serif`;
  }
  ctx.fillText(text, x, y);
  ctx.restore();
}

/**
 * Reusable adorable Picture-Book Panda Mascot Renderer for all 6 Canvas 2D games!
 * accessory: 'none' | 'headband' | 'moon' | 'lion' | 'spring' | 'autumn' | 'chef'
 * mood: 'normal' | 'happy' | 'excited'
 */
export function drawPandaHero(ctx, x, y, { scale = 1, accessory = 'none', mood = 'normal', wave = 0 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Cute round chubby body
  ctx.fillStyle = '#fffdf8';
  ctx.strokeStyle = '#2b2826';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, 22, 18, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Black shoulder band & waving paws
  ctx.fillStyle = '#2b2826';
  ctx.beginPath();
  ctx.ellipse(-16, 17 + Math.sin(wave) * 3, 7, 10, 0.45, 0, Math.PI * 2);
  ctx.ellipse(16, 17 - Math.sin(wave) * 3, 7, 10, -0.45, 0, Math.PI * 2);
  ctx.fill();

  // Scarf accessories on neck
  if (accessory === 'spring' || accessory === 'autumn' || accessory === 'chef') {
    const scarfCol = accessory === 'spring' ? '#52b788' : accessory === 'autumn' ? '#e07a38' : '#c94a38';
    ctx.fillStyle = scarfCol;
    drawRoundRect(ctx, -15, 9, 30, 8, 4);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(10, 14);
    ctx.quadraticCurveTo(22, 16 + Math.sin(wave * 1.6) * 4, 24, 24);
    ctx.lineTo(15, 23);
    ctx.closePath();
    ctx.fill();
  }

  // Fluffy black ears
  ctx.fillStyle = '#2b2826';
  ctx.beginPath();
  ctx.arc(-17, -17, 9.5, 0, Math.PI * 2);
  ctx.arc(17, -17, 9.5, 0, Math.PI * 2);
  ctx.fill();

  // Round snow-white panda head
  ctx.fillStyle = '#fffdf8';
  ctx.strokeStyle = '#2b2826';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, -2, 24, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Iconic dark oval eye patches
  ctx.fillStyle = '#2b2826';
  ctx.save();
  ctx.translate(-9, -4);
  ctx.rotate(-0.22);
  ctx.beginPath();
  ctx.ellipse(0, 0, 6.2, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(9, -4);
  ctx.rotate(0.22);
  ctx.beginPath();
  ctx.ellipse(0, 0, 6.2, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Expressive sparkling eyes
  if (mood === 'happy' || mood === 'excited') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-9, -4, 3.2, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(9, -4, 3.2, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-8.2, -5.8, 2.3, 0, Math.PI * 2);
    ctx.arc(8.2, -5.8, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-10.2, -2.5, 1.0, 0, Math.PI * 2);
    ctx.arc(10.2, -2.5, 1.0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rosy watercolor cheeks
  ctx.fillStyle = 'rgba(242, 128, 138, 0.55)';
  ctx.beginPath();
  ctx.ellipse(-15.5, 3.5, 4.5, 2.8, 0, 0, Math.PI * 2);
  ctx.ellipse(15.5, 3.5, 4.5, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tiny nose & happy smile
  ctx.fillStyle = '#2b2826';
  ctx.beginPath();
  ctx.ellipse(0, 2, 3.5, 2.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2b2826';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-2.5, 4.5, 2.6, 0.1, Math.PI * 0.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(2.5, 4.5, 2.6, Math.PI * 0.15, Math.PI * 0.9);
  ctx.stroke();

  // Head Accessories
  if (accessory === 'headband') {
    ctx.fillStyle = '#d9483b';
    drawRoundRect(ctx, -21, -18, 42, 6, 3);
    ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(0, -15, 3.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'moon') {
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(12, -21, 5.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'lion') {
    ctx.fillStyle = '#d9483b';
    ctx.beginPath();
    ctx.arc(0, -17, 15, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(0, -32, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'chef') {
    ctx.fillStyle = '#fffef9';
    ctx.strokeStyle = '#d99b26';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-8, -26, 7, 0, Math.PI * 2);
    ctx.arc(0, -29, 8.5, 0, Math.PI * 2);
    ctx.arc(8, -26, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawRoundRect(ctx, -13, -23, 26, 7, 3);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

export class JuiceSystem {
  constructor() {
    this.particles = [];
    this.popups = [];
    this.shakeTime = 0;
    this.shakeMag = 0;
    this.flashAlpha = 0;
    this.flashColor = '#ffffff';
  }

  shake(mag = 8, duration = 0.22) {
    this.shakeMag = Math.max(this.shakeMag, mag);
    this.shakeTime = Math.max(this.shakeTime, duration);
  }

  flash(color = '#ffe58f', alpha = 0.22) {
    this.flashColor = color;
    this.flashAlpha = alpha;
  }

  burst(x, y, color = '#ffd166', count = 14, speed = 210) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = speed * (0.4 + Math.random() * 0.8);
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        r: 3 + Math.random() * 4.5,
        color,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
        gravity: 340
      });
    }
  }

  celebrationBurst(x, y) {
    const colors = ['#ffd166', '#52b788', '#ef476f', '#4cc9f0', '#fff3b0'];
    colors.forEach((c) => this.burst(x, y, c, 7, 280));
  }

  popup(x, y, text, color = '#ffe58f', size = 22) {
    this.popups.push({
      x,
      y,
      text,
      color,
      size,
      life: 0.95,
      maxLife: 0.95
    });
  }

  update(dt) {
    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
      if (this.shakeTime === 0) this.shakeMag = 0;
    }
    if (this.flashAlpha > 0) {
      this.flashAlpha = Math.max(0, this.flashAlpha - dt * 1.1);
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pop = this.popups[i];
      pop.life -= dt;
      if (pop.life <= 0) {
        this.popups.splice(i, 1);
        continue;
      }
      pop.y -= 42 * dt;
    }
  }

  applyShake(ctx) {
    if (this.shakeTime > 0 && this.shakeMag > 0) {
      const dx = (Math.random() - 0.5) * 2 * this.shakeMag;
      const dy = (Math.random() - 0.5) * 2 * this.shakeMag;
      ctx.translate(dx, dy);
    }
  }

  draw(ctx) {
    for (const p of this.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.4 + alpha * 0.6), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const pop of this.popups) {
      const alpha = Math.min(1, pop.life / (pop.maxLife * 0.5));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `900 ${pop.size}px "Noto Sans TC", "Nunito", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(28, 22, 18, 0.72)';
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    }

    if (this.flashAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = this.flashAlpha;
      ctx.fillStyle = this.flashColor;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      ctx.restore();
    }
  }
}

/**
 * Clean Two-Phase Panda HUD — ZERO vanity Score or Combo!
 * Phase A ('play'): Bamboo Energy Charge Bar (0/3) + 5 Collectible Treasure Stamps.
 * Phase B ('assess'): Spacious, ultra-clear Bilingual Prompt Card + 1.2s Reading Guard Bar + 5 Stamps.
 */
export function drawTwoPhaseHUD(ctx, host) {
  ctx.save();

  // Top-left: Phase A Bamboo Energy Meter OR Phase B Culture Unlock Pill
  if (host.phase === 'play') {
    const pillW = 248;
    drawRoundRect(ctx, 16, 12, pillW, 44, 22);
    ctx.fillStyle = 'rgba(24, 34, 28, 0.78)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(130, 226, 178, 0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 3 Bamboo Energy slots
    for (let i = 0; i < host.energyTarget; i++) {
      const filled = i < host.energy;
      const cx = 42 + i * 32;
      ctx.beginPath();
      ctx.arc(cx, 34, 12, 0, Math.PI * 2);
      ctx.fillStyle = filled ? '#52b788' : 'rgba(255, 255, 255, 0.14)';
      ctx.fill();
      ctx.strokeStyle = filled ? '#d8f3dc' : 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      if (filled) {
        drawTextFit(ctx, '🎋', cx, 35, 18, 14);
      }
    }
    drawTextFit(ctx, t('hudEnergyPlay'), 132, 34, 122, 13, '800', '#d8f3dc', 'left');

    if (host.feverTimer > 0) {
      drawRoundRect(ctx, 16, 62, 164, 26, 13);
      ctx.fillStyle = 'rgba(230, 96, 56, 0.92)';
      ctx.fill();
      drawTextFit(ctx, `🐼 ${t('hudFever')}`, 98, 75, 152, 12, '900', '#fff7cc');
    }
  } else {
    drawRoundRect(ctx, 16, 12, 176, 42, 21);
    ctx.fillStyle = 'rgba(201, 74, 56, 0.92)';
    ctx.fill();
    ctx.strokeStyle = '#ffe599';
    ctx.lineWidth = 2;
    ctx.stroke();
    drawTextFit(ctx, `✨ ${t('hudAssessBadge')}`, 104, 33, 158, 14, '900', '#ffffff');
  }

  // Top-right: 5 Festival Treasure Stamps Collection Bar
  const questions = host.gameDef?.questions || [];
  const barW = Math.max(180, questions.length * 36 + 24);
  const barX = LOGICAL_W - barW - 16;
  drawRoundRect(ctx, barX, 12, barW, 44, 22);
  ctx.fillStyle = 'rgba(28, 22, 18, 0.78)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 224, 140, 0.55)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  questions.forEach((q, idx) => {
    const cx = barX + 30 + idx * 36;
    const unlocked = idx < host.questionIndex;
    const isCurrent = idx === host.questionIndex && host.phase === 'assess';
    ctx.beginPath();
    ctx.arc(cx, 34, 14, 0, Math.PI * 2);
    ctx.fillStyle = unlocked
      ? '#f4b942'
      : isCurrent
        ? 'rgba(255, 229, 153, 0.32)'
        : 'rgba(255, 255, 255, 0.1)';
    ctx.fill();
    ctx.strokeStyle = unlocked ? '#fff7d6' : isCurrent ? '#ffd166' : 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = unlocked || isCurrent ? 2 : 1.2;
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha = unlocked ? 1 : 0.32;
    drawTextFit(ctx, q.stamp || '🏮', cx, 35, 22, 16);
    ctx.restore();
  });

  // Phase B Spacious Bilingual Prompt Card with 1.2s Reading Guard Lock
  const q = host.getCurrentQuestion();
  if (host.phase === 'assess' && q) {
    const cw = 720;
    const cx = (LOGICAL_W - cw) / 2;
    const cy = 66;
    const ch = 78;

    drawRoundRect(ctx, cx, cy, cw, ch, 20);
    ctx.fillStyle = 'rgba(255, 252, 245, 0.97)';
    ctx.shadowColor = 'rgba(28, 22, 18, 0.34)';
    ctx.shadowBlur = 18;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = host.readingLockTimer > 0 ? '#52b788' : '#d99b26';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Prompt large readable text
    drawTextFit(ctx, L(q.prompt), LOGICAL_W / 2, cy + 28, cw - 44, 21, '900', '#2d2520');

    // Bottom status strip inside prompt card (1.2s reading guard countdown vs Ready cue)
    const isLocked = host.readingLockTimer > 0;
    const subLabel = isLocked ? `👀 ${t('hudReadingGuard')}` : `🎯 ${t('hudReadyAct')}`;
    drawTextFit(ctx, subLabel, LOGICAL_W / 2, cy + 56, cw - 60, 13, '800', isLocked ? '#2f7d6d' : '#c94a38');

    // Smooth Reading Lock progress bar along bottom edge
    if (isLocked) {
      const ratio = 1 - host.readingLockTimer / host.readingLockDuration;
      const barFullW = cw - 40;
      ctx.fillStyle = 'rgba(82, 183, 136, 0.2)';
      drawRoundRect(ctx, cx + 20, cy + ch - 8, barFullW, 5, 3);
      ctx.fill();
      ctx.fillStyle = '#52b788';
      drawRoundRect(ctx, cx + 20, cy + ch - 8, Math.max(8, barFullW * ratio), 5, 3);
      ctx.fill();
    }
  }

  // Bottom Feedback Toast (gentle educational reinforcement)
  if (host.feedbackBanner && host.feedbackBanner.timer > 0) {
    const alpha = Math.min(1, host.feedbackBanner.timer * 2.2);
    ctx.globalAlpha = alpha;
    const fw = 720;
    const fx = (LOGICAL_W - fw) / 2;
    const fy = LOGICAL_H - 62;
    drawRoundRect(ctx, fx, fy, fw, 48, 16);
    ctx.fillStyle = host.feedbackBanner.correct ? 'rgba(31, 122, 96, 0.95)' : 'rgba(184, 72, 52, 0.95)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    const prefix = host.feedbackBanner.correct ? `🐼 ${t('hudStampLit')} ` : `💡 ${t('hudTryAgain')}：`;
    drawTextFit(ctx, prefix + L(host.feedbackBanner.text), LOGICAL_W / 2, fy + 24, fw - 36, 15, '800', '#ffffff');
  }

  ctx.restore();
}
