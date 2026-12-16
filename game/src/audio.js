// audio.js — tiny WebAudio synth: no files, no network, just oscillators.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure(); if (!ac || muted) return;
  const osc = ac.createOscillator(), amp = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  const t = ac.currentTime + at;
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export const sound = {
  get muted() { return muted; },
  toggle() { muted = !muted; return muted; },
  found(streak = 1) {
    const base = 660 + Math.min(streak, 8) * 45;
    tone(base, 0, 0.22, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.3, 'sine', 0.14);
  },
  miss() { tone(150, 0, 0.2, 'triangle', 0.14); tone(118, 0.05, 0.24, 'triangle', 0.1); },
  hint() { tone(1180, 0, 0.16, 'sine', 0.1); tone(1560, 0.1, 0.22, 'sine', 0.09); },
  tick() { tone(980, 0, 0.06, 'square', 0.045); },
  fanfare() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.16));
    tone(1318, 0.55, 0.6, 'sine', 0.13);
  },
};
