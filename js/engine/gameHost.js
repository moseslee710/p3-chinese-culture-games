// Unified Two-Phase Zero-False-Negative 2D Canvas Game Host
// Phase A ('play'): Pure joyful 2D arcade play to gather 3 Bamboo Energy Sparks.
// Phase B ('assess'): Calm, hazard-free in-canvas interactive assessment with 1.2s Reading Guard Lock.
// Zero vanity Score / Combo! Driven purely by Bamboo Energy & Festival Treasure Stamps.

import { LOGICAL_W, LOGICAL_H, setupHiDPICanvas, clientToLogical, JuiceSystem } from './canvasUtils.js';
import { recordAssessment, recordStampCollected, recordGameFinish } from '../assessmentStore.js';
import * as Audio from '../audio.js';

export class GameHost {
  constructor(canvas, onCompleteCallback) {
    this.canvas = canvas;
    this.ctx = setupHiDPICanvas(canvas);
    this.onCompleteCallback = onCompleteCallback;
    this.activeGame = null;
    this.gameDef = null;
    this.rafId = null;
    this.lastTs = 0;
    this.running = false;
    this.juice = new JuiceSystem();

    // Two-phase state
    this.phase = 'play'; // 'play' | 'assess'
    this.energy = 0;
    this.energyTarget = 3;
    this.readingLockDuration = 1.2;
    this.readingLockTimer = 0;
    this.feverTimer = 0;

    // Assessment progression
    this.questionIndex = 0;
    this.questionUnlockedAt = 0;
    this.hadMistakeOnCurrent = false;
    this.firstTryCorrectCount = 0;
    this.sessionResults = [];
    this.feedbackBanner = null;
    this.finished = false;
    this._transitionTimeout = null;

    // Normalized input state
    this.keys = new Set();
    this.pointer = { x: LOGICAL_W / 2, y: LOGICAL_H / 2, down: false };

    this._bindEvents();
  }

  _bindEvents() {
    this._onKeyDown = (e) => {
      if (!this.running) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', ' '].includes(e.key)) {
        e.preventDefault();
      }
      this.keys.add(e.key);
      if (this.activeGame?.onKeyDown) this.activeGame.onKeyDown(e.key);
    };
    this._onKeyUp = (e) => {
      this.keys.delete(e.key);
      if (this.activeGame?.onKeyUp) this.activeGame.onKeyUp(e.key);
    };
    this._onPointerDown = (e) => {
      if (!this.running) return;
      const pt = clientToLogical(this.canvas, e.clientX, e.clientY);
      this.pointer.x = pt.x;
      this.pointer.y = pt.y;
      this.pointer.down = true;
      if (this.activeGame?.onPointerDown) this.activeGame.onPointerDown(pt.x, pt.y);
    };
    this._onPointerMove = (e) => {
      if (!this.running) return;
      const pt = clientToLogical(this.canvas, e.clientX, e.clientY);
      this.pointer.x = pt.x;
      this.pointer.y = pt.y;
      if (this.activeGame?.onPointerMove) this.activeGame.onPointerMove(pt.x, pt.y, this.pointer.down);
    };
    this._onPointerUp = (e) => {
      if (!this.running) return;
      const pt = clientToLogical(this.canvas, e.clientX, e.clientY);
      this.pointer.x = pt.x;
      this.pointer.y = pt.y;
      this.pointer.down = false;
      if (this.activeGame?.onPointerUp) this.activeGame.onPointerUp(pt.x, pt.y);
    };
    this._onResize = () => {
      this.ctx = setupHiDPICanvas(this.canvas);
    };

