// game.js — Nearly Twins engine: state, input, HUD, markers, lens, hints.
// Six scenes × twelve differences. Click either panel; the twin disagrees.

import { Painter, PANEL_W, PANEL_H } from './paint.js';
import { bakery, station } from './scenes-a.js';
import { aquarium, orchard } from './scenes-b.js';
import { loft, kitchen } from './scenes-c.js';
import { sound } from './audio.js';

export const SCENES = [bakery, station, aquarium, orchard, loft, kitchen];
const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);

const $ = (id) => document.getElementById(id);
const canvasA = $('panel-a'), canvasB = $('panel-b');
const ctxA = canvasA.getContext('2d'), ctxB = canvasB.getContext('2d');

const state = {
  sceneIndex: 0, found: new Set(), hintsLeft: 3, hintTarget: null, hintUntil: 0,
  score: 0, campaignScore: 0, streak: 1, misses: 0, hintsUsed: 0,
  startedAt: 0, elapsed: 0, running: false, finished: false,
  marks: [], // {x, y, panel, kind: 'found'|'miss', at}
  lens: false, pointer: null, // {x, y, panel}
  crosshair: { x: PANEL_W / 2, y: PANEL_H / 2, active: false },
  completed: new Set(JSON.parse(localStorage.getItem('nearly-twins-done') || '[]')),
  shotMode: false,
};

// Pre-rendered panels: the original (on = () => false) and the twin (on = () => true).
let baseA = null, baseB = null;
function prerender(scene) {
  const make = (on) => {
    const c = document.createElement('canvas');
    c.width = PANEL_W; c.height = PANEL_H;
    scene.paint(new Painter(c.getContext('2d')), on);
    return c;
  };
  baseA = make(() => false);
  baseB = make(() => true);
}

const scene = () => SCENES[state.sceneIndex];
const remaining = () => scene().diffs.length - state.found.size;
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function message(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
}

function buildPicker() {
  const picker = $('scene-picker');
  picker.innerHTML = '';
  SCENES.forEach((s, i) => {
    const b = document.createElement('button');
    b.textContent = `${i + 1}. ${s.title}`;
    b.className = [i === state.sceneIndex ? 'current' : '', state.completed.has(s.id) ? 'done' : ''].join(' ');
    b.title = s.sub;
    b.addEventListener('click', () => startScene(i));
    picker.appendChild(b);
  });
  const progress = $('progress');
  progress.innerHTML = '';
  scene().diffs.forEach((_, i) => {
    const dot = document.createElement('i');
    if (state.found.has(i)) dot.className = 'found';
    progress.appendChild(dot);
  });
}

function updateHud() {
  $('scene-name').textContent = `${scene().title} — ${scene().sub}`;
  $('remaining').textContent = remaining();
  $('found-count').textContent = `${state.found.size} / ${scene().diffs.length}`;
  $('clock').textContent = fmtTime(state.elapsed);
  $('clock').parentElement.classList.toggle('warn', state.elapsed > scene().par);
  $('par').textContent = fmtTime(scene().par);
  $('score').textContent = state.campaignScore + state.score;
  $('streak').textContent = `×${state.streak}`;
  $('hints-left').textContent = state.hintsLeft;
  $('btn-hint').disabled = state.hintsLeft <= 0 || state.finished;
  document.querySelectorAll('#progress i').forEach((dot, i) => {
    dot.classList.toggle('found', state.found.has(i));
  });
}

export function startScene(index, keepCampaign = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.hintsLeft = 3; state.hintTarget = null;
  state.score = 0; state.streak = 1; state.misses = 0; state.hintsUsed = 0;
  state.elapsed = 0; state.startedAt = performance.now();
  state.running = true; state.finished = false;
  state.marks = [];
  if (!keepCampaign) state.campaignScore = 0;
  $('banner').hidden = true;
  prerender(scene());
  buildPicker();
  updateHud();
  message(`Twelve small lies hide in the right-hand picture of ${scene().title}. Click either panel where they disagree.`);
}

function finishScene() {
  state.finished = true; state.running = false;
  const timeBonus = Math.max(0, Math.round((scene().par - state.elapsed) * 4));
  state.score += timeBonus;
  state.campaignScore += state.score;
  state.completed.add(scene().id);
  localStorage.setItem('nearly-twins-done', JSON.stringify([...state.completed]));
  const stars = state.elapsed <= scene().par && state.misses <= 2 ? 3
    : state.elapsed <= scene().par * 1.6 ? 2 : 1;
  const allDone = state.completed.size === SCENES.length;
  $('banner-title').textContent = allDone ? 'The whole atelier, solved' : `${scene().title} — solved`;
  $('banner-text').textContent =
    `All ${scene().diffs.length} differences in ${fmtTime(state.elapsed)} (par ${fmtTime(scene().par)}), ` +
    `${state.misses} wrong guesses, ${state.hintsUsed} hints. Scene score ${state.score}` +
    (timeBonus ? ` including ${timeBonus} time bonus` : '') +
    `. Campaign: ${state.campaignScore} points, ${state.completed.size}/${SCENES.length} scenes, ${TOTAL_DIFFS} lies in total.`;
  $('banner-stars').textContent = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
  $('btn-next').textContent = state.sceneIndex < SCENES.length - 1 ? 'Next scene →' : 'Back to the bakery ↺';
  $('banner').hidden = false;
  sound.fanfare();
  buildPicker(); updateHud();
}

