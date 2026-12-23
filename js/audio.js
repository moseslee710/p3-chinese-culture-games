// Synthesized Web Audio API Game-Juice SFX (zero external asset failures)

let audioCtx = null;
let muted = localStorage.getItem('p3_culture_muted') === '1';

function ensureCtx() {
  if (muted) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  localStorage.setItem('p3_culture_muted', muted ? '1' : '0');
  if (!muted) playClick();
  return muted;
}

function tone(freq, duration, type = 'sine', gainPeak = 0.14, delay = 0, endFreq = null) {
  const ctx = ensureCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClick() {
  tone(540, 0.07, 'triangle', 0.1, 0, 720);
}

export function playCollect() {
  tone(660, 0.09, 'sine', 0.12, 0, 990);
}

export function playBounce() {
  tone(320, 0.08, 'triangle', 0.13, 0, 520);
}

export function playLaunch() {
  tone(260, 0.14, 'sine', 0.12, 0, 620);
}

export function playSlice() {
  tone(900, 0.09, 'sawtooth', 0.07, 0, 260);
}

export function playJump() {
  tone(340, 0.12, 'sine', 0.12, 0, 680);
}

export function playCorrect() {
  // Bright celebratory pentatonic arpeggio
  tone(523.25, 0.12, 'triangle', 0.14, 0.0);
  tone(659.25, 0.12, 'triangle', 0.14, 0.08);
  tone(783.99, 0.14, 'triangle', 0.15, 0.16);
  tone(1046.5, 0.24, 'sine', 0.16, 0.24);
}

export function playWrong() {
  // Gentle, non-harsh downward woodblock tone
  tone(340, 0.14, 'triangle', 0.11, 0.0, 240);
  tone(260, 0.18, 'sine', 0.1, 0.1, 190);
}

export function playVictory() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((n, i) => tone(n, 0.22, 'triangle', 0.14, i * 0.085));
}

export function playDrum(perfect = true) {
  // Resonant Chinese Dragon Boat war drum (Taiko thump + crisp rim)
  tone(perfect ? 138 : 110, 0.22, 'sine', perfect ? 0.24 : 0.16, 0, 58);
  tone(perfect ? 220 : 170, 0.1, 'triangle', perfect ? 0.12 : 0.08, 0, 95);
  if (perfect) {
    tone(523.25, 0.12, 'sine', 0.08, 0.02, 783.99);
  }
}

export function playSnap() {
  // Crisp satisfying mechanical snap when assembling a 3D Dragon Boat part
  tone(440, 0.08, 'triangle', 0.14, 0, 660);
  tone(880, 0.14, 'sine', 0.13, 0.06, 1174);
}

export function playGong() {
  // Festive race-start brass gong
  tone(196, 0.65, 'triangle', 0.18, 0, 185);
  tone(392, 0.55, 'sine', 0.12, 0.02, 375);
  tone(587, 0.4, 'sine', 0.08, 0.04, 560);
}