    window.addEventListener('keydown', this._onKeyDown, { passive: false });
    window.addEventListener('keyup', this._onKeyUp);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('resize', this._onResize);
  }

  mount(gameDef, createGameInstance) {
    this.stop();
    this.ctx = setupHiDPICanvas(this.canvas);
    this.gameDef = gameDef;
    this.juice = new JuiceSystem();

    this.phase = 'play';
    this.energy = 0;
    this.energyTarget = 3;
    this.readingLockTimer = 0;
    this.feverTimer = 0;

    this.questionIndex = 0;
    this.questionUnlockedAt = 0;
    this.hadMistakeOnCurrent = false;
    this.firstTryCorrectCount = 0;
    this.sessionResults = [];
    this.feedbackBanner = null;
    this.finished = false;
    this.keys.clear();
    this.pointer.down = false;

    this.activeGame = createGameInstance(this);
    if (this.activeGame?.draw) {
      this.ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      this.activeGame.draw(this.ctx);
    }
  }

  start() {
    if (!this.activeGame) return;
    this.running = true;
    this.lastTs = performance.now();
    const tick = (ts) => {
      if (!this.running) return;
      const dt = Math.min((ts - this.lastTs) / 1000, 0.05);
      this.lastTs = ts;

      if (this.feverTimer > 0) this.feverTimer = Math.max(0, this.feverTimer - dt);
      if (this.readingLockTimer > 0) {
        this.readingLockTimer = Math.max(0, this.readingLockTimer - dt);
        if (this.readingLockTimer === 0) {
          this.questionUnlockedAt = performance.now();
        }
      }
      if (this.feedbackBanner && this.feedbackBanner.timer > 0) {
        this.feedbackBanner.timer = Math.max(0, this.feedbackBanner.timer - dt);
      }

      this.juice.update(dt);
      if (this.activeGame.update) this.activeGame.update(dt);

      this.ctx.save();
      this.ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      this.juice.applyShake(this.ctx);
      if (this.activeGame.draw) this.activeGame.draw(this.ctx);
      this.juice.draw(this.ctx);
      this.ctx.restore();

      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.running = false;
    if (this._transitionTimeout) {
      clearTimeout(this._transitionTimeout);
      this._transitionTimeout = null;
    }
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  getCurrentQuestion() {
    if (!this.gameDef) return null;
    return this.gameDef.questions[this.questionIndex] || null;
  }

  isAssessReady() {
    return this.phase === 'assess' && this.readingLockTimer <= 0 && !this.finished;
  }

  /**
   * Called during Phase A ('play') whenever the player collects a skill target (Bamboo Energy).
   * Reaching energyTarget (3) smoothly transitions to Phase B ('assess').
   */
  addEnergy(amount = 1, x = LOGICAL_W / 2, y = LOGICAL_H / 2) {
    if (this.phase !== 'play' || this.finished) return;
    this.energy = Math.min(this.energyTarget, this.energy + amount);
    Audio.playCollect();
    this.juice.burst(x, y, '#74c69d', 12, 180);
    this.juice.popup(x, y - 14, `🎋 ${this.energy}/${this.energyTarget}`, '#b7efc5', 22);

    if (this.energy >= this.energyTarget) {
      this.enterAssessPhase();
    }
  }

  enterAssessPhase() {
    const q = this.getCurrentQuestion();
    if (!q || this.finished) return;
    this.phase = 'assess';
    this.readingLockTimer = this.readingLockDuration;
    this.hadMistakeOnCurrent = false;
    this.questionUnlockedAt = performance.now() + this.readingLockDuration * 1000;
    this.juice.flash('#d8f3dc', 0.2);
    Audio.playLaunch();
    if (this.activeGame?.onEnterAssess) {
      this.activeGame.onEnterAssess(q);
    }
  }

  /**
   * Called during Phase B ('assess') when the student completes an intent-accurate in-canvas action.
   * Returns 'locked' | 'correct' | 'wrong'.
   */
  submitAnswer(option, impactX = LOGICAL_W / 2, impactY = LOGICAL_H / 2) {
    const q = this.getCurrentQuestion();
    if (!q || this.finished || this.phase !== 'assess' || this.readingLockTimer > 0) {
      return 'locked';
    }

    const responseMs = Math.max(400, performance.now() - this.questionUnlockedAt);
    const isCorrect = Boolean(option.correct);

    recordAssessment({
      gameId: this.gameDef.id,
      questionId: q.id,
      concept: q.concept,
      correct: isCorrect,
      responseMs
    });

    if (isCorrect) {
      recordStampCollected(this.gameDef.id, q.id);
      if (!this.hadMistakeOnCurrent) {
        this.firstTryCorrectCount += 1;
      }
      this.sessionResults.push({
        questionId: q.id,
        concept: q.concept,
        stamp: q.stamp,
        firstTry: !this.hadMistakeOnCurrent
      });

      this.feedbackBanner = {
        correct: true,
        text: q.feedback,
        timer: 3.0
      };

      Audio.playCorrect();
      this.juice.celebrationBurst(impactX, impactY);
      this.juice.flash('#fff5cc', 0.24);
      this.juice.shake(5, 0.16);
      this.juice.popup(impactX, impactY - 18, `${q.stamp || '✨'} ✓`, '#7ef2c9', 28);

      this.questionIndex += 1;
      if (this.questionIndex >= this.gameDef.questions.length) {
        this.finished = true;
        recordGameFinish(this.gameDef.id);
        this._transitionTimeout = setTimeout(() => {
          if (this.finished && this.running) {
            this.stop();
            Audio.playVictory();
            if (this.onCompleteCallback) {
              this.onCompleteCallback({
                stampsUnlocked: this.gameDef.questions.length,
                stampsTotal: this.gameDef.questions.length,
                firstTryCount: this.firstTryCorrectCount,
                results: this.sessionResults
              });
            }
          }
        }, 1350);
      } else {
        // Brief joyful beat, then smoothly return to Phase A arcade play!
        this.phase = 'play';
        this.energy = 0;
        this.feverTimer = 3.4;
        if (this.activeGame?.onEnterPlay) {
          this.activeGame.onEnterPlay();
        }
      }
      return 'correct';
    } else {
      this.hadMistakeOnCurrent = true;
      this.feedbackBanner = {
        correct: false,
        text: q.hint || q.feedback,
        timer: 3.4
      };
      Audio.playWrong();
      this.juice.burst(impactX, impactY, '#f28482', 10, 140);
      this.juice.shake(5, 0.14);
      this.juice.popup(impactX, impactY - 16, '💡', '#ffb4a2', 24);
      return 'wrong';
    }
  }
}