export function guess(x, y, panel) {
  if (state.finished || !state.running) return;
  const diffs = scene().diffs;
  let best = -1, bestDist = Infinity;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best);
    const gained = 100 * state.streak;
    state.score += gained;
    state.marks.push({ x: diffs[best].x, y: diffs[best].y, panel, kind: 'found', at: performance.now() });
    sound.found(state.streak);
    state.streak = Math.min(8, state.streak + 1);
    if (state.hintTarget === best) state.hintTarget = null;
    message(remaining() === 0 ? 'That was the last one.' :
      `Found — ${diffs[best].label}. +${gained}. ${remaining()} still hiding.`, 'good');
    updateHud();
    if (remaining() === 0) finishScene();
  } else {
    state.misses++;
    state.streak = 1;
    state.score = Math.max(0, state.score - 50);
    state.elapsed += 5; // wrong guesses cost five seconds
    state.startedAt -= 5000;
    state.marks.push({ x, y, panel, kind: 'miss', at: performance.now() });
    sound.miss();
    message('No — the twins agree there. −50 points, +5 seconds.', 'bad');
    updateHud();
  }
}

function useHint() {
  if (state.hintsLeft <= 0 || state.finished) return;
  const open = scene().diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  state.hintTarget = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 2600;
  state.hintsLeft--; state.hintsUsed++;
  state.score = Math.max(0, state.score - 150);
  sound.hint();
  message('The brass ring pulses where a lie is hiding. −150 points.');
  updateHud();
}

// ---- drawing overlays -------------------------------------------------------

function drawPanel(ctx, base, panel, now) {
  ctx.drawImage(base, 0, 0);
  const diffs = scene().diffs;
  // found markers on BOTH panels, so the pair reads as one answer key
  state.found.forEach((i) => {
    const d = diffs[i];
    const pop = state.marks.find((m) => m.kind === 'found' && m.x === d.x && m.y === d.y);
    const age = pop ? (now - pop.at) / 450 : 1;
    const r = d.r * 0.82 * (age < 1 ? 0.6 + 0.4 * age + Math.sin(age * Math.PI) * 0.25 : 1);
    ctx.strokeStyle = '#e4572e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,248,230,.9)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(d.x, d.y, r + 3.4, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#7fd1ae';
    ctx.beginPath(); ctx.arc(d.x + r * 0.72, d.y - r * 0.72, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#10222b'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(d.x + r * 0.72 - 4.4, d.y - r * 0.72);
    ctx.lineTo(d.x + r * 0.72 - 1.2, d.y - r * 0.72 + 3.6);
    ctx.lineTo(d.x + r * 0.72 + 4.8, d.y - r * 0.72 - 3.8);
    ctx.stroke();
  });
  // hint pulse
  if (state.hintTarget !== null && now < state.hintUntil) {
    const d = diffs[state.hintTarget];
    const pulse = 1 + Math.sin(now / 160) * 0.22;
    ctx.strokeStyle = '#f4c95d'; ctx.lineWidth = 4;
    ctx.setLineDash([9, 7]);
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 1.25 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  // miss marks fade
  state.marks = state.marks.filter((m) => m.kind === 'found' || now - m.at < 900);
  for (const m of state.marks) {
    if (m.kind !== 'miss' || m.panel !== panel) continue;
    const a = 1 - (now - m.at) / 900;
    ctx.strokeStyle = `rgba(228,87,46,${a})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 11, m.y - 11); ctx.lineTo(m.x + 11, m.y + 11);
    ctx.moveTo(m.x + 11, m.y - 11); ctx.lineTo(m.x - 11, m.y + 11);
    ctx.stroke();
  }
  // keyboard crosshair lives on the twin
  if (panel === 'b' && state.crosshair.active) {
    const { x, y } = state.crosshair;
    ctx.strokeStyle = '#f4c95d'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 26, y); ctx.lineTo(x - 8, y); ctx.moveTo(x + 8, y); ctx.lineTo(x + 26, y);
    ctx.moveTo(x, y - 26); ctx.lineTo(x, y - 8); ctx.moveTo(x, y + 8); ctx.lineTo(x, y + 26);
    ctx.stroke();
  }
  // magnifier lens follows the pointer on whichever panel it hovers
  if (state.lens && state.pointer && state.pointer.panel === panel) {
    const { x, y } = state.pointer;
    const R = 74, zoom = 2.1, src = (R * 2) / zoom;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(base, x - src / 2, y - src / 2, src, src, x - R, y - R, R * 2, R * 2);
    ctx.restore();
    ctx.strokeStyle = '#e0a83c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#10222b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, R + 3.4, 0, Math.PI * 2); ctx.stroke();
  }
}

function frame(now) {
  if (state.running && !state.shotMode) {
    state.elapsed = (now - state.startedAt) / 1000;
    $('clock').textContent = fmtTime(state.elapsed);
    $('clock').parentElement.classList.toggle('warn', state.elapsed > scene().par);
  }
  if (baseA && baseB) {
    drawPanel(ctxA, baseA, 'a', now);
    drawPanel(ctxB, baseB, 'b', now);
  }
  requestAnimationFrame(frame);
}

// ---- input ------------------------------------------------------------------

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}
for (const [canvas, panel] of [[canvasA, 'a'], [canvasB, 'b']]) {
  canvas.addEventListener('pointermove', (e) => {
    state.pointer = { ...panelPoint(e, canvas), panel };
  });
  canvas.addEventListener('pointerleave', () => { state.pointer = null; });
  canvas.addEventListener('pointerdown', (e) => {
    const pt = panelPoint(e, canvas);
    state.crosshair = { ...pt, active: false };
    guess(pt.x, pt.y, panel);
  });
}

$('btn-hint').addEventListener('click', useHint);
$('btn-restart').addEventListener('click', () => startScene(state.sceneIndex));
$('btn-next').addEventListener('click', () => startScene((state.sceneIndex + 1) % SCENES.length));
$('btn-lens').addEventListener('click', () => {
  state.lens = !state.lens;
  $('btn-lens').classList.toggle('on', state.lens);
});
$('btn-sound').addEventListener('click', () => {
  $('btn-sound').textContent = sound.toggle() ? 'Sound off' : 'Sound on';
});

window.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if (key >= '1' && key <= '6') { startScene(Number(key) - 1); return; }
  if (key === 'h') useHint();
  else if (key === 'r') startScene(state.sceneIndex);
  else if (key === 'm') $('btn-sound').click();
  else if (key === 'z') { state.lens = true; $('btn-lens').classList.add('on'); }
  else if (key.startsWith('arrow')) {
    e.preventDefault();
    state.crosshair.active = true;
    const step = e.shiftKey ? 34 : 13;
    if (key === 'arrowleft') state.crosshair.x = Math.max(8, state.crosshair.x - step);
    if (key === 'arrowright') state.crosshair.x = Math.min(PANEL_W - 8, state.crosshair.x + step);
    if (key === 'arrowup') state.crosshair.y = Math.max(8, state.crosshair.y - step);
    if (key === 'arrowdown') state.crosshair.y = Math.min(PANEL_H - 8, state.crosshair.y + step);
  } else if (key === 'enter' && state.crosshair.active) {
    guess(state.crosshair.x, state.crosshair.y, 'b');
  }
});
window.addEventListener('keyup', (e) => {
  if (e.key.toLowerCase() === 'z') { state.lens = false; $('btn-lens').classList.remove('on'); }
});

// ---- screenshot presets: real gameplay states, frozen for the dossier ------
// ?shot=1..4 — mid-hunt scenes: markers found, several hiding, counter live.
function applyShot(n) {
  const presets = [
    { scene: 0, found: [1, 2, 4, 6, 10], elapsed: 74, score: 1450, streak: 4, hintsLeft: 2,
      msg: 'Found — the wreath bow turned teal. +300. 7 still hiding.' },
    { scene: 2, found: [0, 1, 4, 5, 6, 11], elapsed: 112, score: 2100, streak: 5, hintsLeft: 3, hint: 7,
      msg: 'The brass ring pulses where a lie is hiding. −150 points.' },
    { scene: 3, found: [0, 2, 4, 5, 10], elapsed: 96, score: 1600, streak: 3, hintsLeft: 1,
      msg: 'Found — the cat found a scarf. +200. 7 still hiding.' },
    { scene: 5, found: [0, 1, 4, 7, 9, 11], elapsed: 131, score: 2300, streak: 6, hintsLeft: 2,
      msg: 'Found — the map gained a red X. +500. 6 still hiding.' },
  ];
  const preset = presets[n - 1];
  if (!preset) return;
  state.shotMode = true;
  startScene(preset.scene, false);
  state.found = new Set(preset.found);
  state.elapsed = preset.elapsed;
  state.score = preset.score;
  state.streak = preset.streak;
  state.hintsLeft = preset.hintsLeft;
  state.hintsUsed = 3 - preset.hintsLeft;
  if (preset.hint !== undefined) {
    state.hintTarget = preset.hint;
    state.hintUntil = performance.now() + 60000;
  }
  message(preset.msg, preset.hint !== undefined ? '' : 'good');
  updateHud();
}

const params = new URLSearchParams(location.search);
if (params.get('shot')) applyShot(Number(params.get('shot')));
else startScene(Math.min(5, Math.max(0, Number(params.get('scene') || 1) - 1)), false);
requestAnimationFrame(frame);
