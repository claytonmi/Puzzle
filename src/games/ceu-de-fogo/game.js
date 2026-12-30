// Céu de Fogo — protótipo local adaptado para o Clube Puzzle.

'use strict';
// Céu de Fogo: an endless WW2 strike run in side view. The plane flies right over land and sea;
// kill 5 in a locked region, fly low over the allied runway to refuel, carry on. Bombs fall in an
// arc the dotted line shows. Android in landscape: stick on the right, TIRO and BOMBA on the left.

// ---- Built to be checked ----------------------------------------------------------------
const params = new URLSearchParams(location.search);
const tune = new Proxy({}, { get: (_, k) => CONFIG[k].value }); // live: tune.speed is CONFIG.speed.value
const STEP = 1 / 60;            // simulation step in seconds; motion is per second, never per frame
let W = 1280; const H = 720;    // logical size: height fixed, width follows the phone's aspect
const PIXEL = false;
const FONT = '"Arial Narrow", "Roboto Condensed", Arial, sans-serif';
const TITLE = 'Céu de Fogo';
const CONTROLS = [
  'Joystick (lado direito): aponte para onde quer voar',
  'Mergulhe para ganhar velocidade · deslize rápido e solte: rolar',
  'TIRO (lado esquerdo): segure, munição infinita',
  'BOMBA (lado esquerdo): cai em arco; a linha pontilhada mostra onde',
];
const clock = window.GAME_CLOCK || { now: () => performance.now() / 1000 }; // a check may inject one
const CHEAP = params.get('render') === 'cheap'; // a headless shot or check: fewer effects; players never see it
let seed;
function rng() { // mulberry32; every gameplay random call reads this, never Math.random
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), seed | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function prng(a) { // a separate seeded stream for scenery and effects, so visuals never shift gameplay
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let fx = prng(777);
const events = []; // window.game.events: anything the game wants a run to see

// ---- Screen ---------------------------------------------------------------------------
const canvas = document.getElementById('game');
let ctx = canvas.getContext('2d', { alpha: false }); // let: a cached drawing swaps it for its own canvas for a moment
// Resolution: the canvas has PXR real pixels per logical pixel. On a slow phone the game lowers it a step
// at a time (QUALITY) until it keeps up; every cached drawing is made again at the new size.
const QUALITY = [1, 0.8, 0.65, 0.5];
const CHECK = !!window.GAME_CLOCK; // a check's run: fixed resolution, so its shots are the same every time
let qLevel = Math.max(0, Math.min(QUALITY.length - 1, Number(params.get('q')) || 0)), PXR = 1; // ?q=N: a check starts at quality level N
let touchRadiusExtra = 0;
function fit() { // fills the window at any size and pixel ratio
  W = Math.max(960, Math.round(H * innerWidth / Math.max(1, innerHeight)));
  const k = Math.min(innerWidth / W, innerHeight / H);
  // O canvas usa 720 unidades de altura. Converta os 12 px de diâmetro da
  // coletânea para o raio lógico, sem depender da resolução de renderização.
  touchRadiusExtra = matchMedia('(pointer:coarse), (hover:none)').matches ? Math.min(24, 6 / k) : 0;
  const r = k * Math.min(devicePixelRatio || 1, CONFIG.render_dpr_max.value) * QUALITY[qLevel];
  PXR = r; clearCaches();
  canvas.width = Math.round(W * r); canvas.height = Math.round(H * r);
  const cw = Math.round(W * k), ch = Math.round(H * k);
  canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px';
  canvas.style.left = Math.floor((innerWidth - cw) / 2) + 'px';
  canvas.style.top = Math.floor((innerHeight - ch) / 2) + 'px';
  ctx.setTransform(r, 0, 0, r, 0, 0); ctx.imageSmoothingEnabled = true;
  baseTransform = [r, 0, 0, r, 0, 0];
}
let baseTransform = [1, 0, 0, 1, 0, 0];
// ---- Cached drawings: drawn once into a small canvas, then copied each frame -------------------
const spriteCache = new Map(), SPRITE_MAX = 900;
function clearCaches() { spriteCache.clear(); if (typeof clearSceneryCaches === 'function') clearSceneryCaches(); }
function makeCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
function drawInto(c, scale, ox, oy, fn) { // runs fn with ctx pointing at c, its units scaled and (ox, oy) at the corner
  const saved = ctx; ctx = c.getContext('2d'); ctx.setTransform(scale, 0, 0, scale, -ox * scale, -oy * scale);
  try { fn(); } finally { ctx = saved; }
}
// A figure drawn once at the size it shows on screen: the box (x0, y0, w, h) is in the figure's units,
// scale is real pixels per unit. Copy it with blit() in the same units.
function sprite(key, x0, y0, w, h, scale, fn) {
  let sp = spriteCache.get(key);
  if (!sp) {
    const c = makeCanvas(w * scale, h * scale); drawInto(c, scale, x0, y0, fn);
    sp = { c, x0, y0, w, h }; spriteCache.set(key, sp);
    if (spriteCache.size > SPRITE_MAX) spriteCache.delete(spriteCache.keys().next().value);
  }
  return sp;
}
function blit(sp) { ctx.drawImage(sp.c, sp.x0, sp.y0, sp.w, sp.h); }
const snap = v => Math.round(v * PXR) / PXR; // a logical position on a whole screen pixel: a picture copied there needs no smoothing
// The frame rate, measured on real time; it lowers the resolution when the phone cannot keep up.
const perf = { last: 0, acc: 0, n: 0, fps: 0, since: 0, gpu: '' };
function measureFrame() {
  const now = performance.now(), dt = now - perf.last; perf.last = now;
  if (dt <= 0 || dt > 250) { perf.since = now; return; } // paused, hidden, or the first frame
  perf.acc += dt; perf.n++;
  if (perf.acc < 1000) return;
  const ms = perf.acc / perf.n; perf.fps = Math.round(1000 / ms); perf.acc = 0; perf.n = 0;
  if (!CHECK && now - perf.since > 2500 && ms > 1000 / CONFIG.fps_floor.value && qLevel < QUALITY.length - 1) { qLevel++; fit(); perf.since = now; }
}
try { // the graphics chip's name, for the fps readout ("SwiftShader" or none: drawn without the GPU)
  const gl = document.createElement('canvas').getContext('webgl'), ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
  perf.gpu = gl ? String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) : 'sem WebGL';
  if (gl && gl.getExtension('WEBGL_lose_context')) gl.getExtension('WEBGL_lose_context').loseContext();
} catch (_) { perf.gpu = '?'; }
addEventListener('resize', fit); fit();
function clear(c) { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); }
function text(s, x, y, size, c, align = 'center', weight = 'bold', shadow = false) {
  // each text is drawn once into a small picture (with its shadow, if any) and copied after that
  const sp = textSprite(String(s), size, c, weight, shadow);
  ctx.drawImage(sp.c, snap(x - sp.ax - (align === 'center' ? sp.w / 2 : align === 'right' ? sp.w : 0)), snap(y - sp.h / 2 - 1), sp.c.width / PXR, sp.c.height / PXR);
}
function textShadow(s, x, y, size, c, align = 'center') { text(s, x, y, size, c, align, 'bold', true); }
function textSprite(s, size, c, weight, shadow) {
  const key = 'tx|' + s + '|' + size + '|' + c + '|' + weight + '|' + shadow + '|' + PXR;
  let sp = spriteCache.get(key);
  if (sp) return sp;
  const font = `${weight} ${size}px ${FONT}`; ctx.font = font;
  const w = Math.ceil(ctx.measureText(s).width), pad = 3, h = Math.ceil(size * 1.35), cw = w + pad * 2 + (shadow ? 2 : 0), ch = h + (shadow ? 2 : 0);
  const cv = makeCanvas(cw * PXR, ch * PXR), g = cv.getContext('2d');
  g.setTransform(PXR, 0, 0, PXR, 0, 0); g.font = font; g.textAlign = 'left'; g.textBaseline = 'middle';
  if (shadow) { g.fillStyle = 'rgba(10,12,8,0.75)'; g.fillText(s, pad + 2, h / 2 + 3); }
  g.fillStyle = c; g.fillText(s, pad, h / 2 + 1);
  sp = { c: cv, w, h, ax: pad, cw, ch }; spriteCache.set(key, sp);
  if (spriteCache.size > SPRITE_MAX) spriteCache.delete(spriteCache.keys().next().value);
  return sp;
}

// ---- Input: keys by position (event.code) for PC testing; touch is the real control -------
const down = new Set(), hit = new Set();
const pressed = code => hit.has(code); // true for one step after the key goes down
addEventListener('keydown', e => {
  startAudio();
  if (!e.repeat) { down.add(e.code); hit.add(e.code); }
  if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
});
addEventListener('keyup', e => down.delete(e.code));
addEventListener('blur', () => { down.clear(); pointers.clear(); stick.active = false; });

const pointers = new Map(); // pointerId -> { role, x, y }
const stick = { active: false, id: -1, ox: 0, oy: 0, x: 0, y: 0, t0: 0, maxMag: 0 };
let uiTap = false, uiPos = { x: -1, y: -1 }, flick = null, touchSeen = false;
const btn = { fire: { x: 0, y: 0, r: 82 }, bomb: { x: 0, y: 0, r: 64 }, pause: { x: 0, y: 0, r: 30 }, mute: { x: 0, y: 0, r: 30 } };
function layout() {
  btn.fire.r = 82 + touchRadiusExtra; btn.bomb.r = 64 + touchRadiusExtra;
  btn.fire.x = 150; btn.fire.y = H - 150;
  btn.bomb.x = 330 + 2 * touchRadiusExtra; btn.bomb.y = H - 115;
  btn.pause.x = W - 50; btn.pause.y = 46;
  btn.mute.x = W - 120; btn.mute.y = 46;
}
function toLogical(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
}
const near = (p, b, k = 1.25) => Math.hypot(p.x - b.x, p.y - b.y) < b.r * k;
canvas.addEventListener('pointerdown', e => {
  startAudio(); e.preventDefault();
  if (e.pointerType === 'touch') touchSeen = true;
  try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
  const p = toLogical(e);
  if (scene !== 'play' && scene !== 'heli') { uiTap = true; uiPos = p; if (e.pointerType === 'touch') goFullscreen(); return; }
  let role = 'none';
  if (near(p, btn.pause, 1.4)) role = 'pause';
  else if (near(p, btn.mute, 1.4)) role = 'mute';
  else if (p.x < W * 0.5) {
    if (near(p, btn.fire)) role = 'fire';
    else if (near(p, btn.bomb)) role = 'bomb';
    else role = Math.hypot(p.x - btn.fire.x, p.y - btn.fire.y) < Math.hypot(p.x - btn.bomb.x, p.y - btn.bomb.y) ? 'fire' : 'bomb';
  } else if (!stick.active) {
    role = 'stick';
    Object.assign(stick, { active: true, id: e.pointerId, ox: p.x, oy: p.y, x: p.x, y: p.y, t0: clock.now(), maxMag: 0 });
  }
  if (role === 'pause') hit.add('KeyP');
  if (role === 'mute') hit.add('KeyM');
  if (role === 'bomb') hit.add('TouchBomb');
  pointers.set(e.pointerId, { role, x: p.x, y: p.y });
});
canvas.addEventListener('pointermove', e => {
  const q = pointers.get(e.pointerId); if (!q) return;
  const p = toLogical(e); q.x = p.x; q.y = p.y;
  if (q.role === 'stick') {
    stick.x = p.x; stick.y = p.y;
    stick.maxMag = Math.max(stick.maxMag, Math.min(1, Math.hypot(p.x - stick.ox, p.y - stick.oy) / stickRadius()));
  }
});
function endPointer(e) {
  const q = pointers.get(e.pointerId); if (!q) return;
  if (q.role === 'stick') {
    if (clock.now() - stick.t0 < tune.flick_time && stick.maxMag >= tune.flick_min) flick = true;
    stick.active = false;
  }
  pointers.delete(e.pointerId);
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('contextmenu', e => e.preventDefault());
function goFullscreen() {
  // O contêiner inclui o botão de retorno da coletânea.
  parent.flightFullscreen();
}
const portrait = () => touchSeen && innerHeight > innerWidth;
function stickRadius() { return tune.stick_radius + touchRadiusExtra; }
function readInput() { // one stick vector (screen right = +x, screen down = +y) and the two buttons
  let jx = 0, jy = 0;
  if (stick.active) {
    const dx = stick.x - stick.ox, dy = stick.y - stick.oy, d = Math.hypot(dx, dy);
    const m = Math.min(1, d / stickRadius());
    if (d > 0) { jx = dx / d * m; jy = dy / d * m; }
  } else {
    if (down.has('ArrowRight') || down.has('KeyD')) jx += 1;
    if (down.has('ArrowLeft') || down.has('KeyA')) jx -= 1;
    if (down.has('ArrowDown') || down.has('KeyS')) jy += 1;
    if (down.has('ArrowUp') || down.has('KeyW')) jy -= 1;
    const d = Math.hypot(jx, jy); if (d > 1) { jx /= d; jy /= d; }
  }
  let fire = down.has('Space') || down.has('KeyJ'), bombHeld = down.has('KeyB') || down.has('KeyK');
  for (const q of pointers.values()) { if (q.role === 'fire') fire = true; if (q.role === 'bomb') bombHeld = true; }
  const bomb = bombHeld || pressed('TouchBomb') || pressed('KeyB') || pressed('KeyK');
  let roll = false;
  if (flick) { roll = true; flick = null; }
  if (pressed('ShiftLeft') || pressed('ShiftRight')) roll = true;
  return { jx, jy, mag: Math.hypot(jx, jy), fire, bomb, roll };
}

// ---- Audio: started on first input, mute on M --------------------------------------------
let audio = null, muted = false;
function startAudio() {
  if (!audio) {
    const ac = window.GAME_AUDIO || new (window.AudioContext || window.webkitAudioContext)(); // a check may inject one
    const out = ac.createGain(); out.gain.value = muted ? 0 : tune.volume;
    out.connect(ac.destination); audio = { ac, out };
    try { // engine drone pitched by speed, and a noise buffer for blasts
      const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
      o.type = 'sawtooth'; o.frequency.value = 62; f.type = 'lowpass'; f.frequency.value = 380; g.gain.value = 0;
      o.connect(f).connect(g).connect(out); o.start();
      audio.engine = { o, g };
      const len = ac.sampleRate * 1.2, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
      const nr = prng(99); for (let i = 0; i < len; i++) d[i] = nr() * 2 - 1;
      audio.noise = buf;
    } catch (_) {}
  }
  if (audio.ac.state === 'suspended') audio.ac.resume();
}
function setMuted(m) { muted = m; if (audio) audio.out.gain.value = m ? 0 : tune.volume; }
addEventListener('tune', () => setMuted(muted)); // the tweak panel (an add-on), when added, moved a value: the volume follows
function tone(freq, dur, type = 'square', vol = 0.3, slide = 0) {
  if (!audio || muted) return;
  const t = audio.ac.currentTime, o = audio.ac.createOscillator(), g = audio.ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(audio.out); o.start(t); o.stop(t + dur);
}
function noise(dur, vol, cutoff) {
  if (!audio || muted || !audio.noise) return;
  const ac = audio.ac, t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = audio.noise; f.type = 'lowpass'; f.frequency.setValueAtTime(cutoff, t);
  f.frequency.exponentialRampToValueAtTime(60, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(f).connect(g).connect(audio.out); s.start(t); s.stop(t + dur);
}
const sfx = {
  gun: () => { tone(150, 0.05, 'square', 0.05, -60); noise(0.04, 0.05, 2400); },
  enemyGun: () => tone(420, 0.06, 'square', 0.025, -200),
  bomb: () => tone(900, 0.8, 'sine', 0.05, -700),
  boom: big => { noise(big ? 1.1 : 0.6, big ? 0.55 : 0.35, big ? 900 : 1500); tone(70, 0.5, 'sine', 0.25, -40); },
  hit: () => { noise(0.12, 0.25, 3000); tone(180, 0.12, 'sawtooth', 0.12, -80); },
  flak: () => noise(0.35, 0.3, 1200),
  roll: () => noise(0.3, 0.12, 5000),
  splash: () => noise(0.5, 0.2, 2500),
  good: () => { tone(523, 0.12, 'triangle', 0.2); setTimeout(() => tone(784, 0.2, 'triangle', 0.2), 110); },
  warn: () => tone(880, 0.15, 'square', 0.08),
  lock: () => { tone(1600, 0.07, 'square', 0.06); setTimeout(() => tone(2100, 0.09, 'square', 0.06), 90); },
  alt: () => { tone(1320, 0.09, 'square', 0.07); setTimeout(() => tone(1320, 0.09, 'square', 0.07), 130); },
};

// ---- World to screen (side view: x right, y up, ground at y = 0) -------------------------
let camX = 0, camY = -22, shake = 0, shx = 0, shy = 0; // camY: world y at the bottom of the screen
const PPU = () => H / tune.cam_view_height;   // screen px per world unit
const Y0 = () => camY;                         // world y at the bottom of the screen
const maxAlt = () => tune.max_altitude_ft / tune.ft_per_unit; // the ceiling in world units
const feet = y => Math.max(0, Math.round(y * tune.ft_per_unit / 50) * 50);
const Yp = v => -tune.cam_ground_band + (camY + tune.cam_ground_band) * v; // a far layer's bottom: it sinks slower as you climb
const viewW = () => W / PPU();
const sx = x => (x - camX) * PPU() + shx;
const sy = y => H - (y - Y0()) * PPU() + shy;
const topY = () => (H - 128) / PPU() + Y0();  // the highest world y on screen the HUD leaves clear
const K = () => PPU() / 6;                    // figures are drawn at 6 px per unit, then scaled

// ---- Small drawing helpers ------------------------------------------------------------
function poly(pts, fill, stroke = 'rgba(26,28,22,0.5)', lw = 0.9) {
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
function ell(x, y, rx, ry, fill, stroke = 'rgba(26,28,22,0.5)', lw = 0.9) {
  ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
function grad(y0, y1, stops) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; }
function star(x, y, R, r, fill) {
  ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
let NOPROP = false; // true while a cached picture is drawn: the spinning prop is drawn live over it
function propBlur(x, r, t) { // a spinning prop: a soft disc, a blade and a glint
  if (NOPROP) return;
  const g = ctx.createRadialGradient(x, 0, 0, x, 0, r); g.addColorStop(0, 'rgba(40,40,32,0.35)'); g.addColorStop(0.8, 'rgba(60,58,50,0.16)'); g.addColorStop(1, 'rgba(60,58,50,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, 0, 2.2, r, 0, 0, 7); ctx.fill();
  const b = Math.sin(t * 47) * r; ctx.strokeStyle = 'rgba(25,25,20,0.75)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, -b); ctx.lineTo(x, b); ctx.stroke();
  ctx.fillStyle = 'rgba(255,245,210,0.5)'; ctx.fillRect(x - 0.4, -b * 0.9 - 0.6, 0.8, 1.2);
}
// Metal skin: a light-from-above gradient, a specular streak along the spine, a darker belly,
// panel seams and rivet rows, all clipped to the body's outline.
function skin(path, cols, spine, seams, y0 = -9, y1 = 8) {
  ctx.fillStyle = grad(y0, y1, cols); ctx.fill(path);
  ctx.save(); ctx.clip(path);
  ctx.strokeStyle = 'rgba(255,232,190,0.4)'; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; // the low sun's warm light on the spine
  ctx.beginPath(); spine.forEach(([x, y], i) => (i ? ctx.lineTo(x, y + 1.3) : ctx.moveTo(x, y + 1.3))); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,228,0.12)'; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.fillStyle = 'rgba(10,12,8,0.22)'; ctx.fillRect(-90, y1 - 4, 180, 8);
  ctx.strokeStyle = 'rgba(18,22,14,0.38)'; ctx.lineWidth = 0.6; ctx.beginPath();
  for (const x of seams) { ctx.moveTo(x, y0); ctx.lineTo(x - 0.6, y1); }
  ctx.moveTo(-90, (y0 + y1) / 2 + 0.5); ctx.lineTo(90, (y0 + y1) / 2 + 0.5); ctx.stroke();
  ctx.fillStyle = 'rgba(18,22,14,0.28)';
  for (const x of seams) for (let y = y0 + 2; y < y1; y += 2.2) ctx.fillRect(x + 0.6, y, 0.5, 0.5);
  ctx.fillStyle = 'rgba(232,226,204,0.2)'; // chipped paint along the panel edges
  for (let i = 0; i < 18; i++) ctx.fillRect(-32 + (i * 37) % 64, y0 + (i * 53) % Math.max(1, y1 - y0), 0.9 + (i % 3) * 0.4, 0.5);
  ctx.fillStyle = 'rgba(40,34,24,0.16)'; // grime streaking back from the panel lines
  for (const x of seams) ctx.fillRect(x - 3.5, (y0 + y1) / 2 + 1, 3.5, 0.8);
  const ao = ctx.createLinearGradient(0, y1 - 5, 0, y1); ao.addColorStop(0, 'rgba(8,10,6,0)'); ao.addColorStop(1, 'rgba(8,10,6,0.32)'); // soft shade under the belly
  ctx.fillStyle = ao; ctx.fillRect(-90, y1 - 5, 180, 5);
  ctx.restore();
  ctx.strokeStyle = 'rgba(26,28,22,0.5)'; ctx.lineWidth = 0.9; ctx.stroke(path);
}
function glass(path, y0, y1) { // canopy glass with the sky in it and a hard glint
  ctx.fillStyle = grad(y0, y1, ['#d8e8f0', '#7fa0b8', '#22323f']); ctx.fill(path);
  ctx.save(); ctx.clip(path); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-1, y0 + 1.8, 4, 1, -0.15, 0, 7); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(26,28,22,0.5)'; ctx.lineWidth = 1; ctx.stroke(path);
}
let BANK = 0; // sin of the roll of the figure being drawn: past ~0.3 the wing is drawn flat (planform) instead of edge on
function wingEdge(x, y, rx, ry, top, bot) { // a wing seen edge on, lit from above
  if (Math.abs(BANK) > 0.3) return;
  ctx.fillStyle = grad(y - ry, y + ry, [top, bot]); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(26,28,22,0.5)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,228,0.3)'; ctx.beginPath(); ctx.ellipse(x, y - 0.4, rx - 1.5, ry - 1, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
}
function exhaustStain(x0, x1, y) { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(25,22,18,0.55)'); g.addColorStop(1, 'rgba(25,22,18,0)'); ctx.fillStyle = g; ctx.fillRect(x1, y - 1, x0 - x1, 2.6); }

// ---- Figures, side profile, nose to +x, drawn around (0, 0) at 6 px per unit ----------------
const P_FUS = new Path2D('M29 -3 Q26 -7 18 -7 L4 -7.5 L-20 -4.5 L-31 -3.5 L-32 2 L-18 4.5 Q8 8 24 5 Q30 3 29 -3 Z');
const P_CAN = new Path2D('M6 -7.3 Q2 -14 -6 -13.4 L-11 -6.4 Z');
const P_FIN = new Path2D('M-19 -4.5 L-25 -16 Q-28 -17.5 -30.5 -16.5 L-32 -3.5 Z');
function drawPlayerPlane(t) {
  wingEdge(-26, 1.5, 11, 2.2, '#56663a', '#2f3a1e');                                   // tailplane
  skin(P_FIN, ['#6b7b48', '#43502b'], [[-25, -16], [-30, -16.5]], [-27], -17, -3);       // fin
  ctx.strokeStyle = 'rgba(18,22,14,0.5)'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(-28, -15.5); ctx.lineTo(-29.5, -4); ctx.stroke(); // rudder hinge
  skin(P_FUS, ['#93a364', '#5c6c3d', '#34401f'], [[28, -3.5], [18, -6.8], [4, -7.3], [-20, -4.4], [-31, -3.4]], [16, 8, -4, -14, -24]);
  poly([[17, -7], [28.5, -3.4], [29, 3], [24, 5], [17, 5.6]], grad(-7, 6, ['#56663a', '#2f3a1e']));     // cowling
  ctx.strokeStyle = 'rgba(255,250,228,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(18, -6); ctx.lineTo(27.5, -3); ctx.stroke();
  exhaustStain(16, -2, -1.6);
  ctx.fillStyle = '#2a2a24'; for (let i = 0; i < 3; i++) ctx.fillRect(10 + i * 3, -2.5, 2, 1.6);   // exhausts
  ctx.fillStyle = grad(-5, 5, ['#f0c445', '#b8851a']); ctx.fillRect(-16, -4.4, 3, 9);              // squadron band
  glass(P_CAN, -14, -6.4);
  ctx.strokeStyle = 'rgba(20,24,20,0.85)'; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(1.5, -12.4); ctx.lineTo(0, -7.1); ctx.moveTo(-6, -13.3); ctx.lineTo(-6.5, -6.8); ctx.stroke();
  wingEdge(2, 3, 15, 3, '#5f6f40', '#2c361c');                                        // wing, edge on
  ell(-6, -0.5, 4.6, 4.6, '#24406e', 'rgba(240,236,224,0.9)', 0.8); star(-6, -0.5, 3.9, 1.6, '#f1ede0'); // roundel
  ctx.fillStyle = 'rgba(30,26,20,0.35)'; for (const [x, y] of [[-22, 1], [12, 3], [-9, 4]]) { ctx.beginPath(); ctx.ellipse(x, y, 2.4, 0.8, 0, 0, 7); ctx.fill(); } // wear
  const sg = ctx.createLinearGradient(29, -3.6, 29, 3.6); sg.addColorStop(0, '#d65a48'); sg.addColorStop(1, '#7a261c');
  poly([[29, -3.6], [35, 0], [29, 3.6]], sg);                                             // spinner
  propBlur(33.5, 15, t);
}
// Trovão, the heavy fighter: a fat radial nose, a bubble canopy, a tall fin, blue-grey paint.
const H_FUS = new Path2D('M27 -8 Q26 -10 19 -10 L4 -9.5 L-22 -5.2 L-33 -4 L-34 2 L-20 5.5 Q6 10 21 8.5 Q27 7 27 -8 Z');
const H_CAN = new Path2D('M5 -9.5 Q3 -17 -4.5 -17 Q-11.5 -17 -13 -8.4 Z');
const H_FIN = new Path2D('M-20 -5.2 L-25 -20 Q-28.5 -22 -32 -20 L-34 -4 Z');
function drawHeavyPlane(t) {
  wingEdge(-27, 1.5, 12, 2.4, '#55677a', '#2c3846');                                   // tailplane
  skin(H_FIN, ['#6a7d90', '#3f4f60'], [[-25, -20], [-31, -20.5]], [-28], -21, -4);
  skin(H_FUS, ['#7e92a6', '#4c5f72', '#28333f'], [[26, -8], [19, -9.8], [4, -9.3], [-22, -5], [-33, -3.8]], [12, 2, -8, -18], -10, 9);
  ctx.fillStyle = grad(-10, 9, ['#3c4a58', '#1c242c']); ctx.beginPath(); ctx.ellipse(23, -0.5, 4.6, 9.6, 0, 0, 7); ctx.fill();  // radial cowling
  ctx.strokeStyle = 'rgba(26,28,22,0.5)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = 'rgba(200,210,220,0.35)'; ctx.beginPath(); for (let i = -3; i <= 3; i++) { ctx.moveTo(20, i * 2.4 - 0.5); ctx.lineTo(26, i * 2.4 - 0.5); } ctx.stroke(); // cylinder fins
  exhaustStain(15, 0, 2);
  glass(H_CAN, -17, -8.4);
  ctx.strokeStyle = 'rgba(20,24,20,0.85)'; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-4.5, -17); ctx.lineTo(-4.5, -9); ctx.stroke();
  wingEdge(3, 4, 17, 3.4, '#5e7184', '#2a3542');                                       // thick wing
  ell(4, 9.6, 6, 1.9, grad(8, 11.5, ['#7e92a6', '#3a4756']), 'rgba(26,28,22,0.5)', 0.8); // drop tank
  ell(-8, -0.5, 5, 5, '#1f3558', 'rgba(240,236,224,0.9)', 0.8); star(-8, -0.5, 4.2, 1.7, '#f1ede0'); // roundel
  ctx.fillStyle = '#f1ede0'; ctx.fillRect(-27, -4, 2.2, 8.5); ctx.fillRect(-23.5, -4.4, 2.2, 9);      // tail bands
  poly([[27.5, -2.6], [32, 0], [27.5, 2.6]], grad(-3, 3, ['#d9dde0', '#7d868d']));       // spinner
  propBlur(31, 17, t);
}
// Martelo, the dive bomber: a long two-seat glasshouse, fixed spatted gear, a bomb under the belly, sand paint.
const D_FUS = new Path2D('M30 -3 Q27 -6.6 19 -6.6 L6 -7 L-22 -5 L-33 -3.4 L-34 2 L-20 4.8 Q8 7.6 25 5.2 Q31 3 30 -3 Z');
const D_CAN = new Path2D('M10 -7 L6.5 -12.8 L-15 -12.4 L-20 -5.4 Z');
const D_FIN = new Path2D('M-21 -5 Q-24 -16 -29 -16.5 Q-33 -16.5 -34 -3.4 Z');
function drawDivePlane(t) {
  wingEdge(-27, 1.5, 11, 2.2, '#8b835a', '#4d4830');
  skin(D_FIN, ['#9c9468', '#625c3c'], [[-24, -15], [-31, -16]], [-27], -17, -3);
  ctx.strokeStyle = '#1f2224'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-17, -11); ctx.lineTo(-26, -13.5); ctx.stroke(); // rear gun
  skin(D_FUS, ['#b3aa7c', '#7a734c', '#423e28'], [[29, -3.5], [19, -6.4], [6, -6.8], [-22, -4.8], [-33, -3.3]], [16, 6, -6, -16, -26]);
  poly([[17, -6.6], [29.5, -3.4], [30, 3], [25, 5.2], [17, 5.8]], grad(-7, 6, ['#6c4b34', '#3a281c']));   // dark cowling
  exhaustStain(15, -4, -1.8);
  glass(D_CAN, -12.8, -5.4);
  ctx.strokeStyle = 'rgba(20,24,20,0.85)'; ctx.lineWidth = 0.9; ctx.beginPath();
  for (const x of [3, -3, -9, -14]) { ctx.moveTo(x, -12.7); ctx.lineTo(x - 0.8, -6.4); } ctx.stroke(); // glasshouse frames
  ctx.strokeStyle = '#2a2a22'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(8, 4); ctx.lineTo(10, 11); ctx.stroke();   // fixed gear leg
  ell(10.5, 12, 4.4, 2.6, grad(9.4, 14.6, ['#a49b6e', '#565033']), 'rgba(26,28,22,0.5)', 0.9);                            // wheel spat
  ell(-3, 8, 8, 2.2, grad(6, 10, ['#5c6640', '#2f3720']), 'rgba(26,28,22,0.5)', 0.9);                                      // belly bomb
  ctx.fillStyle = '#a8392c'; ctx.fillRect(2, 6, 1.4, 4);
  wingEdge(2, 3, 16, 3, '#8f8760', '#4a452c');
  ctx.strokeStyle = 'rgba(15,18,10,0.7)'; ctx.lineWidth = 0.8; for (const x of [-6, 10]) { ctx.beginPath(); ctx.moveTo(x, 5.5); ctx.lineTo(x + 2, 7.5); ctx.stroke(); } // dive brakes
  ell(-10, -0.5, 4.4, 4.4, '#24406e', 'rgba(240,236,224,0.9)', 0.8); star(-10, -0.5, 3.7, 1.5, '#f1ede0');
  poly([[30, -3.4], [35, 0], [30, 3.4]], grad(-3, 3, ['#f0c445', '#b8851a']));
  propBlur(33.5, 15, t);
}
function drawPlane(i, t, gear = false) {
  [drawPlayerPlane, drawHeavyPlane, drawDivePlane][i](t);
  if (gear && i !== 2) drawGear(i === 1 ? 1.15 : 1); // the dive bomber's gear is fixed and always out
}
// The planes' wings seen flat, for the half-3D roll. Per wing: root front and back x, tip front and back x,
// half span; y is where the wing meets the fuselage. top/bot: the upper camouflage and the pale belly.
const PLANFORM = [
  { y: 3, wing: [16, -12, 8, -2, 30], tail: [-18, -35, -25, -33, 11], top: ['#6f8048', '#3c4826'], bot: ['#a7aca2', '#6e7570'], mark: [4, 0.62] },
  { y: 4, wing: [19, -13, 10, -2, 32], tail: [-18, -37, -26, -35, 12], top: ['#6d8196', '#34424f'], bot: ['#aeb8c2', '#6b7682'], mark: [5, 0.62] },
  { y: 3, wing: [17, -13, 9, -3, 32], tail: [-18, -36, -26, -34, 11], top: ['#a39a6c', '#5c5636'], bot: ['#b9bfb8', '#7a807a'], mark: [4.4, 0.6] },
];
// One half of a wing or tailplane, h = +1 the near half, -1 the far one, rolled by (c, s) = (cos, sin) of the roll.
function wingHalf(P, w, h, c, s, isTail) {
  const [rf, rb, tf, tb, S] = w, yr = (isTail ? 1.5 : P.y) * c, ty = yr + h * S * s;
  const up = s > 0, cols = up ? P.top : P.bot, lit = 0.55 + 0.45 * Math.abs(s);
  const g = ctx.createLinearGradient(0, yr, 0, ty); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]);
  ctx.beginPath(); ctx.moveTo(rf, yr); ctx.lineTo(tf, ty); ctx.quadraticCurveTo((tf + tb) / 2 + 1, ty + h * Math.sign(s) * 1.5, tb, ty); ctx.lineTo(rb, yr); ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = `rgba(${up ? '255,228,180' : '10,14,20'},${up ? 0.22 * lit : 0.25 * (1 - lit)})`; ctx.fillRect(-60, Math.min(yr, ty) - 2, 120, Math.abs(ty - yr) + 4); // the low sun on the upper face
  ctx.strokeStyle = 'rgba(20,24,16,0.35)'; ctx.lineWidth = 0.6; ctx.beginPath();          // panel lines, aileron and flap hinge
  for (const k of [0.33, 0.66]) { const y = yr + (ty - yr) * k; ctx.moveTo(rf + (tf - rf) * k, y); ctx.lineTo(rb + (tb - rb) * k, y); }
  const hx = (q) => rb + (tb - rb) * q + ((rf + (tf - rf) * q) - (rb + (tb - rb) * q)) * 0.28;
  ctx.moveTo(hx(0.1), yr + (ty - yr) * 0.1); ctx.lineTo(hx(0.95), yr + (ty - yr) * 0.95); ctx.stroke();
  if (!isTail) { // the leading edge catches the light; on top, the national mark
    ctx.strokeStyle = 'rgba(255,240,210,0.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(rf, yr); ctx.lineTo(tf, ty); ctx.stroke();
    if (up && P.mark) { const q = P.mark[1], mx = (rf + (tf - rf) * q + rb + (tb - rb) * q) / 2, my = yr + (ty - yr) * q, r = P.mark[0];
      ctx.save(); ctx.translate(mx, my); ctx.scale(1, Math.max(0.15, Math.abs(s)));
      ell(0, 0, r, r, '#24406e', 'rgba(240,236,224,0.9)', 0.8); star(0, 0, r * 0.85, r * 0.35, '#f1ede0'); ctx.restore(); }
    ctx.fillStyle = 'rgba(30,26,20,0.25)'; ctx.fillRect(rb + (tb - rb) * 0.4 - 2, yr + (ty - yr) * 0.4, 4, 0.8 * h); // wear
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(26,28,22,0.5)'; ctx.lineWidth = 0.8; ctx.stroke();
}
// The player's plane in half 3D: phi is its roll (0 = seen from the left side, PI/2 = seen from above,
// PI = upside down). The far wing is drawn behind the fuselage, the near one in front; the fuselage profile
// flattens as it rolls but never to a line, and turns over past 90 degrees.
function drawPlane3D(i, t, gear, phi) {
  const c = Math.cos(phi), s = Math.sin(phi), P = PLANFORM[i], show = Math.abs(s) > 0.06;
  const halves = (front) => { if (!show) return; for (const h of [1, -1]) if ((h * c > 0.25) === front) { wingHalf(P, P.tail, h, c, s, true); wingHalf(P, P.wing, h, c, s, false); } };
  halves(false);
  ctx.save(); ctx.scale(1, (c < 0 ? -1 : 1) * Math.max(0.42, Math.abs(c))); BANK = s;
  drawPlane(i, t, gear); BANK = 0; ctx.restore();
  halves(true);
}
function drawGear(k) { // landing gear lowered: a main leg with its wheel under the wing, a small tail wheel
  ctx.strokeStyle = '#2a2a22'; ctx.lineWidth = 1.6 * k;
  ctx.beginPath(); ctx.moveTo(4, 4 * k); ctx.lineTo(6, 11 * k); ctx.moveTo(-26, 3.5); ctx.lineTo(-27, 6.5 * k); ctx.stroke();
  poly([[2.5, 4.5 * k], [4, 9 * k], [5, 9 * k], [4.5, 4.5 * k]], '#6a6a5a', 'rgba(26,28,22,0.5)', 0.6); // gear door
  ell(6, 12 * k, 2.8 * k, 2.8 * k, grad(9 * k, 15 * k, ['#3a3a34', '#121210']), 'rgba(10,10,8,0.9)', 0.8); ell(6, 12 * k, 1, 1, '#9a9a8a', null);
  ell(-27, 7.4 * k, 1.3, 1.3, '#1d1d1a', null);
}
const F_FUS = new Path2D('M31 -3 L20 -6.5 L2 -7 L-22 -4 L-33 -3 L-33 2.5 L-20 4 L22 5 L31 3 Z');
const F_CAN = new Path2D('M3 -7 L0 -12.5 L-10 -12.5 L-13 -6 Z');
const F_FIN = new Path2D('M-21 -4 L-25 -15 L-33 -15 L-33 -3 Z');
function drawFighter(t) {
  wingEdge(-27, 1.2, 10, 2, '#7b858b', '#3f474b');
  skin(F_FIN, ['#8a9398', '#4f575b'], [[-25, -15], [-33, -15]], [-29], -16, -3);
  skin(F_FUS, ['#c4c9cb', '#7b858b', '#454c50'], [[31, -3], [20, -6.4], [2, -6.9], [-22, -3.9], [-33, -2.9]], [14, 4, -6, -16, -26]);
  ctx.fillStyle = 'rgba(80,90,70,0.35)'; for (const [x, y, r] of [[-4, -2, 3], [8, 1, 2.6], [-18, 0, 2.4], [-26, -1, 2]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } // mottle camouflage
  poly([[20, -6.5], [31, -3], [31, 3], [22, 5], [20, 5]], grad(-7, 5, ['#f6cc4a', '#e2ad22', '#a77a12']));  // yellow cowl
  exhaustStain(19, 6, -2);
  glass(F_CAN, -12.5, -6);
  ctx.strokeStyle = 'rgba(20,24,20,0.9)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-4, -12.5); ctx.lineTo(-5, -6.7); ctx.moveTo(-9, -12.5); ctx.lineTo(-10, -6.3); ctx.moveTo(0, -12.3); ctx.lineTo(-11, -12.3); ctx.stroke();
  wingEdge(0, 3, 14, 2.6, '#8a9398', '#454c50');
  ctx.fillStyle = '#f1ede0'; ctx.fillRect(-12, -4, 8, 8); ctx.fillStyle = '#1d1f1e'; ctx.fillRect(-10.3, -2.3, 4.6, 4.6); // mark
  poly([[31, -3.2], [37, 0], [31, 3.2]], grad(-3, 3, ['#f6cc4a', '#a77a12']));
  propBlur(35, 14, t + 1);
}
const B_FUS = new Path2D('M56 -7 Q50 -13 38 -13 L-40 -10 L-64 -5 L-64 3 L-40 7 L40 8.5 Q57 6 56 -7 Z');
function drawBomber(t) {
  wingEdge(-55, 0, 15, 3, '#68726c', '#363d39');
  poly([[-47, -7], [-52, -24], [-59, -24], [-62, -5]], grad(-24, -5, ['#59625c', '#3a413d']));          // far fin
  skin(B_FUS, ['#909b92', '#5c665e', '#353c37'], [[55, -8], [38, -12.8], [-40, -9.8], [-63, -4.8]], [30, 14, -2, -18, -34, -50], -13, 9);
  ell(56, -1, 8, 7.5, null, null); glass(new Path2D('M48 -8 A8 7.5 0 1 1 48 6.5 Z'), -8.5, 6.5);         // glass nose
  ctx.strokeStyle = 'rgba(20,24,20,0.8)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(51, -8); ctx.lineTo(53, 6); ctx.moveTo(56, -8.5); ctx.lineTo(56, 6.5); ctx.moveTo(48, -2); ctx.lineTo(63, -2); ctx.stroke();
  glass(new Path2D('M44 -12.5 L40 -17 L30 -17 L27 -12.5 Z'), -17, -12.5);
  glass(new Path2D('M-5 -11 A5 4.5 0 0 1 5 -11 Z'), -15.5, -11);                                         // dorsal turret
  ctx.strokeStyle = '#1d1f1e'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(1, -14); ctx.lineTo(10, -16); ctx.stroke();
  skin(new Path2D('M-49 -9 L-55 -27 L-62 -27 L-64 -4 Z'), ['#6e786f', '#414a44'], [[-55, -27], [-62, -27]], [-58], -28, -4); // near fin
  ell(-64, -1, 3, 3, '#26384a');                                                         // tail gunner
  wingEdge(8, 4, 28, 4, '#6a756c', '#333a35');                                           // wing
  poly([[12, 2], [38, 2], [42, 6], [38, 10], [14, 10]], grad(2, 10, ['#6e786f', '#3a413d'])); // engine nacelle
  exhaustStain(30, 10, 5);
  ctx.fillStyle = '#e2ad22'; ctx.fillRect(36, 2.5, 3, 7);
  ctx.save(); ctx.translate(0, 6); propBlur(43, 11, t + 2); ctx.restore();
  ctx.fillStyle = '#f1ede0'; ctx.fillRect(-30, -6, 9, 9); ctx.fillStyle = '#1d1f1e'; ctx.fillRect(-28.2, -4.2, 5.4, 5.4);
  ctx.fillStyle = 'rgba(30,26,20,0.3)'; for (const [x, y] of [[-10, 2], [20, -6], [-48, 0]]) { ctx.beginPath(); ctx.ellipse(x, y, 4, 1.1, 0, 0, 7); ctx.fill(); }
}
function drawTank(aim) { // ground at y = 0, aim: screen angle of the barrel (0 = right, -PI/2 = up)
  contactShadow(30);
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-26, -10, 52, 10, 5) : ctx.rect(-26, -10, 52, 10);
  ctx.fillStyle = grad(-10, 0, ['#3d3b34', '#1a1916']); ctx.fill(); ctx.strokeStyle = 'rgba(15,16,12,0.6)'; ctx.lineWidth = 0.9; ctx.stroke();
  ctx.save(); ctx.setLineDash([1.4, 1.6]); ctx.strokeStyle = 'rgba(130,124,108,0.55)'; ctx.lineWidth = 1.2; // track links
  ctx.beginPath(); ctx.moveTo(-22, -9.4); ctx.lineTo(22, -9.4); ctx.moveTo(-21, -0.6); ctx.lineTo(21, -0.6); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 6; i++) { const x = -19 + i * 7.6; ell(x, -5, 3.2, 3.2, grad(-8.2, -1.8, ['#77746a', '#3c3a33']), 'rgba(15,16,12,0.55)', 0.7); ell(x, -5, 1.1, 1.1, '#2a2924', null); }
  ctx.fillStyle = 'rgba(96,74,48,0.45)'; ctx.fillRect(-25, -3, 50, 3); // mud on the tracks
  ctx.fillStyle = '#5a563a'; ctx.fillRect(-27, -11.6, 55, 2);           // mudguard
  poly([[-24, -10], [-20, -18], [20, -18], [27, -10]], grad(-18, -10, ['#a09870', '#77704c', '#545036']));
  ctx.strokeStyle = 'rgba(255,236,196,0.3)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-19.5, -17.6); ctx.lineTo(19.5, -17.6); ctx.stroke(); // lit hull edge
  ctx.strokeStyle = '#2a2820'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(-10, -24); ctx.quadraticCurveTo(-15, -34, -20, -42); ctx.stroke(); // radio antenna
  ctx.save(); ctx.translate(-2, -21); ctx.rotate(aim);
  ctx.fillStyle = grad(-1.6, 1.6, ['#4a4a3e', '#1c1c17']); ctx.fillRect(6, -1.6, 22, 3.2); ctx.fillStyle = '#1c1c17'; ctx.fillRect(26, -2.3, 4, 4.6); ctx.fillRect(6, -2.2, 4, 4.4); ctx.restore();
  const tg = ctx.createRadialGradient(2, -24, 1, -2, -20, 12); tg.addColorStop(0, '#a49c72'); tg.addColorStop(0.6, '#77704c'); tg.addColorStop(1, '#4c4830');
  ell(-2, -20, 11, 6, tg);
  ell(-4, -25.6, 3.4, 1.2, '#55513a');                                   // hatch
  ctx.fillStyle = '#f1ede0'; ctx.fillRect(-7, -23, 6, 5); ctx.fillStyle = '#1d1f1e'; ctx.fillRect(-5.8, -21.8, 3.6, 2.6);
  poly([[-16, -18], [-14, -21], [-9, -21], [-8, -18]], '#5e5a3d');
  ctx.fillStyle = 'rgba(30,26,18,0.25)'; ctx.fillRect(10, -17, 6, 6); ctx.fillRect(-20, -15, 4, 4); // dirt and wear
}
function contactShadow(w) { // a soft dark patch where a figure meets the ground
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, 'rgba(12,12,8,0.45)'); g.addColorStop(1, 'rgba(12,12,8,0)');
  ctx.save(); ctx.scale(1, 0.12); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, w, 0, 7); ctx.fill(); ctx.restore();
}
function drawFlak(aim) {
  contactShadow(26);
  ctx.save(); ctx.translate(0, -13); ctx.rotate(aim);
  for (const o of [-2.4, 2.4]) { ctx.fillStyle = '#1f2224'; ctx.fillRect(0, o - 1.3, 32, 2.6); ctx.fillRect(30, o - 1.8, 4, 3.6); }
  ctx.restore();
  poly([[-9, -6], [-7, -17], [7, -17], [9, -6]], '#3b4144');                               // mount and shield
  ell(0, -13, 4, 4, '#2c3134');
  for (let i = 0; i < 6; i++) ell(-20 + i * 8, -3.5, 5, 3.6, i % 2 ? '#a09064' : '#93835a'); // sandbags
  for (let i = 0; i < 4; i++) ell(-15 + i * 10, -8.5, 5, 3.4, i % 2 ? '#93835a' : '#a09064');
  ctx.fillStyle = '#4b5730'; ctx.fillRect(14, -14, 7, 6); ctx.strokeStyle = 'rgba(26,28,22,0.5)'; ctx.strokeRect(14, -14, 7, 6); // shell crate
}
function drawShip(aim, t) { drawShipWater(t, true); drawShipBody(aim); drawShipWater(t, false); }
function drawShipWater(t, under) { // the wake and the bow wave under the hull; the curling bow and stern waves over it
  if (!under) {
    ctx.strokeStyle = 'rgba(235,245,242,0.85)'; ctx.lineWidth = 2; const w = Math.sin(t * 3) * 2;
    ctx.beginPath(); ctx.moveTo(84, -1); ctx.quadraticCurveTo(76, -6 + w, 66, 0); ctx.moveTo(-72, 0); ctx.quadraticCurveTo(-86, -3 - w, -100, 0); ctx.stroke();
    return;
  }
  // the wake: churned white water spreading behind the stern, and the bow wave
  const wk = ctx.createLinearGradient(-72, 0, -170, 0); wk.addColorStop(0, 'rgba(236,246,244,0.7)'); wk.addColorStop(1, 'rgba(236,246,244,0)');
  ctx.fillStyle = wk; ctx.beginPath(); ctx.moveTo(-70, -1.5); ctx.lineTo(-170, -3.5 - Math.sin(t * 2) * 0.6); ctx.lineTo(-170, 3); ctx.lineTo(-70, 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(240,248,246,0.6)'; ctx.beginPath(); ctx.ellipse(74, -0.5, 12, 2.6 + Math.sin(t * 5) * 0.5, 0, 0, 7); ctx.fill();
}
function drawShipBody(aim) {
  ctx.beginPath(); ctx.moveTo(-78, -12); ctx.lineTo(78, -14); ctx.lineTo(84, -16); ctx.lineTo(66, 0); ctx.lineTo(-72, 0); ctx.lineTo(-80, -6); ctx.closePath();
  ctx.fillStyle = grad(-16, 0, ['#8a949a', '#69737a', '#4b5359']); ctx.fill(); ctx.strokeStyle = 'rgba(26,28,22,0.5)'; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.fillStyle = '#8d3a2c'; ctx.fillRect(-72, -2.6, 138, 2.6);                          // waterline
  ctx.strokeStyle = 'rgba(30,34,36,0.35)'; ctx.lineWidth = 0.6; ctx.beginPath();          // hull plates
  for (let x = -60; x < 70; x += 12) { ctx.moveTo(x, -12.5); ctx.lineTo(x, -3); } ctx.moveTo(-76, -7.5); ctx.lineTo(74, -9); ctx.stroke();
  ctx.fillStyle = 'rgba(110,70,40,0.3)'; for (let x = -52; x < 60; x += 23) ctx.fillRect(x, -10, 1.2, 7); // rust streaks
  ctx.strokeStyle = 'rgba(255,236,200,0.35)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-78, -11.6); ctx.lineTo(78, -13.6); ctx.stroke(); // lit deck edge
  ctx.fillStyle = 'rgba(20,24,26,0.8)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(-40 + i * 14, -8, 1.3, 0, 7); ctx.fill(); } // portholes
  poly([[6, -13], [6, -27], [30, -27], [32, -13]], '#7d878c');                             // bridge
  poly([[12, -27], [12, -34], [26, -34], [26, -27]], '#8e979b');
  ctx.fillStyle = '#26384a'; ctx.fillRect(14, -32, 10, 2.4);
  ctx.strokeStyle = '#1d1f1e'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(20, -34); ctx.lineTo(20, -52); ctx.moveTo(14, -46); ctx.lineTo(26, -46); ctx.stroke();
  poly([[-16, -13], [-14, -36], [-3, -36], [-1, -13]], '#3a3f42'); ctx.fillStyle = '#1d1f1e'; ctx.fillRect(-14.4, -37, 11.8, 4); // funnel
  for (const [x, s] of [[50, 1], [-54, 1]]) {
    ctx.save(); ctx.translate(x, -17); ctx.rotate(aim);
    ctx.fillStyle = '#1f2224'; ctx.fillRect(0, -2.4, 16, 1.8); ctx.fillRect(0, 0.6, 16, 1.8); ctx.restore();
    poly([[x - 8, -14], [x - 6, -20], [x + 6, -20], [x + 8, -14]], '#4e575c'); s;
  }
  ctx.fillStyle = '#f1ede0'; ctx.fillRect(-34, -11, 8, 7); ctx.fillStyle = '#1d1f1e'; ctx.fillRect(-32.3, -9.3, 4.6, 3.6);
}
function drawBase(t) { // the allied airfield; the runway is along the ground, the buildings behind it
  const k = 1;
  ctx.fillStyle = '#3e3f39'; ctx.fillRect(-190, -3, 380, 5);                              // runway
  ctx.fillStyle = '#e8e4d2'; for (let i = -8; i <= 8; i++) ctx.fillRect(i * 22 - 6, -1.5, 12, 1.6);
  ctx.beginPath(); ctx.moveTo(-170, -3); ctx.lineTo(-170, -40); ctx.arc(-140, -40, 30, Math.PI, 0); ctx.lineTo(-110, -3); ctx.closePath();
  ctx.fillStyle = grad(-70, -3, ['#55633a', '#3f4b2a']); ctx.fill(); ctx.strokeStyle = 'rgba(26,28,22,0.5)'; ctx.lineWidth = 1.3 * k; ctx.stroke(); // hangar
  ctx.fillStyle = '#1e2316'; ctx.fillRect(-160, -32, 40, 29);
  star(-140, -54, 8, 3.2, '#f1ede0');
  poly([[150, -3], [150, -68], [166, -68], [166, -3]], '#b9ad8c'); poly([[144, -68], [144, -82], [172, -82], [172, -68]], '#26384a');  // tower
  ctx.fillStyle = '#b9ad8c'; ctx.fillRect(142, -86, 32, 4);
  for (let i = 0; i < 3; i++) poly([[-90 + i * 22, -3], [-90 + i * 22, -20], [-72 + i * 22, -20], [-72 + i * 22, -3]], i === 1 ? '#a3a88f' : '#9aa08a'); // fuel tanks
  ctx.strokeStyle = '#1d1f1e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(110, -3); ctx.lineTo(110, -60); ctx.stroke(); // flag pole
  const wv = Math.sin(t * 4) * 2;
  poly([[110, -60], [134, -58 + wv], [134, -44 + wv], [110, -46]], '#56663a'); star(122, -52 + wv * 0.5, 5, 2, '#f1ede0');
  ctx.strokeStyle = '#1d1f1e'; ctx.beginPath(); ctx.moveTo(196, -3); ctx.lineTo(196, -32); ctx.stroke();
  poly([[196, -32], [214, -30 + wv], [214, -26 + wv], [196, -26]], '#e0702c');           // windsock
}

// ---- Scenery: sky, far hills, clouds, ground, trees, houses, sea -----------------------------
function terrainType(x) {
  for (const r of state.regions) if (r.type === 'sea' && x > r.x0 - 20 && x < r.x1 + 20) return 'sea';
  return 'land';
}
function seaSpans(x0, x1) { // sea intervals overlapping [x0, x1]
  const out = [];
  for (const r of state.regions) if (r.type === 'sea') { const a = Math.max(x0, r.x0 - 20), b = Math.min(x1, r.x1 + 20); if (b > a) out.push([a, b]); }
  return out;
}
let sunX = 0;
// The land's height: rolling hills and mountains, flat on the sea and around each runway.
const smooth = v => v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v);
function ground(x) {
  if (!state) return 0;
  let m = 1;
  for (const r of state.regions) {
    if (r.type === 'sea') m = Math.min(m, smooth(Math.max(r.x0 - 20 - x, x - r.x1 - 20) / tune.terrain_coast));
    m = Math.min(m, smooth((Math.abs(x - r.bx) - tune.terrain_flat_base) / 40));
    if (m <= 0) return 0;
  }
  const n = 0.5 + 0.5 * (0.6 * Math.sin(x * 0.017 + 1) + 0.3 * Math.sin(x * 0.043 + 2.3) + 0.1 * Math.sin(x * 0.11 + 0.7));
  return tune.terrain_height * Math.pow(n, 1.6) * m;
}
const slope = x => ground(x + 0.5) - ground(x - 0.5);
// The sky is copied from cached canvases: the gradient (made again only when the height band changes),
// the low sun with its glow and rays (one picture, moved), each ridge of hills (a strip twice the screen
// wide, made again when it scrolls out) and each cloud (its own picture). Far layers are drawn at lower
// resolution: they are soft anyway.
var skyC = null, skyKey = '', sunC = null, ridgeStrips = {}, gradeC = null, btnC = null, btnKey = '';
function clearSceneryCaches() { skyC = null; skyKey = ''; sunC = null; ridgeStrips = {}; gradeC = null; btnC = null; btnKey = ''; landStrip = null; }
const SUN_R = 420;
const RIDGES = [ // parallax, base and swing height, colours, shape, tree line, how it sinks as you climb
  [0.1, 40, 14, ['#97a6b4', '#a9b3b6'], 1, 0, 0.3],    // far mountains, lost in haze
  [0.22, 26, 11, ['#7f8f86', '#9aa49a'], 2, 0, 0.55],
  [0.42, 12, 7, ['#5f7050', '#7d8a6a'], 3, 1, 0.8],    // near hills with a tree line
];
// Panorama HDRI da coletânea, ruído procedural e relevo por iluminação de normais. Tudo é desenhado
// uma vez em imagens guardadas: o custo por quadro continua o mesmo.
const skyPhoto = new Image();
skyPhoto.onload = () => { skyKey = ''; };
try { if (window.parent.panoramaCeu) skyPhoto.src = window.parent.panoramaCeu; } catch (_) { /* sem a foto, o céu fica no degradê */ }
function noiseField(n, cells, octaves, seed) { // tileable value noise, n x n, about 0 to 1
  const out = new Float32Array(n * n); let sum = 0;
  for (let o = 0, amp = 1; o < octaves; o++, amp *= 0.5, cells *= 2) {
    const R = prng(seed + o), v = Float32Array.from({ length: cells * cells }, R); sum += amp;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const u = x * cells / n, w = y * cells / n, i = u | 0, j = w | 0, a = smooth(u - i), b = smooth(w - j), i1 = (i + 1) % cells, j1 = (j + 1) % cells;
      out[y * n + x] += amp * ((v[j * cells + i] * (1 - a) + v[j * cells + i1] * a) * (1 - b) + (v[j1 * cells + i] * (1 - a) + v[j1 * cells + i1] * a) * b);
    }
  }
  return out.map(v => v / sum);
}
let reliefC = null;
function reliefTile() { // bump map lit by the low sun on the right: grey 128 is flat ground
  if (reliefC) return reliefC;
  const n = 256, f = noiseField(n, 8, 5, 611); reliefC = makeCanvas(n, n);
  const g = reliefC.getContext('2d'), img = g.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = f[y * n + (x + 1) % n] - f[y * n + (x + n - 1) % n], dy = f[(y + 1) % n * n + x] - f[(y + n - 1) % n * n + x];
    const nx = -dx * 9, ny = -dy * 9, l = (nx * 0.62 - ny * 0.52 + 0.59) / Math.hypot(nx, ny, 1), i = (y * n + x) * 4;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = 128 + (l - 0.59) * 190 + (f[y * n + x] - 0.5) * 70; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); return reliefC;
}
function paintRelief(path, alpha, scale, ox, oy) { // the relief over what is already painted, tied to the strip
  const p = ctx.createPattern(reliefTile(), 'repeat'); p.setTransform(new DOMMatrix([scale, 0, 0, scale * 0.7, ox, oy]));
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = alpha; ctx.fillStyle = p; ctx.fill(path); ctx.restore();
}
const cloudPics = new Map();
function cloudPicture(v, toSun) { // cumulus: billows from procedural noise, with the normals of that height lit by the sun
  const key = v + '|' + toSun; if (cloudPics.has(key)) return cloudPics.get(key);
  const w = 336, h = 144, n = 256, R = prng(v * 97 + 5), f = noiseField(n, 6, 5, v * 41 + 9), H0 = new Float32Array(w * h);
  const balls = Array.from({ length: 13 }, (_, i) => { const r = 24 + R() * 30, x = 168 + (R() - 0.5) * (i < 5 ? 210 : 130); return [x, 100 - (i < 5 ? 4 : R() * 46), r]; });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let k = 0; for (const [bx, by, r] of balls) { const d = 1 - ((x - bx) ** 2 + ((y - by) * 1.25) ** 2) / (r * r); if (d > 0) k = Math.max(k, Math.sqrt(d) * r / 50); }
    const flat = smooth((118 - y) / 22), edge = smooth(Math.min(x, w - 1 - x, y) / 14); // a flat belly; nothing cut at the picture's border
    H0[y * w + x] = (k - (1 - f[(y % n) * n + x % n]) * 0.95 + 0.12) * flat * edge;
  }
  const c = makeCanvas(w, h), g = c.getContext('2d'), img = g.createImageData(w, h);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x, a = smooth(H0[i] / 0.26); if (!a) continue;
    const nx = -(H0[i + 1] - H0[i - 1]) * 9 * toSun, ny = -(H0[i + w] - H0[i - w]) * 9;
    const l = Math.max(0, Math.min(1, 0.5 + (nx * 0.55 - ny * 0.6) / Math.hypot(nx, ny, 1.2) * 0.62 + (70 - y) / 260));
    img.data[i * 4] = 158 + 97 * l; img.data[i * 4 + 1] = 164 + 84 * l; img.data[i * 4 + 2] = 184 + 46 * l; img.data[i * 4 + 3] = 255 * a;
  }
  g.putImageData(img, 0, 0); cloudPics.set(key, c); return c;
}
function drawSky() { // late-afternoon sky: deep blue overhead, warm haze at the horizon, a low sun
  const hi = Math.max(0, Math.min(1, (camY + tune.cam_ground_band) / maxAlt())), lo = PXR; // full resolution: copied 1:1, no smoothing work
  const key = W + '|' + PXR + '|' + Math.round(hi * 40);
  if (key !== skyKey) {
    skyKey = key; skyC = makeCanvas(W * lo, H * lo);
    drawInto(skyC, lo, 0, 0, () => {
      ctx.fillStyle = grad(0, H, ['#46698a', '#6f90a8', '#a9b8b4', '#e4cc9a', '#eab57a']); ctx.fillRect(0, 0, W, H);
      if (skyPhoto.naturalWidth) { // the real sky's clouds and light over the late-afternoon gradient; the sun of the photo sits on the game's sun
        const ph = skyPhoto.naturalHeight, pw = skyPhoto.naturalWidth, sh = ph * 0.32, sw = Math.min(pw * 0.5, sh * W / H), px = Math.max(0, Math.min(pw - sw, pw * 0.596 - sw * 0.8));
        ctx.globalAlpha = 0.85; ctx.globalCompositeOperation = 'overlay'; ctx.drawImage(skyPhoto, px, ph * 0.17, sw, sh, 0, 0, W, H);
        ctx.globalAlpha = 0.34; ctx.globalCompositeOperation = 'screen'; ctx.drawImage(skyPhoto, px, ph * 0.17, sw, sh, 0, 0, W, H);
        ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = grad(H * 0.45, H, ['rgba(234,196,140,0)', 'rgba(234,190,132,0.6)']); ctx.fillRect(0, H * 0.45, W, H * 0.55);
      }
      const h = Math.round(hi * 40) / 40; // up high the sky turns deeper blue
      if (h > 0) { ctx.fillStyle = grad(0, H, [`rgba(28,58,108,${0.55 * h})`, `rgba(60,100,150,${0.3 * h})`]); ctx.fillRect(0, 0, W, H); }
    });
  }
  // what is opaque from where down: each ridge from its lowest point, the ground from the horizon
  const ppu = PPU(), L = RIDGES.map(([, base, amp, , , , vpar]) => H - (base - amp - Yp(vpar)) * ppu);
  L.push(sy(tune.terrain_height) > H + 4 ? H : Math.min(H, sy(0)));
  const skyB = Math.max(0, Math.min(H, L[0], L[1], L[2], L[3]));
  if (skyB > 0) ctx.drawImage(skyC, 0, 0, skyC.width, skyC.height * skyB / H, 0, 0, W, skyB);
  if (!sunC) {
    sunC = makeCanvas(SUN_R * 2 * lo, SUN_R * 2 * lo);
    drawInto(sunC, lo, -SUN_R, -SUN_R, () => {
      let g = ctx.createRadialGradient(0, 0, 8, 0, 0, SUN_R);
      g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(0.07, 'rgba(255,222,160,0.75)'); g.addColorStop(0.3, 'rgba(255,200,140,0.25)'); g.addColorStop(1, 'rgba(255,190,130,0)');
      ctx.fillStyle = g; ctx.fillRect(-SUN_R, -SUN_R, SUN_R * 2, SUN_R * 2);
      ctx.globalCompositeOperation = 'lighter'; // soft rays
      for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.32; ctx.fillStyle = 'rgba(255,225,170,0.03)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a - 0.05) * SUN_R, Math.sin(a - 0.05) * SUN_R); ctx.lineTo(Math.cos(a + 0.05) * SUN_R, Math.sin(a + 0.05) * SUN_R); ctx.fill(); }
      ctx.globalCompositeOperation = 'source-over';
      g = ctx.createRadialGradient(0, 0, 0, 0, 0, 30); g.addColorStop(0, '#fffaf0'); g.addColorStop(0.7, '#fff0c8'); g.addColorStop(1, 'rgba(255,230,170,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fill();
    });
  }
  sunX = W * 0.8; const sunY = H - (40 - Yp(0.15)) * PPU();
  const sunB = Math.min(sunY + SUN_R, skyB) - (sunY - SUN_R); // the sun's picture only above the far hills
  if (sunB > 0 && sunY - SUN_R < H) ctx.drawImage(sunC, 0, 0, sunC.width, Math.round(sunC.height * sunB / (SUN_R * 2)), snap(sunX - SUN_R), snap(sunY - SUN_R), SUN_R * 2, Math.round(sunB * PXR) / PXR);
  clouds(0.2, 0.5, 0.75, 40);
  for (let i = 0; i < RIDGES.length; i++) ridge(...RIDGES[i], Math.min(...L.slice(i + 1))); // each hidden below the next one's lowest point
  ctx.fillStyle = grad(sy(14), sy(0), ['rgba(234,214,170,0)', 'rgba(234,214,170,0.35)']); ctx.fillRect(0, sy(14), W, sy(0) - sy(14)); // ground haze
  clouds(0.55, 0.92, 1.1, 40);
  clouds(0.8, 0.85, 1.3, 78);  // a high layer you climb through
}
function ridge(par, base, amp, cols, s, trees, vpar, bottom = H) { // a range of hills that scrolls slower than the ground; hidden below bottom
  const ppu = PPU(), y0 = Yp(vpar), top = base + amp + 3, off = camX * par * ppu; // off: logical px this layer has scrolled
  const sTop = H - (top - y0) * ppu; if (sTop > H) return;
  const depth = top * ppu + 60, res = PXR;
  let st = ridgeStrips[s];
  if (!st || off < st.ox || off + W > st.ox + st.w) {
    st = ridgeStrips[s] = { ox: Math.floor(off), w: W * 2, h: depth };
    st.c = makeCanvas(st.w * res, depth * res);
    drawInto(st.c, res, 0, 0, () => { // strip units: x in logical px from ox, y down from the ridge's top line
      ctx.beginPath(); ctx.moveTo(0, depth);
      for (let px = 0; px <= st.w + 12; px += 12) {
        const wx = (st.ox + px) / ppu;
        let h = base + amp * (Math.sin(wx * 0.021 * s + s) * 0.6 + Math.sin(wx * 0.057 + s * 3) * 0.3 + Math.sin(wx * 0.13 + s) * 0.1);
        if (trees) h += Math.abs(Math.sin(wx * 0.9)) * 1.4 + Math.abs(Math.sin(wx * 2.3 + 1)) * 0.8;
        ctx.lineTo(px, (top - h) * ppu);
      }
      ctx.lineTo(st.w + 12, depth); ctx.closePath(); ctx.fillStyle = grad((top - base - amp) * ppu, top * ppu, cols); ctx.fill();
      ctx.clip(); const all = new Path2D(); all.rect(0, 0, st.w + 12, depth); // relief: fainter on the far ranges
      paintRelief(all, 0.04 + 0.07 * s, 0.5 + 0.25 * s, 0, 0);
    });
  }
  const vis = Math.min(depth, bottom - sTop); if (vis <= 0) return;
  const vy = Math.round(vis * res) / res; ctx.drawImage(st.c, 0, 0, st.c.width, Math.round(vis * res), snap(st.ox - off), snap(sTop), st.c.width / res, vy);
  if (sTop + depth < bottom) { ctx.fillStyle = cols[cols.length - 1]; ctx.fillRect(0, sTop + depth - 1, W, bottom - sTop - depth + 1); }
}
function clouds(par, alpha, scale, base) { // cumulus: lit on the sun's side, grey flat bellies; each a cached picture
  const ppu = PPU(), span = 170, left = camX * par + clock.now() * 1.5, c0 = Math.floor(left / span) - 1, c1 = Math.floor((left + viewW()) / span) + 1;
  ctx.globalAlpha = alpha;
  for (let c = c0; c <= c1; c++) {
    const seed = c * 31 + Math.round(par * 100), R = prng(seed); if (R() < 0.4) continue;
    const wx = c * span + R() * 80, wy = base + R() * 22, s = (0.7 + R() * 0.6) * ppu / 6 * scale;
    const x = (wx - left) * ppu, y = H - (wy - Y0()) * ppu;
    if (y < -120 || y > H + 120 || x < -140 * s || x > W + 140 * s) continue;
    const toSun = sunX > x ? 1 : -1;
    const sp = sprite('cl|' + seed + '|' + toSun + '|' + scale, -112, -58, 224, 96, s * PXR, () => {
      ctx.drawImage(cloudPicture(((seed % 6) + 6) % 6, toSun), -112, -58, 224, 96);
    });
    ctx.drawImage(sp.c, snap(x - 112 * s), snap(y - 58 * s), sp.c.width / PXR, sp.c.height / PXR); // 1:1 on the screen's pixels
  }
  ctx.globalAlpha = 1;
}
// Biomes: each land region has its own, in order (campo, deserto, floresta, neve, cânion, then again).
// The sea's far shore already belongs to the next one. Height is the same everywhere; look and plants change.
const BIOMES = [
  { name: 'CAMPO', props: 'grass', cell: 22, field: ['#7d8c4a', '#8f8a50', '#66783e', '#a0935a', '#71823f', '#8a7a44', '#5d6f38'],
    hill: ['#857c68', '#76784e', '#66753e', '#5a6a36'], rim: '#9aa862', strata: 'rgba(60,52,40,0.25)', furrow: 'rgba(40,46,24,0.22)' },
  { name: 'DESERTO', props: 'desert', cell: 30, field: ['#d9bf86', '#cfb277', '#e2c993', '#c9a96c', '#d6b97f'],
    hill: ['#d6b47c', '#cfa86e', '#c49a62', '#b28a56'], rim: '#efd9a4', strata: 'rgba(150,110,60,0.22)', furrow: 'rgba(160,120,70,0.25)' },
  { name: 'FLORESTA', props: 'forest', cell: 11, field: ['#4e6a32', '#56723a', '#44602c', '#5c7a3c', '#4a652f'],
    hill: ['#5e6650', '#3f5a2c', '#38522a', '#2f4624'], rim: '#6f8c45', strata: 'rgba(30,40,20,0.3)', furrow: 'rgba(25,35,15,0.25)' },
  { name: 'NEVE', props: 'snow', cell: 18, field: ['#e9eff3', '#dde6ec', '#f2f5f7', '#d6e0e8'],
    hill: ['#f6f9fb', '#e2e9ef', '#bcc8d3', '#9eacba'], rim: '#ffffff', strata: 'rgba(110,130,150,0.3)', furrow: 'rgba(120,140,160,0.25)' },
  { name: 'CÂNION', props: 'canyon', cell: 28, field: ['#c47a48', '#b86c3e', '#cf8a55', '#a95f36'],
    hill: ['#d89a62', '#c47648', '#ad6038', '#8e4c2e'], rim: '#eab07a', strata: 'rgba(90,40,20,0.4)', furrow: 'rgba(110,50,25,0.25)' },
];
const landIndex = i => i - Math.floor((i + 1) / 3); // how many land regions come before region i (sea is every 3rd from 1)
function regionBiome(r) { return (landIndex(r.type === 'sea' ? r.i + 1 : r.i)) % BIOMES.length; }
function biomeStart(r) { return r.i === 0 ? -1e9 : r.type === 'sea' ? r.x1 + 20 : r.x0 - tune.region_gap / 2; }
function biomeAt(x) { let b = 0; for (const r of state.regions) if (biomeStart(r) <= x) b = regionBiome(r); return b; }
function biomeSpans(x0, x1) { // [from, to, biome] for every biome seen between x0 and x1
  const out = []; let cur = biomeAt(x0), from = x0;
  for (const r of state.regions) { const s = biomeStart(r); if (s > x0 && s < x1) { const b = regionBiome(r); if (b !== cur) { out.push([from, s, cur]); from = s; cur = b; } } }
  out.push([from, x1, cur]); return out;
}
// The land (fields, hills, rock strata, plants and houses) belongs to the world: it is drawn into a strip
// twice the screen wide and copied each frame; the strip is made again when the plane flies past it, or
// when the regions change (a new one is made, or a cleared one clears the plants around its runway).
var landStrip = null;
function landVersion() { let c = 0; for (const r of state.regions) if (r.cleared) c++; return state.regions.length * 1000 + c; }
const landBelow = () => (tune.cam_ground_band + 3) * PPU(); // px of fields below the horizon: more than the camera ever shows
function drawGround(t) {
  const gy = sy(0), ppu = PPU();
  if (sy(tune.terrain_height) > H + 4) return; // up high the ground is out of sight
  const top = tune.terrain_height + 66 * K() / ppu + 1, ver = landVersion() + '|' + tune.cam_ground_band; // world height of the strip's top: the tallest hill and a tree on it
  let st = landStrip;
  if (!st || st.ver !== ver || camX < st.x0 || camX + viewW() > st.x1) {
    const x0 = camX - 4, x1 = x0 + viewW() * 2, w = (x1 - x0) * ppu, h = top * ppu + landBelow();
    st = landStrip = { x0, x1, ver, top, w, h, c: makeCanvas(w * PXR, h * PXR) };
    drawInto(st.c, PXR, 0, 0, () => drawLand(x0, x1, top * ppu, w));
  }
  const dy = snap(sy(st.top)); if (dy >= H) return;
  const sxp = Math.round((camX - st.x0) * ppu * PXR), vis = Math.min(st.c.height, Math.round((H - dy) * PXR));
  ctx.drawImage(st.c, sxp, 0, Math.min(Math.round(W * PXR), st.c.width - sxp), vis, snap(shx), dy, Math.min(W, (st.c.width - sxp) / PXR), vis / PXR);
  // the sea over its stretches: deep water, rolling swell, the sun's glitter, a beach at each coast
  for (const [a, b] of seaSpans(camX - 10, camX + viewW() + 10)) {
    const X0 = sx(a), X1 = sx(b);
    ctx.fillStyle = grad(gy, H, ['#4f8a96', '#2c5f6e', '#173844']); ctx.fillRect(X0, gy - 1, X1 - X0, H - gy + 1);
    ctx.save(); ctx.beginPath(); ctx.rect(X0, gy - 1, X1 - X0, H - gy + 1); ctx.clip();
    for (let row = 0; row < 7; row++) {
      const yy = gy + 4 + row * row * 3 + row * 4, sp = 16 + row * 8, len = 14 + row * 7, off = (t * sp) % (len * 3);
      ctx.strokeStyle = `rgba(225,240,236,${0.5 - row * 0.05})`; ctx.lineWidth = 1 + row * 0.25; ctx.beginPath();
      for (let px = X0 - off + (row % 2) * len; px < X1 + len; px += len * 3) { ctx.moveTo(px, yy); ctx.quadraticCurveTo(px + len / 2, yy - 1.5 - row * 0.3, px + len, yy); }
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 26; i++) { const yy = gy + 2 + i * 3.4, w = (40 - i) * (0.6 + 0.4 * Math.sin(t * 3 + i * 1.7)); ctx.fillStyle = `rgba(255,220,160,${0.32 - i * 0.01})`; ctx.fillRect(sunX - w / 2 + Math.sin(t * 2 + i) * 6, yy, w, 1.4); }
    ctx.restore();
    for (const [ex, dir] of [[X0, 1], [X1, -1]]) {
      ctx.fillStyle = grad(gy, H, ['#d8c494', '#b09a68']); ctx.beginPath(); ctx.moveTo(ex, gy - 2); ctx.lineTo(ex - dir * 8, gy - 2); ctx.lineTo(ex + dir * 26, H); ctx.lineTo(ex - dir * 8, H); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(240,248,244,0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ex + dir * 2, gy); ctx.lineTo(ex + dir * 26, H); ctx.stroke(); // surf line
    }
  }
}
function drawLand(x0, x1, gy, SW) { // the land between world x0 and x1, in a strip: x = (wx - x0) * ppu, the horizon at gy
  const ppu = PPU(), k = K(), X = wx => (wx - x0) * ppu, Y = wy => gy - wy * ppu, Hs = gy + landBelow();
  const prof = [];
  for (let px = -6; px <= SW + 6; px += 6) prof.push([px, Y(ground(x0 + px / ppu))]);
  for (const [sa, sb, bi] of biomeSpans(x0, x1)) {
    const B = BIOMES[bi];
    ctx.save(); ctx.beginPath(); ctx.rect(Math.floor(X(sa)), 0, Math.ceil(X(sb) - X(sa)) + 1, Hs); ctx.clip();
    // rows of fields that come closer to the eye toward the bottom; all the fields of one colour are one
    // shape, filled once, and all the furrows one stroke
    const rows = [[gy, gy + 18, 1.0], [gy + 18, gy + 50, 1.12], [gy + 50, Hs, 1.3]];
    for (const [ya, yb, f] of rows) {
      const cellW = 34 * f, c0 = Math.floor(sa * f / cellW) - 1, c1 = Math.floor(sb * f / cellW) + 1;
      const shapes = B.field.map(() => new Path2D()), fur = new Path2D(), dots = new Path2D(), sl = Math.min(yb - ya, 60) * 0.35;
      for (let c = c0; c <= c1; c++) {
        const R = prng(c * 977 + Math.round(f * 100)), xa = X(c * cellW / f), xb = X((c + 1) * cellW / f);
        const sh = shapes[(R() * B.field.length) | 0];
        sh.moveTo(xa, ya); sh.lineTo(xb + 1, ya); sh.lineTo(xb + 1 - sl, yb); sh.lineTo(xa - sl, yb); sh.closePath();
        const n = 2 + ((R() * 3) | 0); // furrows, ripples or drifts
        for (let i = 1; i <= n; i++) { const yy = ya + (yb - ya) * i / (n + 1); fur.moveTo(xa - sl * i / (n + 1), yy); fur.quadraticCurveTo((xa + xb) / 2 - sl * i / (n + 1), yy + (B.props === 'desert' ? 2 : 0), xb - sl * i / (n + 1), yy); }
        for (let i = 0; i < 3; i++) dots.rect(xa + R() * (xb - xa), ya + R() * (yb - ya), 2 + R() * 3, 1.2);
      }
      shapes.forEach((sh, i) => { ctx.fillStyle = B.field[i]; ctx.fill(sh); });
      ctx.strokeStyle = B.furrow; ctx.lineWidth = 1; ctx.stroke(fur);
      ctx.fillStyle = 'rgba(30,36,18,0.18)'; ctx.fill(dots);
    }
    const field = new Path2D(); field.rect(0, gy, SW, Hs - gy); paintRelief(field, B.props === 'snow' ? 0.22 : 0.34, 0.8, -x0 * ppu % 205, gy);
    ctx.fillStyle = grad(gy, Hs, ['rgba(255,230,180,0.12)', 'rgba(20,24,12,0.35)']); ctx.fillRect(0, gy, SW, Hs - gy);
    ctx.fillStyle = grad(gy, gy + 46, ['rgba(222,206,172,0.5)', 'rgba(222,206,172,0)']); ctx.fillRect(0, gy, SW, 46); // the far fields fade into the haze
    ctx.fillStyle = B.rim; ctx.fillRect(0, gy - 2, SW, 2.5); ctx.fillStyle = 'rgba(40,46,24,0.4)'; ctx.fillRect(0, gy + 0.5, SW, 1.5);
    // the hills: a profile the tanks climb, with rock strata drawn only where the hill stands above them
    const hill = new Path2D(); hill.moveTo(-6, gy + 1); for (const [px, py] of prof) hill.lineTo(px, py); hill.lineTo(SW + 6, gy + 1); hill.closePath();
    ctx.fillStyle = grad(Y(tune.terrain_height), gy, B.hill); ctx.fill(hill);
    paintRelief(hill, B.props === 'snow' ? 0.28 : 0.42, 0.55, 0, 0);
    const strata = new Path2D();
    for (let h = 4; h < tune.terrain_height; h += 4.5) {
      const yh = Y(h); let pen = false;
      for (const [px, py] of prof) { const y = yh + Math.sin((x0 + px / ppu) * 0.3 + h) * 3; if (py < y - 1.5) { pen ? strata.lineTo(px, y) : strata.moveTo(px, y); pen = true; } else pen = false; }
    }
    ctx.strokeStyle = B.strata; ctx.lineWidth = 2; ctx.stroke(strata);
    ctx.strokeStyle = B.rim; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); prof.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
    ctx.strokeStyle = 'rgba(40,46,24,0.4)'; ctx.lineWidth = 1.5; ctx.beginPath(); prof.forEach(([px, py], i) => (i ? ctx.lineTo(px, py + 2.5) : ctx.moveTo(px, py + 2.5))); ctx.stroke();
    // plants, rocks and houses of this biome, a cell at a time; the low sun throws their shadows left
    const cell = B.cell, c0 = Math.floor(sa / cell) - 1, c1 = Math.floor(sb / cell) + 1;
    for (let c = c0; c <= c1; c++) {
      const R = prng(c * 7919 + 1013 + bi * 31), wx = c * cell + R() * cell;
      if (wx < sa - 15 || wx > sb + 15 || terrainType(wx) === 'sea' || nearBase(wx)) continue;
      let kind = R(); if (kind >= 0.68 && Math.abs(slope(wx)) > 0.35) kind = 0.3; // no houses on steep slopes
      ctx.save(); ctx.translate(X(wx), Y(ground(wx)) + 1); ctx.scale(k, k); drawProp(B, kind, R); ctx.restore();
    }
    ctx.restore();
  }
}
function drawProp(B, kind, R) { // one plant, rock or house of a biome, standing at (0, 0), with its shadow
  ctx.fillStyle = 'rgba(20,24,12,0.3)'; ctx.beginPath(); ctx.ellipse(-9, 0.5, 13, 1.8, 0, 0, 7); ctx.fill();
  if (B.props !== 'grass') drawBiomeProp(B.props, kind, R);
  else if (kind < 0.42) { // round tree: dark underside, lit crown
    const s = 0.8 + R() * 0.6; ctx.fillStyle = grad(-10 * s, 0, ['#5a4630', '#3a2c1e']); ctx.fillRect(-1.5 * s, -10 * s, 3 * s, 10 * s);
    const blobs = [[0, -16, 10, 8], [-7, -13, 7, 6], [7, -13, 7, 6], [-3, -21, 7, 6], [4, -20, 6, 5]];
    for (const [bx, by, rx, ry] of blobs) {
      const g = ctx.createRadialGradient((bx + 3) * s, (by - 3) * s, 1, bx * s, by * s, rx * s);
      g.addColorStop(0, '#7a9450'); g.addColorStop(0.55, '#4c6634'); g.addColorStop(1, '#2c3d20');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(bx * s, by * s, rx * s, ry * s, 0, 0, 7); ctx.fill();
    }
  } else if (kind < 0.68) { // poplar
    const s = 0.8 + R() * 0.5; ctx.fillStyle = '#3a2c1e'; ctx.fillRect(-1 * s, -6 * s, 2 * s, 6 * s);
    const g = ctx.createLinearGradient(-5 * s, 0, 5 * s, 0); g.addColorStop(0, '#2e4222'); g.addColorStop(0.7, '#56723c'); g.addColorStop(1, '#3f5a2f');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -20 * s, 5 * s, 16 * s, 0, 0, 7); ctx.fill();
  } else if (kind < 0.84) { // farmhouse: lit gable, shaded side, tiled roof
    poly([[-12, 0], [-12, -12], [4, -12], [4, 0]], '#bfb08e', 'rgba(15,18,10,0.6)', 0.8);
    poly([[4, 0], [4, -12], [12, -12], [12, 0]], '#e0d3b0', 'rgba(15,18,10,0.6)', 0.8);
    poly([[-14, -12], [-4, -22], [6, -12]], grad(-22, -12, ['#b45a3a', '#7a3624']), 'rgba(15,18,10,0.6)', 0.8);
    poly([[-4, -22], [10, -22], [14, -12], [6, -12]], grad(-22, -12, ['#c86a44', '#8a3e28']), 'rgba(15,18,10,0.6)', 0.8);
    ctx.fillStyle = '#3a3226'; ctx.fillRect(-8, -9, 3, 3.5); ctx.fillRect(6, -8, 3.5, 8); ctx.fillStyle = '#e8c87a'; ctx.fillRect(-7.6, -8.6, 2.2, 2.6);
    ctx.fillStyle = '#5a4a3a'; ctx.fillRect(7, -26, 2.5, 6);
  } else { // fence and hay
    ctx.strokeStyle = '#6b5a40'; ctx.lineWidth = 1.4; ctx.beginPath();
    for (let i = 0; i < 5; i++) { ctx.moveTo(-16 + i * 8, 0); ctx.lineTo(-16 + i * 8, -6); } ctx.moveTo(-17, -4); ctx.lineTo(17, -4); ctx.moveTo(-17, -1.5); ctx.lineTo(17, -1.5); ctx.stroke();
    ell(22, -3, 4, 3, grad(-6, 0, ['#d8c070', '#9a8240']), 'rgba(15,18,10,0.5)', 0.8);
  }
}
function drawPine(s, dark, light, snow) { // a conifer: stacked tiers, lit on the right
  ctx.fillStyle = '#3a2c1e'; ctx.fillRect(-1.2 * s, -5 * s, 2.4 * s, 5 * s);
  for (let i = 0; i < 4; i++) {
    const y = -5 * s - i * 7 * s, w = (10 - i * 2) * s, h = 11 * s;
    const g = ctx.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, dark); g.addColorStop(0.65, light); g.addColorStop(1, dark);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w, y); ctx.lineTo(0, y - h); ctx.lineTo(w, y); ctx.closePath(); ctx.fill();
    if (snow) { ctx.fillStyle = '#f6f9fb'; ctx.beginPath(); ctx.moveTo(-w * 0.55, y - h * 0.45); ctx.lineTo(0, y - h); ctx.lineTo(w * 0.55, y - h * 0.45); ctx.quadraticCurveTo(0, y - h * 0.3, -w * 0.55, y - h * 0.45); ctx.fill(); }
  }
}
function drawRocks(R, c1, c2) { for (let i = 0; i < 3; i++) { const x = (R() - 0.5) * 16, r = 3 + R() * 4; ell(x, -r * 0.6, r * 1.3, r, grad(-r * 1.6, 0, [c1, c2]), 'rgba(15,18,10,0.5)', 0.8); } }
function drawBiomeProp(kind, v, R) {
  const s = 0.8 + R() * 0.6, line = 'rgba(15,18,10,0.6)';
  if (kind === 'desert') {
    if (v < 0.35) { // date palm: a curved trunk, drooping fronds
      ctx.strokeStyle = '#7a5a36'; ctx.lineWidth = 2.4 * s; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(4 * s, -14 * s, 2 * s, -28 * s); ctx.stroke();
      ctx.strokeStyle = '#4f6a2c'; ctx.lineWidth = 2 * s;
      for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(2 * s, -28 * s); ctx.quadraticCurveTo(2 * s + Math.cos(a) * 9 * s, -32 * s + Math.sin(a) * 6 * s, 2 * s + Math.cos(a) * 14 * s, -24 * s + Math.abs(Math.cos(a)) * 4 * s); ctx.stroke(); }
    } else if (v < 0.55) { // dry scrub
      ctx.strokeStyle = '#7d6a44'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let i = 0; i < 7; i++) { ctx.moveTo(0, 0); ctx.lineTo((i - 3) * 2.4 * s, -(4 + R() * 5) * s); } ctx.stroke();
    } else if (v < 0.75) drawRocks(R, '#d9b886', '#a2804e');
    else { // adobe house with a flat roof
      poly([[-12, 0], [-12, -11], [12, -11], [12, 0]], grad(-11, 0, ['#e2c99a', '#c4a676']), line, 0.8);
      ctx.fillStyle = '#d6bb88'; ctx.fillRect(-13.5, -13, 27, 2.4); ctx.fillStyle = '#5a4630'; ctx.fillRect(-6, -8, 3.5, 3.5); ctx.fillRect(4, -7, 4, 7);
      ctx.fillStyle = '#7a5a36'; for (let i = 0; i < 4; i++) ctx.fillRect(-11 + i * 6.5, -12, 1.2, 1.2);
    }
  } else if (kind === 'forest') {
    if (v < 0.86) drawPine(s * 1.15, '#1f3420', '#3f6234', false);
    else { // log cabin
      poly([[-11, 0], [-11, -10], [11, -10], [11, 0]], '#7a5636', line, 0.8);
      ctx.strokeStyle = 'rgba(40,26,14,0.6)'; ctx.lineWidth = 0.7; ctx.beginPath(); for (let y = -8; y < 0; y += 2.2) { ctx.moveTo(-11, y); ctx.lineTo(11, y); } ctx.stroke();
      poly([[-13, -10], [0, -19], [13, -10]], grad(-19, -10, ['#5a4a3a', '#3a2e22']), line, 0.8); ctx.fillStyle = '#e8c87a'; ctx.fillRect(-5, -7, 3, 3);
    }
  } else if (kind === 'snow') {
    if (v < 0.7) drawPine(s, '#24382c', '#46624a', true);
    else if (v < 0.84) { drawRocks(R, '#c8d0d8', '#7c8894'); ctx.fillStyle = '#f6f9fb'; ctx.fillRect(-10, -9, 20, 1.6); }
    else { // a house under snow, smoke from the chimney
      poly([[-12, 0], [-12, -11], [12, -11], [12, 0]], '#9a7a5a', line, 0.8);
      poly([[-14, -11], [0, -21], [14, -11]], '#f6f9fb', line, 0.8); ctx.fillStyle = '#e8c87a'; ctx.fillRect(-6, -8, 3.5, 3.5); ctx.fillStyle = '#5a4a3a'; ctx.fillRect(6, -23, 2.5, 7);
    }
  } else if (kind === 'canyon') {
    if (v < 0.4) { // a rock pillar, banded
      const h = (14 + R() * 16) * s, w = (5 + R() * 4) * s;
      poly([[-w, 0], [-w * 0.8, -h], [w * 0.7, -h - 2], [w, 0]], grad(-h, 0, ['#e0a070', '#a95f36']), line, 0.8);
      ctx.strokeStyle = 'rgba(90,40,20,0.4)'; ctx.lineWidth = 1; ctx.beginPath(); for (let y = -4; y > -h; y -= 4) { ctx.moveTo(-w * 0.9, y); ctx.lineTo(w * 0.9, y); } ctx.stroke();
    } else if (v < 0.65) { // a dead tree
      ctx.strokeStyle = '#5a4030'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -16 * s); ctx.moveTo(0, -10 * s); ctx.lineTo(-6 * s, -17 * s); ctx.moveTo(0, -13 * s); ctx.lineTo(5 * s, -19 * s); ctx.stroke();
    } else if (v < 0.85) { // cactus
      ctx.fillStyle = '#5d7a3c'; ctx.fillRect(-1.8 * s, -18 * s, 3.6 * s, 18 * s); ctx.fillRect(-7 * s, -12 * s, 2.8 * s, 7 * s); ctx.fillRect(-7 * s, -6 * s, 6 * s, 2.4 * s); ctx.fillRect(4.2 * s, -15 * s, 2.8 * s, 6 * s); ctx.fillRect(1 * s, -10 * s, 6 * s, 2.4 * s);
    } else drawRocks(R, '#d08a56', '#8e4c2e');
  }
}
function nearBase(x) { for (const r of state.regions) if (r.cleared && Math.abs(x - r.bx) < 40) return true; return false; }

// ---- Effects: fire, smoke, dust, splashes ------------------------------------------------
const particles = [];
// kind: undefined (smoke, dust, water: a soft puff), 'fire' (glows, cools from white to red),
// 'spark' (a hot streak along its path) or 'ring' (a shock wave). Particles with grav fall as hard bits.
function puff(x, y, vx, vy, size, grow, life, color, op = 0.9, grav = 0, kind) {
  if (particles.length > (CHEAP ? 90 : [420, 300, 200, 140][qLevel])) particles.shift();
  particles.push({ x, y, vx, vy, size, grow, life, max: life, color, op, grav, kind });
}
function explode(x, y, big) {
  const n = big ? 12 : 7, s = big ? 2 : 1.2;
  puff(x, y, 0, 0, s * 2.5, s * 7, 0.22, '#fff6d8', 1, 0, 'fire');                       // the flash
  puff(x, y, 0, 0, s * 1.5, s * 16, 0.4, '#fff0d0', 0.55, 0, 'ring');                    // the shock wave
  for (let i = 0; i < n; i++) { const a = fx() * 6.283, v = (4 + fx() * 10) * s; puff(x, y, Math.cos(a) * v, Math.sin(a) * v + 3, s * (1.2 + fx()), s * 3, 0.4 + fx() * 0.35, '#ffb020', 1, 0, 'fire'); }
  for (let i = 0; i < n * 1.5; i++) { const a = fx() * 6.283, v = (2 + fx() * 4) * s; puff(x + (fx() - 0.5) * s * 2, y + 1, Math.cos(a) * v, Math.abs(Math.sin(a) * v) + 4, s * 1.6, s * 5, 1.6 + fx() * 1.6, ['#2e2b27', '#45403a', '#5c574e'][(fx() * 3) | 0], 0.7); }
  for (let i = 0; i < (big ? 6 : 3); i++) puff(x, y, (fx() - 0.5) * 30, 10 + fx() * 18, 0.6, 0, 0.9, '#2a2620', 1, 40); // debris
  for (let i = 0; i < (big ? 10 : 6); i++) { const a = fx() * 6.283, v = 14 + fx() * 22; puff(x, y, Math.cos(a) * v, Math.sin(a) * v + 8, 0.3, 0, 0.4 + fx() * 0.4, '#ffd070', 1, 30, 'spark'); }
  shake = Math.max(shake, big ? 0.9 : 0.45);
  sfx.boom(big);
}
// A soft round puff of one colour, drawn once on a small canvas and reused, so smoke has no hard edge.
const SPRITES = new Map();
function softSprite(color) {
  let c = SPRITES.get(color); if (c) return c;
  c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const n = parseInt(color.slice(1), 16), rgb = `${n >> 16},${(n >> 8) & 255},${n & 255}`;
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(0.4, `rgba(${rgb},0.85)`); r.addColorStop(0.75, `rgba(${rgb},0.3)`); r.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); SPRITES.set(color, c); return c;
}
const FIRE = ['#fff6d8', '#ffd060', '#ff9a28', '#e0521a', '#8a2a12']; // a fire particle cools along this list
function splash(x) { for (let i = 0; i < 10; i++) puff(x + (fx() - 0.5) * 4, 0.5, (fx() - 0.5) * 10, 12 + fx() * 16, 1, 1, 0.9, '#e8f2f0', 0.9, 35); sfx.splash(); }
function dust(x) { for (let i = 0; i < 6; i++) puff(x + (fx() - 0.5) * 4, ground(x) + 0.5, (fx() - 0.5) * 12, 4 + fx() * 8, 1.2, 2.5, 0.8, '#8b7a58', 0.7, 6); }
function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]; p.life -= dt;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    p.vy -= p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.96; if (!p.grav) p.vy *= 0.96;
  }
}
// Looks only, never gameplay: smoke from damaged planes, the player's contrail up high.
const trail = [];
function ambientFx(dt) {
  const p = state.p, ca = Math.cos(p.a), sa = Math.sin(p.a);
  if (p.alive && state.hull < hullMax() * tune.smoke_hull && fx() < 0.5) puff(p.x - ca * 2, p.y - sa * 2, -ca * 3, 1.5, 0.8, 2.6, 1.3, '#3a3631', 0.55); // you are hit: a smoke trail
  for (const e of state.enemies) {
    if (!AIR[e.kind] || e.dead) continue;
    if (e.hp0 === undefined) e.hp0 = e.hp;
    if (e.hp < e.hp0 && fx() < 0.45) puff(e.x - Math.cos(e.a) * 3, e.y, 0, 1.5, 0.8, 2.6, 1.2, '#3a3631', 0.55);
  }
  // contrail: above the contrail height the engine leaves a white line that spreads and fades
  if (p.alive && p.y * tune.ft_per_unit > tune.contrail_ft) trail.push({ x: p.x - ca * 5, y: p.y - sa * 5, t: clock.now() });
  while (trail.length && (trail.length > 150 || clock.now() - trail[0].t > 2.5)) trail.shift();
}
function drawTrail() {
  if (trail.length < 2) return;
  const now = clock.now(), ppu = PPU(), N = 6, groups = Array.from({ length: N }, () => new Path2D()); ctx.lineCap = 'round';
  for (let i = 1; i < trail.length; i++) { // in six age steps, one stroke each: older is wider and fainter
    const a = trail[i - 1], b = trail[i], age = Math.min(0.999, (now - b.t) / 2.5);
    if (Math.hypot(b.x - a.x, b.y - a.y) > 8) continue; // a respawn or a jump: no line across the sky
    const g = groups[(age * N) | 0]; g.moveTo(sx(a.x), sy(a.y)); g.lineTo(sx(b.x), sy(b.y));
  }
  groups.forEach((g, k) => { const age = (k + 0.5) / N; ctx.strokeStyle = `rgba(246,248,250,${0.55 * (1 - age)})`; ctx.lineWidth = (0.4 + age * 1.6) * ppu; ctx.stroke(g); });
  ctx.lineCap = 'butt';
}
// The finishing pass over the world: warm light from the sun's side, cool on the other,
// a dark vignette and a fine film grain, so the scene reads as one lit photograph.
let grainPat = null;
function drawGrade() {
  if (qLevel > 1) return; // on a slow phone the finishing pass goes first
  if (!gradeC) { // made once per screen size, at full resolution: copied 1:1 it is cheaper than scaled up
    gradeC = makeCanvas(W * PXR, H * PXR);
    drawInto(gradeC, PXR, 0, 0, () => {
      let g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(30,50,84,0.12)'); g.addColorStop(0.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(255,186,110,0.1)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.42, W / 2, H / 2, Math.max(W, H) * 0.72);
      g.addColorStop(0, 'rgba(8,10,6,0)'); g.addColorStop(1, 'rgba(8,10,6,0.42)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    });
  }
  ctx.drawImage(gradeC, 0, 0, W, H);
  if (CHEAP || qLevel > 0) return; // the grain only at full quality
  if (!grainPat) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const gc = c.getContext('2d'), img = gc.createImageData(128, 128), R = prng(4242);
    for (let i = 0; i < img.data.length; i += 4) { const v = R() < 0.5 ? 0 : 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = (R() * 255) | 0; }
    gc.putImageData(img, 0, 0); grainPat = ctx.createPattern(c, 'repeat');
  }
  const f = Math.floor(clock.now() * 24); ctx.save(); ctx.globalAlpha = 0.045; ctx.translate((f * 37) % 128, (f * 71) % 128);
  ctx.fillStyle = grainPat; ctx.fillRect(-128, -128, W + 256, H + 256); ctx.restore();
}
function drawParticles() {
  const ppu = PPU();
  for (const p of particles) {
    const k = 1 - p.life / p.max, x = sx(p.x), y = sy(p.y), r = Math.max(0.5, (p.size + p.grow * k) * ppu * 0.5);
    if (p.kind === 'ring') { // a pale ring that races out and fades
      ctx.globalAlpha = p.op * (1 - k) * (1 - k); ctx.strokeStyle = p.color; ctx.lineWidth = 1 + 3 * (1 - k);
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); continue;
    }
    if (p.kind === 'spark') {
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1 - k; ctx.strokeStyle = p.color; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - p.vx * 0.03 * ppu, y + p.vy * 0.03 * ppu); ctx.stroke();
      ctx.globalCompositeOperation = 'source-over'; continue;
    }
    if (p.grav && !p.kind) { // falling bits: debris and spray stay hard and small
      ctx.globalAlpha = p.op * (1 - k); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); continue;
    }
    if (p.kind === 'fire') {
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = p.op * (1 - k * k);
      const col = p.color === '#ffb020' ? FIRE[Math.min(FIRE.length - 1, (k * FIRE.length) | 0)] : p.color;
      ctx.drawImage(softSprite(col), x - r * 1.6, y - r * 1.6, r * 3.2, r * 3.2);
      ctx.globalCompositeOperation = 'source-over'; continue;
    }
    ctx.globalAlpha = p.op * (1 - k) * Math.min(1, k * 6 + 0.4); // smoke swells in, then thins out
    ctx.drawImage(softSprite(p.color), x - r * 1.5, y - r * 1.5, r * 3, r * 3);
    if (!CHEAP && qLevel === 0 && r > 4) { ctx.globalAlpha *= 0.3; ctx.drawImage(softSprite('#f4d8a8'), x - r * 0.9 + r * 0.35, y - r * 1.25, r * 1.8, r * 1.8); } // sunlit top
  }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}

// ---- Entities, regions --------------------------------------------------------------
let nextId = 1;
const AIR = { fighter: 1, bomber: 1 };
const HALF = { fighter: [5, 2.5], bomber: [10.5, 3.5], flak: [4, 3.2], tank: [4.4, 3.6], ship: [13, 5] }; // half width, half height (ground: full height)
const SCORE = { fighter: 'score_fighter', bomber: 'score_bomber', flak: 'score_flak', tank: 'score_tank', ship: 'score_ship' };
const NAMES = { player: 'Seu caça', fighter: 'Caça inimigo', bomber: 'Bombardeiro', flak: 'Bateria de flak', tank: 'Tanque', ship: 'Navio de escolta' };
const REGION_TYPES = ['land', 'sea', 'defense'];
const REGION_LABEL = { land: 'TERRA', sea: 'MAR · COMBOIO', defense: 'DEFESA DA BASE' };
const regionLabel = r => r.type === 'sea' ? REGION_LABEL.sea : r.type === 'land' ? BIOMES[regionBiome(r)].name : REGION_LABEL.defense + ' · ' + BIOMES[regionBiome(r)].name;
let scene, state;

function makeRegion(i, x0) {
  const x1 = x0 + tune.region_width;
  return { i, type: REGION_TYPES[i % 3], x0, x1, bx: x1 + tune.base_gap, kills: 0, active: false, cleared: false, refueled: false };
}
function ensureRegions(upTo) {
  while (state.regions.length <= upTo) {
    const prev = state.regions[state.regions.length - 1];
    state.regions.push(makeRegion(state.regions.length, prev ? prev.bx + tune.region_gap : 0));
  }
}
function reset(fromSave) {
  seed = Number(params.get('seed')) || CONFIG.seed;
  fx = prng(777); particles.length = 0; trail.length = 0;
  // state.gained: what this run gained or learned, the high the ending shows.
  state = {
    t: 0, score: 0, gained: '', kills: 0, lives: tune.lives, hull: tune.hull_max, fuel: tune.fuel_max,
    p: { x: 30, y: 40, a: 0, vx: tune.player_speed, vy: 0, speed: tune.player_speed, flip: 1, rollT: 0, rollCd: 0, invuln: 1.5, alive: true, respawnT: 0, gunCd: 0, bombCd: 0, groundCd: 0, refueling: false, landT: 0, auto: false, gear: false, gearT: 0 },
    enemies: [], bullets: [], shots: [], bombs: [], shells: [], craters: [],
    regions: [], ri: 0, phase: 'fight', leftWall: 0, rightLock: 0, spawnT: 0.5,
    banner: null, hint: '', hintT: 0, popups: [], hitFlash: 0, lowFuelWarned: false, fightersWarned: false,
    best: loadBest(), newBest: false, escaped: 0, cleared: 0,
    // wlvl: the highest weapon level unlocked; gunL and bombL: what the player chose in the hangar.
    // ?wlvl= and ?planes= are check-only hooks that start with more unlocked.
    // Unlocks are kept on the phone (loadUnlocks): a new game after a game over keeps them.
    wlvl: Math.min(tune.weapon_level_max, Math.max(Number(params.get('wlvl')) || 1, loadUnlocks().wlvl)),
    planes: Math.min(PLANES.length, Math.max(Number(params.get('planes')) || 1, loadUnlocks().planes)), plane: 0, fresh: null, hsel: { row: 0 },
    lockId: -1, lockT: 0, aimA: null,
  };
  const u = loadUnlocks(); state.gunL = Math.min(u.gunL || 1, gunsOpen()); state.bombL = Math.min(u.bombL || 1, bombsOpen()); state.plane = Math.min(u.plane || 0, state.planes - 1);
  let start = 0;
  if (fromSave) { // carry on from the last base reached: its next region, with what was earned
    const sv = loadSave();
    if (sv) {
      start = sv.ri; Object.assign(state, { score: sv.score, kills: sv.kills, cleared: sv.cleared, plane: sv.plane, gunL: sv.gunL, bombL: sv.bombL, t: 60 });
      state.wlvl = Math.max(state.wlvl, sv.wlvl); state.planes = Math.max(state.planes, sv.planes);
    }
  }
  state.hull = hullMax(); state.p.speed = state.p.vx = cruise();
  ensureRegions(start + 2);
  for (let i = 0; i < start; i++) Object.assign(state.regions[i], { cleared: true, refueled: true });
  const r0 = state.regions[start];
  camX = r0.x0; camY = -tune.cam_ground_band; state.leftWall = r0.x0; state.rightLock = r0.x1; state.p.x = r0.x0 + 30;
  activateRegion(r0);
  banner(`ABATA ${killsNeeded(r0)} INIMIGOS`, '#ffe08a', 2.6, `Região ${r0.i + 1} · ` + regionLabel(r0) + (start ? ' · jogo salvo' : ''));
}
// The saved game: written at every base (and on leaving a hangar), read by CONTINUAR on the title.
// Unlocks (weapon level, planes) and the last loadout are kept apart and outlive a game over.
const SAVE_KEY = 'ceu-de-fogo-save', UNLOCK_KEY = 'ceu-de-fogo-unlocks';
function loadSave() { try { const v = JSON.parse(localStorage.getItem(SAVE_KEY)); return v && v.v === 1 ? v : null; } catch (_) { return null; } }
function loadUnlocks() { try { return JSON.parse(localStorage.getItem(UNLOCK_KEY)) || { wlvl: 1, planes: 1 }; } catch (_) { return { wlvl: 1, planes: 1 }; } }
function saveGame(nextRi) {
  const sv = { v: 1, ri: nextRi, score: state.score, kills: state.kills, cleared: state.cleared, wlvl: state.wlvl, planes: state.planes, plane: state.plane, gunL: state.gunL, bombL: state.bombL };
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(sv));
    localStorage.setItem(UNLOCK_KEY, JSON.stringify({ wlvl: state.wlvl, planes: state.planes, plane: state.plane, gunL: state.gunL, bombL: state.bombL }));
  } catch (_) {}
  savedT = 2.2; events.push({ type: 'save', ri: nextRi });
}
function dropSave() { try { localStorage.removeItem(SAVE_KEY); } catch (_) {} }
let savedT = 0; // seconds the "JOGO SALVO" tag still shows
function loadBest() { try { return JSON.parse(localStorage.getItem('ceu-de-fogo-best')) || { score: 0, kills: 0 }; } catch (_) { return { score: 0, kills: 0 }; } }
function saveBest() { try { localStorage.setItem('ceu-de-fogo-best', JSON.stringify(state.best)); } catch (_) {} }
function banner(t, color = '#fff', dur = 2.2, sub = '') { state.banner = { t, color, dur, life: dur, sub }; }
function popup(x, y, t, color = '#ffe08a') { state.popups.push({ x, y, t, color, life: 1.1 }); }
const tier = () => state.ri;
const fireMult = () => 1 + tier() * tune.tier_fire_bonus;

function activateRegion(r) {
  r.active = true; state.phase = 'fight'; state.ri = r.i; state.rightLock = r.x1;
  ensureRegions(r.i + 2);
  const first = r.i === 0 ? ['flak', 'tank', 'tank', 'flak'] : [];
  const n = targetAlive();
  for (let i = 0; i < n; i++) spawn(r, first[i] || pickKind(r));
  state.spawnT = tune.spawn_interval;
  if (r.i > 0) banner(`REGIÃO ${r.i + 1}`, '#ffe08a', 2.2, regionLabel(r) + ' · abata ' + killsNeeded(r));
  if (fighterShare(r) > 0 && !state.fightersWarned) { state.fightersWarned = true; banner('CAÇAS INIMIGOS!', '#ff8a5c', 2.6, 'A partir de agora eles vêm atrás de você'); }
  events.push({ type: 'region', i: r.i, kind: r.type });
}
const killsNeeded = r => Math.min(tune.kills_max, tune.kills_start + r.i * tune.kills_step); // 3, 4, 5 ... then always 10
function targetAlive() { return Math.min(tune.enemies_max, tune.enemies_start + Math.floor(tier() * tune.enemies_per_tier)); }
function fighterShare(r) { // enemy fighters only arrive in later regions, and more of them each region after
  const k = r.i + 2 - tune.fighter_from_region;
  return k > 0 ? Math.min(tune.fighter_share_max, tune.fighter_share_step * k) : 0;
}
function pickKind(r) {
  if (rng() < fighterShare(r)) return 'fighter';
  const v = rng();
  if (r.type === 'land') return v < 0.5 ? 'flak' : 'tank';
  if (r.type === 'sea') return 'ship';
  return 'bomber';
}
function spawn(r, kind) {
  const e = { id: nextId++, kind, ri: r.i, x: 0, y: 0, a: Math.PI, hp: 1, cd: 2 + rng() * 2, burst: 0, burstT: 0, retreat: false, dead: false, vy: 0, hitT: 0, turnT: 0, aim: -Math.PI / 2, mh: 0, ph: rng() * 6 };
  const right = camX + viewW();
  if (kind === 'fighter') {
    e.hp = tune.fighter_hp + Math.floor(tier() / 2);
    e.x = Math.min(r.x1 + 30, right + 15); e.y = Math.max(ground(e.x) + 18, Math.min(maxAlt() - 8, state.p.y + (rng() - 0.5) * 30)); e.a = Math.PI + (rng() - 0.5) * 0.4;
  } else if (kind === 'bomber') {
    e.hp = tune.bomber_hp + tier(); e.x = Math.max(right + 20, r.x0 + 60); e.y = 36 + rng() * 18; e.a = Math.PI; e.base = e.y;
  } else {
    e.hp = kind === 'flak' ? tune.flak_hp : kind === 'tank' ? tune.tank_hp : tune.ship_hp;
    for (let k = 0; k < 16; k++) {
      e.x = r.x0 + 25 + rng() * (r.x1 - r.x0 - 50);
      if (Math.abs(e.x - state.p.x) > 55 && !state.enemies.some(o => !AIR[o.kind] && Math.abs(o.x - e.x) < (kind === 'ship' || o.kind === 'ship' ? 40 : 24))) break;
    }
    e.a = rng() < 0.5 ? 0 : Math.PI; e.mh = e.a; e.y = ground(e.x);
  }
  if (AIR[e.kind]) { // a new plane comes in clear of the others: step it up or down until it is
    const y0 = e.y, stepY = HALF[e.kind][1] * 2 + tune.air_gap + 4;
    for (let k = 1; k < 14 && state.enemies.some(o => AIR[o.kind] && !o.dead && (({ ox, oy }) => ox > 0 && oy > 0)(airOverlap(e, o))); k++) {
      e.y = y0 + Math.ceil(k / 2) * stepY * (k % 2 ? 1 : -1);
      e.y = Math.max(ground(e.x) + 14, Math.min(maxAlt() - 6, e.y));
    }
    e.base = e.y;
  }
  state.enemies.push(e);
  return e;
}
function killEnemy(e) {
  if (e.dead) return;
  e.dead = true;
  const pts = Math.round(tune[SCORE[e.kind]] * (1 + tier() * 0.1));
  state.score += pts; state.kills++; popup(e.x, e.y + 8, '+' + pts);
  events.push({ type: 'kill', kind: e.kind });
  const r = state.regions[e.ri];
  if (r && r.active && !r.cleared && state.phase === 'fight') { r.kills++; if (r.kills >= killsNeeded(r)) clearRegion(r); }
  if (AIR[e.kind]) { explode(e.x, e.y, false); e.vy = 0; }
  else {
    explode(e.x, e.y + 3, true);
    if (e.kind === 'ship') splash(e.x); else state.craters.push({ x: e.x, w: e.kind === 'flak' ? 9 : 8, smoke: 5 });
    state.enemies.splice(state.enemies.indexOf(e), 1);
  }
}
function clearRegion(r) {
  r.cleared = true; state.phase = 'toBase'; state.rightLock = r.bx + 45;
  for (const e of state.enemies) e.retreat = true;
  state.shots.forEach(s => { s.life = Math.min(s.life, 0.15); }); state.shells.length = 0;
  banner('REGIÃO LIMPA!', '#9be37a', 2.6, isHangar(r) ? 'Base com HANGAR: chegue perto e o avião pousa sozinho →' : 'Voe baixo sobre a pista aliada para reabastecer →');
  sfx.good(); events.push({ type: 'cleared', i: r.i });
}

// ---- Player --------------------------------------------------------------------------
function angDiff(a, b) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; }
function turnToward(a, want, maxStep) { const d = angDiff(a, want); return a + Math.max(-maxStep, Math.min(maxStep, d)); }
function overRunway(x) { const r = state.regions[state.ri]; return r && r.cleared && Math.abs(x - r.bx) < 30; }
function updatePlayer(dt, inp) {
  const p = state.p;
  if (!p.alive) {
    p.respawnT -= dt;
    if (p.respawnT <= 0) {
      if (state.lives <= 0) { endRun(); return; }
      const rx = Math.max(state.leftWall, camX) + 25;
      Object.assign(p, { alive: true, x: rx, y: Math.max(40, ground(rx) + 14), a: 0, speed: cruise(), invuln: tune.invuln_time, rollT: 0, flip: 1, landT: 0, auto: false, gear: false });
      state.hull = hullMax(); state.fuel = tune.fuel_max; state.lowFuelWarned = false;
      state.shots.length = 0; state.shells.length = 0;
    }
    return;
  }
  if (p.landT > 0) { // landed at a hangar: roll out along the runway, then the hangar opens
    p.landT -= dt; p.y = 3; p.a = Math.cos(p.a) >= 0 ? 0 : Math.PI; p.rollT = 0;
    p.speed = Math.max(0, p.speed - p.speed * 2.2 * dt);
    p.vx = Math.cos(p.a) * p.speed; p.vy = 0; p.x = Math.min(state.rightLock - 8, p.x + p.vx * dt);
    p.flip += ((Math.cos(p.a) >= 0 ? 1 : -1) - p.flip) * Math.min(1, dt * 7);
    state.fuel = tune.fuel_max; state.hull = hullMax();
    if (p.landT <= 0) { refueled(state.regions[state.ri]); openHangar(); }
    return;
  }
  p.invuln = Math.max(0, p.invuln - dt); p.rollCd = Math.max(0, p.rollCd - dt); p.groundCd = Math.max(0, p.groundCd - dt);
  if (p.gearT > 0) { p.gearT -= dt; if (p.gearT <= 0) p.gear = false; } // after take-off the gear folds away
  // Near a hangar the gear comes down and the autopilot lands the plane: no input until the hangar.
  const hr = state.regions[state.ri];
  if (!p.auto && state.phase === 'toBase' && isHangar(hr) && p.x > hr.bx - tune.land_auto_range && p.x < hr.bx + 40) {
    p.auto = true; p.gear = true; p.gearT = 0; p.rollT = 0; flick = null;
    banner('TREM DE POUSO BAIXADO', '#9be37a', 2.2, 'Pouso automático no hangar'); sfx.good(); events.push({ type: 'approach', i: hr.i });
  }
  if (p.auto) { // aim at a touchdown point on the runway, never climbing, never steeper than a glide
    const tx = Math.max(hr.bx - 18, p.x + 10);
    p.a = turnToward(p.a, Math.max(-0.9, Math.min(0.1, Math.atan2(3 - p.y, tx - p.x))), tune.land_auto_turn * dt);
    inp = { jx: 0, jy: 0, mag: 0, fire: false, bomb: false, roll: false };
  }
  // Steering: point the stick; the nose follows. Let go and it keeps flying that way until you change it.
  // A short push turns slowly, for fine aim; a full push turns hard. The thumb's shake is smoothed out
  // (stick_smooth), and the nose eases into the direction instead of snapping past it.
  const want = Math.atan2(-inp.jy, inp.jx), dz = tune.stick_deadzone;
  if (inp.mag > dz && !p.auto) {
    state.aimA = state.aimA == null ? want : state.aimA + angDiff(state.aimA, want) * Math.min(1, tune.stick_smooth * dt);
    const push = Math.min(1, (inp.mag - dz) / (1 - dz)), fine = tune.stick_fine + (1 - tune.stick_fine) * push * push;
    const ease = Math.min(1, 0.3 + Math.abs(angDiff(p.a, state.aimA)) / 0.35);
    p.a = turnToward(p.a, state.aimA, tune.player_turn_rate * pl().turn * fine * ease * dt);
  } else state.aimA = null;
  p.a = Math.atan2(Math.sin(p.a), Math.cos(p.a));
  // Speed: diving gains it, climbing spends it, and it drifts back to cruise.
  const push = inp.mag > tune.stick_deadzone ? Math.max(0, Math.cos(angDiff(p.a, want))) * inp.mag : 0;
  p.speed += -Math.sin(p.a) * tune.dive_gain * dt;
  const ks = pl().speed; // a heavier plane cruises, climbs and dives a little slower
  p.speed += (cruise() + tune.player_boost * ks * push - p.speed) * tune.speed_return * dt;
  p.speed = Math.max(tune.player_speed_min * ks, Math.min(tune.player_speed_max * ks, p.speed));
  // Roll: untouchable for its length.
  if (inp.roll && p.rollT <= 0 && p.rollCd <= 0) { p.rollT = tune.roll_time; p.rollCd = tune.roll_cooldown + tune.roll_time; sfx.roll(); events.push({ type: 'roll' }); }
  if (p.rollT > 0) p.rollT -= dt;
  p.vx = Math.cos(p.a) * p.speed; p.vy = Math.sin(p.a) * p.speed;
  p.x += p.vx * dt; p.y += p.vy * dt;
  // The plane shows right side up whichever way it flies: it rolls over when it turns back.
  p.flip += ((Math.cos(p.a) >= 0 ? 1 : -1) - p.flip) * Math.min(1, dt * 7);
  // Looks only: in a hard turn it banks, showing the top of its wings.
  const turnRate = angDiff(p.a, p.aPrev ?? p.a) / dt; p.aPrev = p.a;
  p.bank = (p.bank || 0) + (Math.min(tune.bank_look, Math.abs(turnRate) * tune.bank_gain) - (p.bank || 0)) * Math.min(1, dt * 6);
  // Walls: the screen, the left wall (never back), the region's lock, the ceiling, the ground.
  const xmin = Math.max(state.leftWall, camX) + 8, xmax = Math.min(state.rightLock, camX + viewW()) - 8;
  let wall = false;
  if (p.x < xmin) { p.x = xmin; wall = true; } if (p.x > xmax) { p.x = xmax; wall = true; }
  if (wall && !p.auto && inp.mag <= tune.stick_deadzone) p.a = turnToward(p.a, p.x < xmin + 1 ? 0.2 : Math.PI - 0.2, 2.5 * dt);
  if (state.phase === 'fight' && p.x >= xmax - 0.5 && state.hintT <= 0) { state.hint = `Abata ${killsNeeded(state.regions[state.ri])} inimigos para avançar`; state.hintT = 2.5; }
  // The ceiling: the plane can climb no higher; it beeps and is held level until you dive.
  state.altBeepT = Math.max(0, (state.altBeepT || 0) - dt);
  if (p.y >= maxAlt()) {
    p.y = maxAlt(); if (Math.sin(p.a) > 0) p.a = turnToward(p.a, Math.cos(p.a) >= 0 ? 0 : Math.PI, 3 * dt);
    if (state.altBeepT <= 0) { state.altBeepT = tune.alt_beep_every; sfx.alt(); }
    if (!state.atCeiling) { state.atCeiling = true; banner('ALTITUDE MÁXIMA', '#9fd0ff', 1.8, `${feet(maxAlt()).toLocaleString('pt-BR')} pés · desça para ver o chão`); events.push({ type: 'ceiling' }); }
  } else if (p.y < maxAlt() - 3) state.atCeiling = false;
  const gh = ground(p.x);
  if (p.y < gh + 3) {
    if (overRunway(p.x)) { p.y = 3; if (Math.sin(p.a) < 0) p.a = Math.cos(p.a) >= 0 ? 0 : Math.PI; }
    else {
      const sea = terrainType(p.x) === 'sea';
      p.y = gh + 3.2; p.a = Math.cos(p.a) >= 0 ? 0.12 + Math.max(0, Math.atan(slope(p.x))) : Math.PI - 0.12 - Math.max(0, -Math.atan(slope(p.x))); // bounced off: it skims away nearly level
      if (p.groundCd <= 0) { p.groundCd = 0.8; sea ? splash(p.x) : dust(p.x); damage(tune.ground_damage, sea ? 'CAIU NO MAR' : 'BATEU NO CHÃO', true); }
    }
  }
  // Guns and bombs: both infinite.
  p.gunCd -= dt; p.bombCd -= dt;
  if (bombKey() === 'missile') { // the missile locks once a target stays in its sight for missile_lock seconds
    const cur = state.enemies.find(q => q.id === state.lockId && !q.dead && !q.retreat);
    const e = cur && inMissileSight(cur, p.x, p.y, p.a) ? cur : missileTarget(p.x, p.y, p.a), id = e ? e.id : -1; // a lock stays on its target while it is in sight
    if (id !== state.lockId) { state.lockId = id; state.lockT = 0; }
    else if (id >= 0) { const was = state.lockT; state.lockT += dt; if (was < tune.missile_lock && state.lockT >= tune.missile_lock) { sfx.lock(); events.push({ type: 'lock', kind: e.kind }); } }
  } else { state.lockId = -1; state.lockT = 0; }
  if (inp.fire && p.gunCd <= 0) {
    const w = weapon(state.wlvl), g = pl().gun, cannon = gunKey() === 'cannon', sp = w.speed + p.speed;
    p.gunCd = cannon ? tune.cannon_interval : tune.gun_interval;
    // The twin guns bend their stream onto an enemy close to the nose (aim_assist); the cannon fires dead ahead.
    const t = cannon ? null : sightTarget(p, tune.aim_assist), fa = t ? Math.atan2(aimY(t) - p.y, t.x - p.x) : p.a;
    const ca = Math.cos(fa), sa = Math.sin(fa), lv = Math.min(5, state.wlvl);
    if (cannon) state.bullets.push({ x: p.x + ca * 6, y: p.y + sa * 6, vx: ca * sp, vy: sa * sp, life: tune.bullet_life, air: tune.cannon_air * w.air / tune.bullet_damage * g, ground: tune.cannon_ground * w.ground / tune.bullet_ground_damage * g, armor: 1, lvl: lv, shell: true });
    else for (const o of [-1.2, 1.2]) // two streams, one from each wing
      state.bullets.push({ x: p.x + ca * 6 - sa * o, y: p.y + sa * 6 + ca * o, vx: ca * sp, vy: sa * sp, life: tune.bullet_life, air: w.air * g, ground: w.ground * g, armor: tune.twin_armor, lvl: lv });
    puff(p.x + ca * 6.5, p.y + sa * 6.5, ca * p.speed, sa * p.speed, 0.9, 1.4, 0.06, '#fff0b0', 1, 0, 'fire'); // muzzle flash
    sfx.gun();
  }
  if (inp.bomb && p.bombCd <= 0) {
    p.bombCd = bombReload();
    state.bombs.push(bombLaunch(p));
    sfx.bomb(); events.push({ type: 'bomb' });
  }
  // Fuel burns; the runway refills it once the region is clear.
  const r = state.regions[state.ri];
  p.refueling = false;
  const atBase = state.phase === 'toBase' && Math.abs(p.x - r.bx) < 30;
  if (p.auto && p.x > r.bx - 32 && p.y < tune.land_height) { // touchdown: the plane rolls out, then the hangar opens
    p.landT = 1.4; p.auto = false; state.shots.length = 0; state.shells.length = 0;
    banner('POUSO!', '#9be37a', 1.4, 'Abrindo o hangar...'); sfx.good(); events.push({ type: 'land', i: r.i });
  } else if (atBase && !isHangar(r) && p.y < tune.refuel_height) {
    p.refueling = true;
    state.fuel = Math.min(tune.fuel_max, state.fuel + tune.refuel_rate * dt);
    state.hull = Math.min(hullMax(), state.hull + tune.refuel_rate * dt);
    if (state.fuel >= tune.fuel_max && state.hull >= hullMax()) refueled(r);
  } else state.fuel = Math.max(0, state.fuel - tune.fuel_drain * dt);
  if (state.fuel < tune.fuel_max * tune.fuel_low && !state.lowFuelWarned) { state.lowFuelWarned = true; banner('COMBUSTÍVEL BAIXO', '#ffb347', 2, state.phase === 'fight' ? 'Termine a região e reabasteça' : 'Voe baixo sobre a pista'); sfx.warn(); }
  if (state.fuel >= tune.fuel_max * tune.fuel_low) state.lowFuelWarned = false;
  if (state.fuel <= 0) loseLife('SEM COMBUSTÍVEL');
}
// Weapons grow with the run: each hangar (every hangar_every bases) unlocks one more level of gun
// and of bomb, each with its own ammunition; the player picks which to carry.
// Five weapons, each strong at one thing and weak at another; the weapon level (Nv) raises them all.
const GUNS = [
  { key: 'twin', name: 'Metralhadora dupla', good: 'caças e alvos leves numa passada', bad: 'pouco dano em blindados' },
  { key: 'cannon', name: 'Canhão pesado', good: 'rompe tanques e navios', bad: 'lento, alinhe o avião' },
];
const BOMBS = [
  { key: 'frag', name: 'Bomba de fragmentação', good: 'pega o comboio todo', bad: 'menos dano num alvo só' },
  { key: 'ap', name: 'Bomba perfurante', good: 'destrói alvo pesado', bad: 'explosão pequena, recarga longa' },
  { key: 'missile', name: 'Míssil teleguiado', good: 'mire um instante e ele trava', bad: 'recarga longa' },
];
const GUN_NAMES = GUNS.map(g => g.name), BOMB_NAMES = BOMBS.map(b => b.name);
const MISSILE = 3; // the third bomb: a missile that locks on and steers itself onto its target
const ARMORED = { tank: 1, ship: 1 };
const gunUnlock = i => [1, tune.cannon_unlock][i], bombUnlock = i => [1, tune.ap_unlock, tune.missile_unlock][i]; // the weapon level each opens at
const gunsOpen = () => GUNS.filter((_, i) => gunUnlock(i) <= state.wlvl).length;
const bombsOpen = () => BOMBS.filter((_, i) => bombUnlock(i) <= state.wlvl).length;
const gunKey = () => GUNS[state.gunL - 1].key, bombKey = () => BOMBS[state.bombL - 1].key;
// The missile's target: the nearest enemy ahead of it, within missile_range and missile_cone.
const aimY = e => AIR[e.kind] ? e.y : e.y + HALF[e.kind][1]; // where to hit: a ground unit's middle
function inMissileSight(e, x, y, a) {
  return Math.hypot(e.x - x, aimY(e) - y) <= tune.missile_range && Math.abs(angDiff(a, Math.atan2(aimY(e) - y, e.x - x))) <= tune.missile_cone;
}
function missileTarget(x, y, a) {
  let best = null, bs = Infinity;
  for (const e of state.enemies) {
    if (e.dead || e.retreat) continue;
    const d = Math.hypot(e.x - x, aimY(e) - y), off = Math.abs(angDiff(a, Math.atan2(aimY(e) - y, e.x - x)));
    if (d > tune.missile_range || off > tune.missile_cone) continue;
    const sc = d * (1 + off); if (sc < bs) { bs = sc; best = e; }
  }
  return best;
}
function sightTarget(p, cone) {
  let best = null, bs = Infinity;
  for (const e of state.enemies) {
    if (e.dead || e.retreat) continue;
    const ey = aimY(e), d = Math.hypot(e.x - p.x, ey - p.y), off = Math.abs(angDiff(p.a, Math.atan2(ey - p.y, e.x - p.x)));
    if (d > tune.aim_assist_range || d < 4 || off > cone) continue;
    if (off < bs) { bs = off; best = e; }
  }
  return best;
}
const TRACER = ['255,229,138', '255,240,170', '255,214,110', '255,140,60', '255,250,235'];
function weapon(l = state.wlvl) { // what the guns and bombs do at weapon level l
  const k = l - 1;
  return {
    air: tune.bullet_damage * (1 + k * tune.gun_dmg_step), ground: tune.bullet_ground_damage * (1 + k * tune.gun_ground_step),
    speed: tune.bullet_speed + k * tune.bullet_speed_step, launch: tune.bomb_launch + k * tune.bomb_launch_step,
    grow: k * tune.bomb_radius_step * 0.5, dmg: 1 + k * tune.bomb_damage_step / tune.bomb_damage,
  };
}
function bombKind() { // the chosen bomb at the current level: blast radius, damage, reload
  const w = weapon(state.wlvl), k = pl().bomb, key = bombKey();
  if (key === 'frag') return { r: (tune.frag_radius + w.grow) * k, dmg: tune.frag_damage * w.dmg * k, cd: tune.bomb_cooldown, big: true };
  if (key === 'ap') return { r: (tune.ap_radius + w.grow * 0.5) * k, dmg: tune.ap_damage * w.dmg * k, cd: tune.ap_cooldown, big: false };
  return { r: (tune.ap_radius * 2 + w.grow) * k, dmg: tune.bomb_damage * w.dmg * k * 2, cd: tune.missile_cooldown, big: true };
}
function bombLaunch(p) { // a bomb leaves with the plane's velocity plus a push along the nose
  const w = weapon(state.wlvl), b = bombKind(), lvl = state.wlvl, kind = bombKey();
  if (kind === 'missile') { // locked: it homes on that target; not locked yet: it flies straight
    const locked = state.lockT >= tune.missile_lock && state.lockId >= 0;
    return { missile: true, x: p.x, y: p.y - 2, a: p.a, vx: Math.cos(p.a) * tune.missile_speed, vy: Math.sin(p.a) * tune.missile_speed, life: tune.missile_life, target: locked ? state.lockId : -1, locked, lvl, kind, r: b.r, dmg: b.dmg, big: true };
  }
  return { x: p.x, y: p.y - 2, vx: p.vx * tune.bomb_carry + Math.cos(p.a) * w.launch, vy: p.vy * tune.bomb_carry + Math.sin(p.a) * w.launch, lvl, kind, r: b.r, dmg: b.dmg, big: b.big };
}
// The hangar's planes. Each is a multiplier set on the light fighter, read live from config.js.
const PLANES = [
  { name: 'Falcão', kind: 'Caça leve', key: null, note: 'equilibrado' },
  { name: 'Trovão', kind: 'Caça pesado', key: 'heavy', note: 'casco grosso, tiro forte' },
  { name: 'Martelo', kind: 'Bombardeiro de mergulho', key: 'dive', note: 'bomba maior e mais rápida' },
];
function planeStats(i) {
  const k = PLANES[i].key, v = n => k ? tune[k + '_' + n] : 1;
  return { hull: v('hull'), speed: v('speed'), turn: v('turn'), gun: v('gun'), bomb: v('bomb'), bombCd: v('bomb_cd') };
}
const pl = () => planeStats(state.plane);
const cruise = () => tune.player_speed * pl().speed;
const hullMax = () => Math.round(tune.hull_max * pl().hull);
const bombReload = () => bombKind().cd * pl().bombCd;
const isHangar = r => (r.i + 1) % tune.hangar_every === 0; // every Nth base you land at the hangar
// The base where a weapon level or a plane is unlocked (for the hangar's locked cards).
const unlockBase = n => (n - 1) * tune.hangar_every;
function openHangar() {
  scene = 'hangar'; state.hsel = { row: 0 }; stick.active = false;
  events.push({ type: 'hangar', planes: state.planes, wlvl: state.wlvl });
}
function takeOff() { // leave the hangar with what was chosen, rolling off the runway and climbing
  const p = state.p;
  state.hull = hullMax(); state.fuel = tune.fuel_max;
  Object.assign(p, { a: Math.cos(p.a) >= 0 ? 0.3 : Math.PI - 0.3, y: 4, speed: cruise(), invuln: 2, landT: 0, rollT: 0, gunCd: 0.3, bombCd: 0, auto: false, gear: true, gearT: 1.5 });
  state.fresh = null; scene = 'play'; saveGame(state.ri + 1);
  banner('DECOLAR!', '#ffd36b', 2.6, `${PLANES[state.plane].name} · ${GUN_NAMES[state.gunL - 1]} · ${BOMB_NAMES[state.bombL - 1]}`);
  events.push({ type: 'takeoff', plane: state.plane, gun: state.gunL, bomb: state.bombL });
}
function refueled(r) {
  r.refueled = true; state.phase = 'travel'; state.cleared++;
  const lost = tune.lives - state.lives; state.lives = tune.lives; // the base gives back every life
  const next = state.regions[r.i + 1];
  state.rightLock = next.x1; state.score += tune.score_refuel; popup(state.p.x, state.p.y + 8, '+' + tune.score_refuel, '#9be37a');
  banner('TANQUE CHEIO!', '#9be37a', 2.4, (lost > 0 ? `Vidas de volta: ${tune.lives} · ` : '') + 'Avance → próxima região: ' + regionLabel(next));
  sfx.good(); events.push({ type: 'refuel', i: r.i });
  if (!isHangar(r)) saveGame(r.i + 1); // a hangar saves when the plane leaves it, with the new choice
  if (isHangar(r)) { // the hangar unlocks the next gun, bomb and plane; nothing is equipped for you
    const n = 1 + Math.floor(state.cleared / tune.hangar_every);
    const lv = Math.min(tune.weapon_level_max, n), np = Math.min(PLANES.length, n), g0 = gunsOpen(), b0 = bombsOpen(), up = lv > state.wlvl;
    state.wlvl = Math.max(state.wlvl, lv);
    state.fresh = { up, gun: gunsOpen() > g0 ? gunsOpen() - 1 : -1, bomb: bombsOpen() > b0 ? bombsOpen() - 1 : -1, plane: np > state.planes ? np - 1 : -1 };
    state.planes = Math.max(state.planes, np);
    events.push({ type: 'unlock', level: state.wlvl, planes: state.planes });
  }
}
function damage(n, why, force) {
  const p = state.p;
  if (!p.alive || p.auto || p.landT > 0 || (!force && (p.invuln > 0 || p.rollT > 0))) return false; // never hurt while the autopilot lands
  state.hull -= n; state.hitFlash = 0.35; shake = Math.max(shake, 0.4); sfx.hit();
  events.push({ type: 'hit', n });
  if (state.hull <= 0) loseLife(why || 'ABATIDO');
  return true;
}
function loseLife(why) {
  const p = state.p; if (!p.alive) return;
  p.alive = false; state.lives--; p.respawnT = tune.respawn_delay;
  explode(p.x, p.y, true);
  banner(state.lives > 0 ? why : 'FIM DE JOGO', '#ff7a5c', tune.respawn_delay, state.lives > 0 ? `Vidas restantes: ${state.lives}` : '');
  events.push({ type: 'life', lives: state.lives, why });
}
function endRun() {
  const b = state.best;
  if (state.score > b.score) { state.newBest = true; b.score = state.score; }
  b.kills = Math.max(b.kills, state.kills); saveBest();
  dropSave(); // 5 lives lost: the run starts over (the unlocks stay)
  state.gained = `${state.kills} abates · região ${state.ri + 1}`;
  scene = 'over'; events.push({ type: 'over', score: state.score });
}

// ---- Enemies ------------------------------------------------------------------------
function enemyShot(x, y, a, speed, dmg) {
  state.shots.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, life: tune.enemy_shot_life, dmg });
  sfx.enemyGun();
}
function onScreen(x, y, m = 0) { return x > camX - m && x < camX + viewW() + m && y < topY() + 10 + m; }
function leadAngle(x, y, speed) {
  const p = state.p, d = Math.hypot(p.x - x, p.y - y), t = d / speed * 0.75;
  return Math.atan2(p.y + p.vy * t - y, p.x + p.vx * t - x);
}
function hits(e, x, y, pad = 0) { // is (x, y) inside enemy e's body?
  const [hw, hh] = HALF[e.kind];
  if (AIR[e.kind]) return ((x - e.x) / (hw + pad)) ** 2 + ((y - e.y) / (hh + pad)) ** 2 < 1;
  return Math.abs(x - e.x) < hw + pad && y > e.y - 1 && y < e.y + hh * 2 + pad;
}
// Enemy planes never touch: two that overlap (with air_gap to spare) are pushed apart, mostly up
// and down, so a pack stacks into a loose formation instead of flying through each other.
function airOverlap(a, b) {
  const [aw, ah] = HALF[a.kind], [bw, bh] = HALF[b.kind], g = tune.air_gap;
  return { ox: aw + bw + g - Math.abs(a.x - b.x), oy: ah + bh + g - Math.abs(a.y - b.y) };
}
function separateAir() {
  const air = state.enemies.filter(e => AIR[e.kind] && !e.dead);
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < air.length; i++) for (let j = i + 1; j < air.length; j++) {
    const a = air[i], b = air[j], { ox, oy } = airOverlap(a, b);
    if (ox <= 0 || oy <= 0) continue;
    const s = a.y > b.y || (a.y === b.y && a.id > b.id) ? 1 : -1; // a goes up if it is already higher
    const ka = a.kind === 'bomber' && b.kind !== 'bomber' ? 0.2 : b.kind === 'bomber' && a.kind !== 'bomber' ? 0.8 : 0.5; // the fighter gives way to the bomber
    a.y += s * oy * ka; b.y -= s * oy * (1 - ka);
    for (const e of [a, b]) {
      e.y = Math.max(ground(e.x) + 6, Math.min(maxAlt() - 2, e.y));
      if (e.kind === 'bomber') e.base = e.y - Math.sin(e.ph * 0.6) * 3; // the bomber keeps its new height
    }
  }
}
function updateEnemies(dt) {
  const p = state.p, fm = fireMult();
  for (const e of [...state.enemies]) {
    e.hitT = Math.max(0, e.hitT - dt);
    if (e.dead) { // a downed plane falls, smoking, and bursts on the ground
      e.vy -= 30 * dt; e.x += Math.cos(e.a) * 18 * dt; e.y += e.vy * dt; e.a += (Math.cos(e.a) >= 0 ? -1 : 1) * 1.6 * dt;
      if (fx() < 0.7) puff(e.x, e.y, 0, 2, 1.2, 2.5, 0.8, '#3a3631', 0.75);
      if (e.y <= ground(e.x) + 1) { terrainType(e.x) === 'sea' ? splash(e.x) : explode(e.x, ground(e.x) + 1, false); state.enemies.splice(state.enemies.indexOf(e), 1); }
      continue;
    }
    const dx = p.x - e.x, dy = p.y - e.y, dist = Math.hypot(dx, dy);
    // Air units fire when in view; ground units when under the view (they may be below the screen).
    // Above attack_all_ft only the fixed guns (flak) can reach the plane from the ground.
    const inView = AIR[e.kind] ? onScreen(e.x, e.y, -4) : e.x > camX + 4 && e.x < camX + viewW() - 4;
    const reach = AIR[e.kind] || e.kind === 'flak' || p.y * tune.ft_per_unit <= tune.attack_all_ft;
    const canFire = p.alive && inView && reach && !e.retreat && state.phase === 'fight';
    e.cd -= dt;
    if (e.kind === 'fighter') {
      let want = Math.atan2(dy, dx);
      if (e.retreat) want = 0.9;
      else if (dist < 12) want = e.a + 0.9;                       // break off instead of ramming
      if (e.y < ground(e.x) + 18) want = Math.PI / 2 * (Math.cos(e.a) >= 0 ? 0.6 : 1.4);
      if (e.y > maxAlt() - 6) want = Math.cos(e.a) >= 0 ? -0.4 : Math.PI + 0.4;
      e.a = turnToward(e.a, want, (tune.fighter_turn + tier() * 0.05) * dt);
      const sp = tune.fighter_speed + tier() * tune.tier_speed_bonus + (e.retreat ? 15 : 0);
      e.x += Math.cos(e.a) * sp * dt; e.y += Math.sin(e.a) * sp * dt;
      if (canFire && e.cd <= 0 && dist < tune.fighter_range && Math.abs(angDiff(e.a, Math.atan2(dy, dx))) < 0.3) { e.burst = tune.fighter_burst; e.burstT = 0; e.cd = tune.fighter_fire_cd / fm; }
      if (e.burst > 0) { e.burstT -= dt; if (e.burstT <= 0) { e.burst--; e.burstT = 0.11; enemyShot(e.x + Math.cos(e.a) * 6, e.y + Math.sin(e.a) * 6, e.a + (rng() - 0.5) * 0.05, tune.fighter_shot_speed, tune.fighter_damage); } }
      if (e.retreat && !onScreen(e.x, e.y, 30)) state.enemies.splice(state.enemies.indexOf(e), 1);
    } else if (e.kind === 'bomber') {
      e.ph += dt;
      if (e.retreat) { e.a = turnToward(e.a, Math.PI - 0.5, 0.5 * dt); e.x += Math.cos(e.a) * tune.bomber_speed * 2 * dt; e.y += Math.sin(e.a) * tune.bomber_speed * 2 * dt; }
      else { e.a = Math.PI; e.x -= tune.bomber_speed * dt; e.y = e.base + Math.sin(e.ph * 0.6) * 3; }
      // Planes fire forward only: the bomber's nose gun covers a cone ahead of it, never behind.
      const nx = e.x + Math.cos(e.a) * 10, ny = e.y + Math.sin(e.a) * 10, la = leadAngle(nx, ny, tune.bomber_shot_speed);
      if (canFire && e.cd <= 0 && dist < tune.bomber_range && Math.abs(angDiff(e.a, la)) < tune.bomber_cone) { e.cd = tune.bomber_fire_cd / fm; enemyShot(nx, ny, la, tune.bomber_shot_speed, tune.bomber_damage); }
      if (!e.retreat && e.x < state.leftWall - 15) { // got past you: it bombs the base behind
        state.score = Math.max(0, state.score - tune.bomber_escape_penalty); state.escaped++;
        banner('BASE ATINGIDA!', '#ff7a5c', 1.8, `Um bombardeiro passou · -${tune.bomber_escape_penalty}`);
        events.push({ type: 'escaped' }); state.enemies.splice(state.enemies.indexOf(e), 1);
      } else if (e.retreat && !onScreen(e.x, e.y, 40)) state.enemies.splice(state.enemies.indexOf(e), 1);
    } else if (e.kind === 'flak') {
      e.aim += angDiff(e.aim, -Math.atan2(dy - 0, dx)) * Math.min(1, dt * 3); // screen angle (y down)
      if (canFire && e.cd <= 0 && dist < tune.flak_range && !state.shells.some(s => s.from === e.id)) {
        e.cd = tune.flak_fire_cd / fm;
        const lead = tune.flak_warn * 0.8, tx = p.x + p.vx * lead + (rng() - 0.5) * 6, ty = Math.max(8, p.y + p.vy * lead + (rng() - 0.5) * 6);
        state.shells.push({ from: e.id, x0: e.x, y0: e.y + 4, x: tx, y: ty, t: tune.flak_warn });
        puff(e.x + Math.cos(-e.aim) * 6, e.y + 4 + Math.sin(-e.aim) * 6, 0, 4, 1, 1.5, 0.35, '#fff0b0', 0.9);
      }
    } else if (e.kind === 'tank') {
      const r = state.regions[e.ri];
      e.turnT -= dt; if (e.turnT <= 0) { e.turnT = 2 + rng() * 3; e.mh = rng() < 0.5 ? 0 : Math.PI; }
      if (r && (e.x < r.x0 + 15)) e.mh = 0; if (r && e.x > r.x1 - 15) e.mh = Math.PI;
      // it drives over the hills: slower uphill, and it turns back from a slope too steep to climb
      const dir = Math.cos(e.mh), up = slope(e.x + dir * 3) * dir;
      if (up > tune.terrain_steep) { e.mh = dir > 0 ? Math.PI : 0; e.turnT = 2; }
      e.a = e.mh; e.x += Math.cos(e.a) * tune.tank_speed * (1 - 0.55 * Math.max(0, Math.min(1, up))) * dt;
      e.y = ground(e.x); e.tilt = Math.atan(slope(e.x));
      const la = leadAngle(e.x, e.y + 4, tune.tank_shot_speed);
      e.aim += angDiff(e.aim, -la) * Math.min(1, dt * 4);
      if (canFire && e.cd <= 0 && dist < tune.tank_range && Math.sin(la) > 0.15) { e.cd = tune.tank_fire_cd / fm; enemyShot(e.x, e.y + 4, la, tune.tank_shot_speed, tune.tank_damage); }
    } else if (e.kind === 'ship') {
      const r = state.regions[e.ri];
      if (r && ((e.x > r.x1 - 25 && Math.cos(e.a) > 0) || (e.x < r.x0 + 25 && Math.cos(e.a) < 0))) e.a = Math.cos(e.a) > 0 ? Math.PI : 0;
      e.x += Math.cos(e.a) * tune.ship_speed * dt;
      // The ship's gun turns toward where you will be, and fires one shell only once the barrel is lined up,
      // along the barrel: you can watch it swing round and dodge.
      const side = Math.sign(p.x - e.x) || 1, tx = e.x + side * 8.5, ty = 2.9; // the turret on your side
      const la = leadAngle(tx, ty, tune.ship_shot_speed);
      if (Math.sin(la) > 0.05) e.aim = turnToward(e.aim, -la, tune.ship_turret_rate * dt);
      if (canFire && e.cd <= 0 && dist < tune.ship_range && Math.sin(-e.aim) > 0.1 && Math.abs(angDiff(e.aim, -la)) < tune.ship_aim_tol) {
        e.cd = tune.ship_fire_cd / fm;
        const ba = -e.aim, mx = tx + Math.cos(ba) * 2.8, my = ty + Math.sin(ba) * 2.8;
        enemyShot(mx, my, ba, tune.ship_shot_speed, tune.ship_damage);
        puff(mx, my, Math.cos(ba) * 4, Math.sin(ba) * 4, 1.2, 2, 0.3, '#fff0b0', 1);
      }
      if (e.hp < tune.ship_hp && fx() < 0.3) puff(e.x - 1, 7, 0, 4, 1.2, 2.5, 1, '#2e2b27', 0.6);
    }
    if (!AIR[e.kind] && e.x < camX - 60) state.enemies.splice(state.enemies.indexOf(e), 1);
  }
  separateAir();
  const r = state.regions[state.ri];
  if (state.phase === 'fight' && r.active) { // reinforcements keep the region busy until it is clear
    const alive = state.enemies.filter(e => e.ri === r.i && !e.dead && !e.retreat).length;
    state.spawnT -= dt;
    if (alive < targetAlive() && state.spawnT <= 0) { spawn(r, pickKind(r)); state.spawnT = tune.spawn_interval; }
  }
}
function updateMissile(b, i, dt) { // steer at the target (or find a new one), burst on whatever it touches
  let t = state.enemies.find(e => e.id === b.target && !e.dead);
  if (!t && b.locked) { t = missileTarget(b.x, b.y, b.a); b.target = t ? t.id : -1; }
  if (t) b.a = turnToward(b.a, Math.atan2(aimY(t) - b.y, t.x - b.x), tune.missile_turn * dt);
  b.vx = Math.cos(b.a) * tune.missile_speed; b.vy = Math.sin(b.a) * tune.missile_speed;
  b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
  if (fx() < 0.8) puff(b.x - Math.cos(b.a) * 3, b.y - Math.sin(b.a) * 3, 0, 1, 0.5, 1.4, 0.8, '#d8d2c4', 0.55);
  const gh = ground(b.x), struck = state.enemies.find(e => !e.dead && hits(e, b.x, b.y, 1.5));
  if (!struck && b.y > gh && b.life > 0) return;
  explode(b.x, Math.max(gh, b.y) + 1, true); events.push({ type: 'missile', hit: struck ? struck.kind : 'none' });
  if (struck && AIR[struck.kind]) { struck.hp -= tune.missile_air_damage * weapon(b.lvl).dmg; struck.hitT = 0.15; if (struck.hp <= 0) killEnemy(struck); }
  for (const e of [...state.enemies]) // the blast catches ground units near where it bursts
    if (!e.dead && !AIR[e.kind] && Math.abs(b.x - e.x) < b.r * 0.6 + HALF[e.kind][0] * 0.7 && Math.abs(b.y - aimY(e)) < b.r * 0.6 + HALF[e.kind][1] * 2) { e.hp -= b.dmg; e.hitT = 0.15; if (e.hp <= 0) killEnemy(e); }
  if (terrainType(b.x) === 'sea' && b.y - gh < 1) splash(b.x);
  state.bombs.splice(i, 1);
}
function updateShots(dt) {
  const p = state.p;
  for (let i = state.bullets.length - 1; i >= 0; i--) {
    const b = state.bullets[i];
    b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt;
    let gone = b.life <= 0 || b.x > camX + viewW() + 4 || b.x < camX - 4 || b.y > topY() + 60;
    const bg = ground(b.x);
    if (!gone && b.y <= bg) { gone = true; terrainType(b.x) === 'sea' ? puff(b.x, 0.3, 0, 6, 0.6, 0.8, 0.4, '#e8f2f0', 0.8, 20) : puff(b.x, bg + 0.3, 0, 3, 0.6, 1.2, 0.4, '#8b7a58', 0.7); }
    for (const e of state.enemies) {
      if (gone || e.dead || !hits(e, b.x, b.y, 0.5)) continue;
      e.hp -= AIR[e.kind] ? b.air : b.ground * (ARMORED[e.kind] ? b.armor ?? 1 : 1); e.hitT = 0.08; gone = true;
      puff(b.x, b.y, 0, 1, 0.7, 1, 0.15, '#fff0a0', 1);
      if (e.hp <= 0) killEnemy(e);
    }
    if (gone) state.bullets.splice(i, 1);
  }
  for (let i = state.bombs.length - 1; i >= 0; i--) {
    const b = state.bombs[i];
    if (b.missile) { updateMissile(b, i, dt); continue; }
    b.vy -= tune.bomb_gravity * dt; b.x += b.vx * dt; b.y += b.vy * dt;
    const bgh = ground(b.x);
    let boom = b.y <= bgh;
    for (const e of state.enemies) if (!boom && !e.dead && AIR[e.kind] && hits(e, b.x, b.y, 1)) { e.hp -= 3; e.hitT = 0.15; boom = true; if (e.hp <= 0) killEnemy(e); }
    if (boom) {
      const gy = Math.max(bgh, b.y) - bgh, sea = terrainType(b.x) === 'sea'; // gy: height above the ground
      explode(b.x, bgh + gy + 1, b.big); if (sea && gy < 1) splash(b.x);
      let any = false;
      if (gy < 2) for (const e of [...state.enemies]) if (!e.dead && !AIR[e.kind] && Math.abs(b.x - e.x) < b.r + HALF[e.kind][0] * 0.7) { e.hp -= b.dmg; e.hitT = 0.15; any = true; if (e.hp <= 0) killEnemy(e); }
      if (!any && !sea && gy < 2) state.craters.push({ x: b.x, w: 4 + b.r * 0.2, smoke: 0 });
      state.bombs.splice(i, 1);
    }
  }
  for (let i = state.shots.length - 1; i >= 0; i--) {
    const s = state.shots[i];
    s.life -= dt; s.x += s.vx * dt; s.y += s.vy * dt;
    let gone = s.life <= 0 || s.y < ground(s.x);
    if (!gone && p.alive && Math.hypot(s.x - p.x, s.y - p.y) < 3.4) { if (damage(s.dmg, 'ABATIDO')) gone = true; }
    if (gone) state.shots.splice(i, 1);
  }
  for (let i = state.shells.length - 1; i >= 0; i--) {
    const b = state.shells[i];
    b.t -= dt;
    if (b.t <= 0) {
      for (let k = 0; k < 6; k++) puff(b.x + (fx() - 0.5) * 5, b.y + (fx() - 0.5) * 5, (fx() - 0.5) * 4, (fx() - 0.5) * 4, 2.2, 3.5, 1 + fx() * 0.5, '#2b2824', 0.85);
      puff(b.x, b.y, 0, 0, 2, 5, 0.15, '#ffc060', 1);
      sfx.flak(); shake = Math.max(shake, 0.25);
      if (p.alive && Math.hypot(b.x - p.x, b.y - p.y) < tune.flak_radius) damage(tune.flak_damage, 'DERRUBADO PELO FLAK');
      state.shells.splice(i, 1);
    }
  }
}

// ---- Camera: follows the plane, never goes back, stops at the region's lock --------------
function updateCamera(dt) {
  const p = state.p, vw = viewW();
  const want = p.x - vw * 0.42 + Math.cos(p.a) * tune.cam_lead * vw;
  const lo = state.leftWall, hi = Math.max(lo, state.rightLock - vw);
  camX += (want - camX) * Math.min(1, dt * 3);
  camX = Math.max(lo, Math.min(hi, camX));
  const wantY = Math.max(-tune.cam_ground_band, p.y - tune.cam_plane_frac * tune.cam_view_height);
  camY += (wantY - camY) * Math.min(1, dt * tune.cam_rise_rate);
  const r = state.regions[state.ri];
  if (state.phase === 'fight') state.leftWall = Math.max(state.leftWall, Math.min(camX, r.x0));
  else state.leftWall = Math.max(state.leftWall, camX);
  if (state.phase === 'travel') { const next = state.regions[state.ri + 1]; if (camX + vw > next.x0 + 30) activateRegion(next); }
}

// ---- Scenes ---------------------------------------------------------------------------
const HINTS = [
  [0.5, 'Joystick à direita: aponte para onde quer voar'],
  [5, 'BOMBA: a bomba cai em arco, siga a linha pontilhada'],
  [11, 'Solte o joystick: o avião segue na direção que você deixou'],
  [29, 'Suba acima de 6.000 pés: só o flak alcança você, e a bomba ainda cai lá embaixo'],
  [17, 'Segure TIRO para metralhar os alvos'],
  [23, 'Deslize rápido no joystick e solte: rolar e esquivar'],
];
function updatePlay(dt) {
  state.t += dt; savedT = Math.max(0, savedT - dt);
  const inp = readInput();
  updatePlayer(dt, inp);
  if (scene !== 'play') return;
  updateEnemies(dt);
  updateShots(dt);
  updateCamera(dt);
  updateParticles(dt);
  if (state.ri === 0) for (const [t, h] of HINTS) if (state.t >= t && state.t < t + dt) { state.hint = h; state.hintT = 4.5; }
  state.hintT -= dt;
  if (state.banner) { state.banner.life -= dt; if (state.banner.life <= 0) state.banner = null; }
  for (let i = state.popups.length - 1; i >= 0; i--) { state.popups[i].life -= dt; if (state.popups[i].life <= 0) state.popups.splice(i, 1); }
  state.hitFlash = Math.max(0, state.hitFlash - dt);
  shake = Math.max(0, shake - dt * 2.5);
  for (let i = state.craters.length - 1; i >= 0; i--) {
    const c = state.craters[i];
    if (c.smoke > 0) { c.smoke -= dt; if (fx() < 0.25) puff(c.x + (fx() - 0.5) * 3, ground(c.x) + 1, 1, 5, 1.2, 3, 1.6, '#3a3631', 0.6); }
    if (c.x < camX - 80) state.craters.splice(i, 1);
  }
  ambientFx(dt);
  if (audio && audio.engine) { audio.engine.g.gain.value = state.p.alive ? 0.06 : 0; audio.engine.o.frequency.value = 45 + state.p.speed * 1.2; }
}
// ---- The hangar: every hangar_every bases the plane lands and the player picks a plane, a gun
// and a bomb from what is unlocked. Keeping what you have is always allowed: DECOLAR leaves as is.
const HROWS = ['plane', 'gun', 'bomb'];
function hangarCards() { // every card's box, shared by drawing and tapping
  const cards = [], row = (kind, n, w, h, y) => {
    const gap = 14; w = Math.min(w, (W - 40 - (n - 1) * gap) / n); const x0 = W / 2 - (n * w + (n - 1) * gap) / 2;
    for (let i = 0; i < n; i++) cards.push({ kind, i, x: x0 + i * (w + gap), y, w, h });
  };
  row('plane', PLANES.length, 272, 150, 136);
  row('gun', GUNS.length, 330, 84, 318);
  row('bomb', BOMBS.length, 330, 84, 436);
  cards.push({ kind: 'go', i: 0, x: W / 2 - 170, y: 548, w: 340, h: 66 });
  return cards;
}
const hangarOpen = (kind, i) => kind === 'plane' ? i < state.planes : kind === 'gun' ? i < gunsOpen() : i < bombsOpen(); // i counts from 0
const hangarPicked = (kind, i) => kind === 'plane' ? state.plane === i : kind === 'gun' ? state.gunL === i + 1 : state.bombL === i + 1;
function hangarPick(kind, i) {
  if (!hangarOpen(kind, i)) { sfx.warn(); return; }
  if (kind === 'plane') state.plane = i; else if (kind === 'gun') state.gunL = i + 1; else state.bombL = i + 1;
  sfx.good(); events.push({ type: 'pick', kind, i });
}
function fitText(s, x, y, size, maxW, c, weight = 'bold') { // shrink a label until it fits its card
  let k = size; ctx.font = `${weight} ${k}px ${FONT}`;
  while (k > 9 && ctx.measureText(s).width > maxW) { k--; ctx.font = `${weight} ${k}px ${FONT}`; }
  text(s, x, y, k, c, 'center', weight);
}
function drawHangar() {
  drawWorld(); ctx.fillStyle = 'rgba(14,16,10,0.82)'; ctx.fillRect(0, 0, W, H);
  textShadow('HANGAR', W / 2, 46, 46, '#ffd36b');
  text('Escolha avião, tiro e bomba, ou decole com o que já tem', W / 2, 90, 20, '#f1ead2', 'center', 'normal');
  const focus = state.hsel.row, t = clock.now();
  for (const c of hangarCards()) {
    if (c.kind === 'go') continue;
    const open = hangarOpen(c.kind, c.i), picked = hangarPicked(c.kind, c.i);
    const fresh = state.fresh && state.fresh[c.kind] === c.i;
    ctx.globalAlpha = open ? 1 : 0.45;
    ctx.fillStyle = picked ? 'rgba(74,88,46,0.95)' : 'rgba(30,34,24,0.92)'; roundRect(c.x, c.y, c.w, c.h, 12); ctx.fill();
    ctx.strokeStyle = picked ? '#ffd36b' : 'rgba(241,234,210,0.35)'; ctx.lineWidth = picked ? 4 : 2; ctx.stroke();
    const cx = c.x + c.w / 2;
    if (c.kind === 'plane') {
      const s = planeStats(c.i), P = PLANES[c.i];
      ctx.save(); ctx.translate(cx, c.y + 46); ctx.scale(1.55, 1.55); drawPlane(c.i, t); ctx.restore();
      fitText(P.name + ' · ' + P.kind, cx, c.y + 92, 18, c.w - 16, '#fff1c2');
      fitText(`Casco ${Math.round(tune.hull_max * s.hull)} · Vel ${Math.round(tune.player_speed * s.speed)} · Tiro ×${s.gun.toFixed(1)} · Bomba ×${s.bomb.toFixed(1)}`, cx, c.y + 116, 14, c.w - 14, '#e0d8bc', 'normal');
      fitText(open ? P.note : `BLOQUEADO · ${unlockBase(c.i + 1)}ª base`, cx, c.y + 136, 14, c.w - 14, open ? '#bfe0a0' : '#ff9a7a', 'normal');
    } else {
      const wp = (c.kind === 'gun' ? GUNS : BOMBS)[c.i], at = c.kind === 'gun' ? gunUnlock(c.i) : bombUnlock(c.i);
      fitText(open ? `${wp.name} · Nv${state.wlvl}` : wp.name, cx, c.y + 20, 17, c.w - 14, '#fff1c2');
      fitText('+ ' + wp.good, cx, c.y + 42, 14, c.w - 14, '#bfe0a0', 'normal');
      fitText('− ' + wp.bad, cx, c.y + 60, 14, c.w - 14, '#ffc49a', 'normal');
      if (!open) fitText(`BLOQUEADO · ${unlockBase(at)}ª base`, cx, c.y + 77, 13, c.w - 14, '#ff9a7a', 'normal');
    }
    ctx.globalAlpha = 1;
    if (fresh) { ctx.fillStyle = '#d0452f'; roundRect(c.x + c.w - 62, c.y - 10, 58, 22, 8); ctx.fill(); text('NOVO', c.x + c.w - 33, c.y + 1, 14, '#fff8e0'); }
    if (HROWS[focus] === c.kind && picked) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); roundRect(c.x - 6, c.y - 6, c.w + 12, c.h + 12, 15); ctx.stroke(); ctx.setLineDash([]); }
  }
  text('AVIÃO', W / 2, 122, 18, '#ffd36b'); text('TIRO', W / 2, 304, 18, '#ffd36b'); text('BOMBA', W / 2, 422, 18, '#ffd36b');
  if (state.fresh && state.fresh.up) text(`Armas melhoradas: nível ${state.wlvl}`, W / 2 + 300, 304, 16, '#9be37a', 'center', 'normal');
  const go = hangarCards().find(c => c.kind === 'go'), pulse = 0.75 + 0.25 * Math.sin(t * 4);
  ctx.fillStyle = '#4a5a2e'; roundRect(go.x, go.y, go.w, go.h, 14); ctx.fill();
  ctx.strokeStyle = `rgba(255,211,107,${focus === 3 ? 1 : pulse})`; ctx.lineWidth = focus === 3 ? 5 : 3; ctx.stroke();
  text('DECOLAR', W / 2, go.y + go.h / 2, 34, '#ffd36b');
  text('PC (teste): setas escolhem, Enter decola', W / 2, H - 40, 16, '#cfc7ac', 'center', 'normal');
  if (portrait()) drawRotate();
}
function updateHangar() {
  if (audio && audio.engine) audio.engine.g.gain.value = 0;
  updateParticles(STEP);
  if (uiTap) {
    uiTap = false;
    const c = hangarCards().find(c => uiPos.x >= c.x && uiPos.x <= c.x + c.w && uiPos.y >= c.y && uiPos.y <= c.y + c.h);
    if (c && c.kind === 'go') { takeOff(); return; }
    if (c) { hangarPick(c.kind, c.i); state.hsel.row = HROWS.indexOf(c.kind); }
  }
  const s = state.hsel;
  if (pressed('ArrowUp')) s.row = Math.max(0, s.row - 1);
  if (pressed('ArrowDown')) s.row = Math.min(3, s.row + 1);
  const kind = HROWS[s.row], dir = pressed('ArrowRight') ? 1 : pressed('ArrowLeft') ? -1 : 0;
  if (kind && dir) {
    const cur = kind === 'plane' ? state.plane : (kind === 'gun' ? state.gunL : state.bombL) - 1;
    const n = kind === 'plane' ? state.planes : kind === 'gun' ? gunsOpen() : bombsOpen(), next = cur + dir;
    if (next >= 0 && next < n) hangarPick(kind, next); else sfx.warn();
  }
  if (pressed('Enter') || pressed('Space')) takeOff();
}
function modeCards() { return [{ x: W / 2 - 420, y: 210, w: 400, h: 290 }, { x: W / 2 + 20, y: 210, w: 400, h: 290 }]; }
let pauseFrom = 'play'; // the mode the pause menu returns to
function titleButtons() { // CONTINUAR and NOVO JOGO, when there is a saved game
  return [{ x: W / 2 - 290, y: H - 168, w: 300, h: 72 }, { x: W / 2 + 30, y: H - 168, w: 260, h: 72 }];
}
const scenes = {
  hangar: { update: updateHangar, draw: drawHangar },
  figures: {
    update(dt) { state.t += dt; },
    draw() { drawFigures(); },
  },
  title: { // two modes: the plane (endless, side view) and the helicopter (rescue missions, from above)
    update(dt) {
      if (audio && audio.engine) audio.engine.g.gain.value = 0;
      state.t += dt; state.p.a = Math.sin(state.t * 0.8) * 0.12; state.p.y = 40 + Math.sin(state.t * 0.8) * 3;
      const sv = loadSave(), [cp, ch] = modeCards();
      if (pressed('Enter') || pressed('Space')) { reset(!!sv); scene = 'play'; return; } // PC: Enter = the plane (a saved game carries on)
      if (pressed('KeyH')) { scene = 'hmaps'; return; }
      if (uiTap) { uiTap = false; if (inRect(uiPos, cp)) { if (sv) scene = 'ptitle'; else { reset(); scene = 'play'; } } else if (inRect(uiPos, ch)) scene = 'hmaps'; }
    },
    draw() {
      drawWorld();
      ctx.fillStyle = 'rgba(16,20,12,0.6)'; ctx.fillRect(0, 0, W, H);
      textShadow(TITLE, W / 2, 104, 88, '#ffd36b');
      text('ESCOLHA O MODO', W / 2, 178, 26, '#f1ead2');
      const sv = loadSave(), hs = hLoad(), t = clock.now(), [cp, ch] = modeCards(), blink = 0.55 + 0.45 * Math.sin(t * 4);
      for (const c of [cp, ch]) {
        ctx.fillStyle = 'rgba(24,28,18,0.92)'; roundRect(c.x, c.y, c.w, c.h, 16); ctx.fill(); ctx.strokeStyle = `rgba(255,211,107,${blink})`; ctx.lineWidth = 3; ctx.stroke();
        const cx = c.x + c.w / 2;
        ctx.save(); ctx.translate(cx, c.y + 92);
        if (c === cp) { ctx.scale(2.6, 2.6); drawPlayerPlane(t); } else { ctx.rotate(-0.4); ctx.scale(7, 7); drawHeliIcon(t); }
        ctx.restore();
        textShadow(c === cp ? 'AVIÃO' : 'HELICÓPTERO', cx, c.y + 186, 40, '#ffd36b');
        text(c === cp ? 'Fase infinita, visto de lado' : 'Missões de resgate, visto de cima', cx, c.y + 226, 20, '#f1ead2', 'center', 'normal');
        text(c === cp ? (sv ? `Jogo salvo: região ${sv.ri + 1} · ${sv.score} pts` : 'Abata, reabasteça, avance') : `Missões cumpridas: ${hs.done.length}/${HMAPS.length} · cidade, deserto, neve`, cx, c.y + 258, 17, '#cfe3b4', 'center', 'normal');
      }
      text('Recorde no avião: ' + state.best.score + ' pts · ' + state.best.kills + ' abates', W / 2, H - 70, 20, '#e0d8bc', 'center', 'normal');
      text('PC (teste): Enter = avião · H = helicóptero · P = pausa · M = som', W / 2, H - 30, 17, '#cfc7ac', 'center', 'normal');
      if (portrait()) drawRotate();
    },
  },
  ptitle: { // the plane mode's own start: CONTINUAR or NOVO JOGO
    update(dt) {
      if (audio && audio.engine) audio.engine.g.gain.value = 0;
      state.t += dt; state.p.a = Math.sin(state.t * 0.8) * 0.12; state.p.y = 40 + Math.sin(state.t * 0.8) * 3;
      if (pressed('Escape') || (uiTap && inRect(uiPos, hBackBtn()))) { uiTap = false; scene = 'title'; return; }
      const sv = loadSave(), [bc, bn] = titleButtons();
      const inBox = b => uiPos.x >= b.x && uiPos.x <= b.x + b.w && uiPos.y >= b.y && uiPos.y <= b.y + b.h;
      if (sv && (pressed('Enter') || pressed('Space') || (uiTap && inBox(bc)))) { uiTap = false; reset(true); scene = 'play'; return; }
      if (sv ? pressed('KeyN') || (uiTap && inBox(bn)) : pressed('Enter') || pressed('Space') || uiTap) { uiTap = false; reset(); scene = 'play'; }
      uiTap = false;
    },
    draw() {
      drawWorld();
      ctx.fillStyle = 'rgba(16,20,12,0.55)'; ctx.fillRect(0, 0, W, H);
      textShadow(TITLE, W / 2, 140, 92, '#ffd36b');
      text('UMA FASE INFINITA · ABATA OS INIMIGOS · REABASTEÇA NA PISTA · AVANCE', W / 2, 208, 24, '#f1ead2');
      CONTROLS.forEach((c, i) => text(c, W / 2, 290 + i * 44, 26, '#f1ead2', 'center', 'normal'));
      const blink = 0.6 + 0.4 * Math.sin(clock.now() * 4);
      const sv = loadSave();
      if (sv) {
        const [bc, bn] = titleButtons();
        ctx.fillStyle = '#4a5a2e'; roundRect(bc.x, bc.y, bc.w, bc.h, 14); ctx.fill(); ctx.strokeStyle = `rgba(255,211,107,${blink})`; ctx.lineWidth = 4; ctx.stroke();
        text('CONTINUAR', bc.x + bc.w / 2, bc.y + 25, 30, '#ffd36b'); text(`Região ${sv.ri + 1} · ${sv.score} pts`, bc.x + bc.w / 2, bc.y + 52, 16, '#f1ead2', 'center', 'normal');
        ctx.fillStyle = 'rgba(30,34,24,0.92)'; roundRect(bn.x, bn.y, bn.w, bn.h, 14); ctx.fill(); ctx.strokeStyle = 'rgba(241,234,210,0.5)'; ctx.lineWidth = 2; ctx.stroke();
        text('NOVO JOGO', bn.x + bn.w / 2, bn.y + 25, 26, '#f1ead2'); text('armas e aviões ficam', bn.x + bn.w / 2, bn.y + 52, 15, '#cfc7ac', 'center', 'normal');
      } else text('TOQUE PARA DECOLAR', W / 2, H - 120, 40, `rgba(255,224,138,${blink})`);
      text('Recorde: ' + state.best.score + ' pts · ' + state.best.kills + ' abates', W / 2, H - 66, 22, '#e0d8bc', 'center', 'normal');
      text('PC (teste): setas, Espaço = tiro, B = bomba, Shift = rolar, P = pausa, M = som', W / 2, H - 30, 17, '#cfc7ac', 'center', 'normal');
      const bb = hBackBtn(); ctx.fillStyle = 'rgba(30,34,24,0.92)'; roundRect(bb.x, bb.y, bb.w, bb.h, 12); ctx.fill(); ctx.strokeStyle = 'rgba(241,234,210,0.5)'; ctx.lineWidth = 2; ctx.stroke(); text('← VOLTAR', bb.x + bb.w / 2, bb.y + bb.h / 2, 20, '#f1ead2');
    },
  },
  play: {
    update(dt) {
      if (pressed('KeyP') || pressed('Escape') || portrait()) { pauseFrom = 'play'; scene = 'pause'; return; }
      updatePlay(dt);
    },
    draw() { drawWorld(); drawHUD(); },
  },
  pause: {
    update() {
      if (audio && audio.engine) audio.engine.g.gain.value = 0;
      const b = fpsBtn(); // the fps switch: a tap on it changes it and stays paused
      if (pressed('KeyF') || (uiTap && uiPos.x > b.x && uiPos.x < b.x + b.w && uiPos.y > b.y && uiPos.y < b.y + b.h)) { uiTap = false; setFpsShown(!fpsOn()); return; }
      if (pauseFrom==='heli' && uiTap && inRect(uiPos,hRetryBtn())) { uiTap=false;hStart(HS.mi,true);return; }
      if (uiTap && inRect(uiPos, menuBtn())) { uiTap = false; scene = pauseFrom==='heli'?'hmaps':'title'; events.push({ type: 'menu' }); return; }
      if (!portrait() && (pressed('KeyP') || pressed('Escape') || uiTap)) { uiTap = false; scene = pauseFrom; }
    },
    draw() {
      scenes[pauseFrom].draw(); ctx.fillStyle = 'rgba(10,12,8,0.55)'; ctx.fillRect(0, 0, W, H);
      textShadow('PAUSADO', W / 2, H / 2 - 30, 64, '#ffd36b'); text('Toque para continuar', W / 2, H / 2 + 36, 28, '#f1ead2');
      const b = fpsBtn(), on = fpsOn();
      ctx.fillStyle = 'rgba(12,14,10,0.85)'; roundRect(b.x, b.y, b.w, b.h, 12); ctx.fill();
      ctx.strokeStyle = on ? '#9be37a' : 'rgba(241,234,210,0.5)'; ctx.lineWidth = 3; ctx.stroke();
      text('CONTADOR DE FPS: ' + (on ? 'LIGADO' : 'DESLIGADO'), W / 2, b.y + b.h / 2, 24, on ? '#9be37a' : '#e0d8bc');
      text('PC: F liga e desliga', W / 2, b.y + b.h + 22, 16, '#cfc7ac', 'center', 'normal');
      const m = menuBtn(); ctx.fillStyle = 'rgba(30,34,24,0.92)'; roundRect(m.x, m.y, m.w, m.h, 12); ctx.fill(); ctx.strokeStyle = 'rgba(241,234,210,0.5)'; ctx.lineWidth = 2; ctx.stroke();
      text(pauseFrom === 'heli' ? (hSaveWarning?'MAPAS · salvo nesta sessão':'MAPAS · missão salva') : 'MENU INICIAL (o jogo salvo fica)', W / 2, m.y + m.h / 2, 20, '#f1ead2');
      if(pauseFrom==='heli'){
        const r=hRetryBtn();
        ctx.fillStyle='#522e26';roundRect(r.x,r.y,r.w,r.h,12);ctx.fill();
        text('REINICIAR MISSÃO',W/2,r.y+r.h/2,20,'#ffddd1');
      }
      if (portrait()) drawRotate();
    },
  },
  over: {
    update(dt) {
      if (audio && audio.engine) audio.engine.g.gain.value = 0;
      updateParticles(dt);
      if (pressed('KeyR') || pressed('Enter') || uiTap) { uiTap = false; reset(); scene = 'play'; }
    },
    draw() {
      drawWorld(); ctx.fillStyle = 'rgba(14,10,8,0.66)'; ctx.fillRect(0, 0, W, H);
      textShadow('FIM DE JOGO', W / 2, H / 2 - 150, 76, '#ff8a5c');
      text(state.gained, W / 2, H / 2 - 70, 34, '#f1ead2');
      text(`${state.score} pontos`, W / 2, H / 2 - 20, 40, '#ffd36b');
      text(state.newBest ? 'NOVO RECORDE!' : `Recorde: ${state.best.score} pontos`, W / 2, H / 2 + 34, 28, state.newBest ? '#9be37a' : '#d9d1b6');
      ctx.fillStyle = '#3f4b2a'; roundRect(W / 2 - 190, H / 2 + 90, 380, 76, 14); ctx.fill();
      ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 3; ctx.stroke();
      text('JOGAR DE NOVO', W / 2, H / 2 + 128, 34, '#ffd36b');
      text('Recomeça do início da fase', W / 2, H / 2 + 196, 22, '#d9d1b6', 'center', 'normal');
    },
  },
};

// ---- Drawing the world ----------------------------------------------------------------
// Cached figures. A gun's aim and a plane's roll are rounded to steps, a picture each, so a turning gun or a
// rolling plane reuses a few pictures; the props and the moving water are drawn live over them.
const AIM_STEPS = 90, ROLL_STEPS = 64, PROP = [[33.5, 15], [31, 17], [33.5, 15]];
const qa = (a, n) => { const q = Math.round(a / (Math.PI * 2) * n); return ((q % n) + n) % n; };
function figureSprite(key, box, scale, fn) { NOPROP = true; try { return sprite(key, box[0], box[1], box[2], box[3], scale, fn); } finally { NOPROP = false; } }
function flash(sp) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.55; blit(sp); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } // hit: the picture again, added on top
function withFigure(x, y, a, flip, scale, fn) { // a figure at a world point, nose along angle a
  ctx.save(); ctx.translate(sx(x), sy(y)); ctx.rotate(-a); const k = K() * scale; ctx.scale(k, k * flip); fn(); ctx.restore();
}
function drawWorld() {
  const t = clock.now(), p = state.p;
  shx = shake > 0 ? (fx() - 0.5) * shake * 10 : 0; shy = shake > 0 ? (fx() - 0.5) * shake * 10 : 0;
  drawSky();
  drawGround(t);
  // the runway of a cleared region
  for (const r of state.regions) if (r.cleared && Math.abs(r.bx - camX - viewW() / 2) < viewW()) { ctx.save(); ctx.translate(sx(r.bx), sy(0)); ctx.scale(K(), K()); drawBase(t); ctx.restore(); }
  for (const c of state.craters) ell(sx(c.x), sy(ground(c.x)) + 2, c.w * PPU() * 0.5, 4, 'rgba(36,31,24,0.85)', null);
  // shadows of everything in the air
  const sh = (x, y, w) => { if (terrainType(x) === 'sea' && false) return; y -= ground(x); const k = Math.max(0, 1 - y / 110); const gx = x + y * 0.15; ell(sx(gx), sy(ground(gx)) + 2, w * PPU() * (0.4 + 0.6 * k), 3, `rgba(20,24,14,${0.32 * k})`, null); };
  if (p.alive) sh(p.x, p.y, 6);
  for (const e of state.enemies) if (AIR[e.kind]) sh(e.x, e.y, HALF[e.kind][0]);
  // ground and sea units
  for (const e of state.enemies) {
    if (AIR[e.kind]) continue;
    const rot = e.kind === 'tank' ? -(e.tilt || 0) : 0; // a tank leans with the slope it is on
    ctx.save(); ctx.translate(sx(e.x), sy(e.y) + 1); ctx.rotate(rot); const k = K(); ctx.scale(k * (Math.cos(e.a) < 0 && e.kind !== 'flak' ? -1 : 1), k);
    const mir = Math.cos(e.a) < 0 && e.kind !== 'flak', aw = e.aim - rot;
    const aim = mir ? Math.PI - aw : aw; // aim is mirrored with the figure
    const sc = k * PXR, q = qa(aim, AIM_STEPS), qaim = q / AIM_STEPS * Math.PI * 2; let sp;
    if (e.kind === 'tank') sp = figureSprite('tk|' + q + '|' + sc, [-36, -58, 72, 64], sc, () => drawTank(qaim));
    else if (e.kind === 'flak') sp = figureSprite('fk|' + q + '|' + sc, [-40, -52, 80, 57], sc, () => drawFlak(qaim));
    else { drawShipWater(t, true); sp = figureSprite('sh|' + q + '|' + sc, [-84, -56, 172, 60], sc, () => drawShipBody(qaim)); }
    blit(sp); if (e.hitT > 0) flash(sp);
    if (e.kind === 'ship') drawShipWater(t, false);
    ctx.restore();
  }
  // air units
  for (const e of state.enemies) {
    if (!AIR[e.kind]) continue;
    const flip = Math.cos(e.a) >= 0 ? 1 : -1;
    withFigure(e.x, e.y, e.a, flip, 1, () => {
      const sc = K() * PXR, f = e.kind === 'fighter';
      const sp = f ? figureSprite('fi|' + sc, [-40, -18, 80, 26], sc, () => drawFighter(0)) : figureSprite('bo|' + sc, [-70, -30, 136, 42], sc, () => drawBomber(0));
      blit(sp); if (e.hitT > 0) flash(sp);
      if (f) propBlur(35, 14, t + e.id + 1); else { ctx.save(); ctx.translate(0, 6); propBlur(43, 11, t + e.id + 2); ctx.restore(); }
    });
  }
  // the player, with the contrail behind it up high
  drawTrail();
  if (p.alive && !(p.invuln > 0 && Math.floor(t * 12) % 2 === 0)) {
    // the roll angle: the half-roll that keeps it right side up when it turns back, the dodge roll, a small bank in turns
    const phi = Math.acos(Math.max(-1, Math.min(1, p.flip))) + (p.rollT > 0 ? (1 - p.rollT / tune.roll_time) * Math.PI * 2 : 0) + (p.bank || 0) * (p.flip < 0 ? -1 : 1);
    withFigure(p.x, p.y, p.a, 1, 1.05, () => {
      const sc = K() * 1.05 * PXR, q = qa(phi, ROLL_STEPS), qp = q / ROLL_STEPS * Math.PI * 2, gear = p.gear || p.landT > 0, i = state.plane;
      blit(figureSprite('pl|' + i + '|' + (gear ? 1 : 0) + '|' + q + '|' + sc, [-42, -40, 82, 80], sc, () => drawPlane3D(i, 0, gear, qp)));
      const c = Math.cos(qp); ctx.save(); ctx.scale(1, (c < 0 ? -1 : 1) * Math.max(0.42, Math.abs(c))); propBlur(PROP[i][0], PROP[i][1], t); ctx.restore();
    });
  }
  // bombs
  for (const b of state.bombs) withFigure(b.x, b.y, Math.atan2(b.vy, b.vx), 1, b.missile ? 1.2 : (b.kind === 'frag' ? 1.15 : 0.95) + (b.lvl - 1) * 0.08, () => {
    if (b.missile) { drawMissile(); return; }
    if (b.lvl >= 3) { // a rocket: a flickering flame and a smoke trail behind it
      const fl = 6 + Math.sin(clock.now() * 60) * 2;
      poly([[-9, -1.6], [-9 - fl, 0], [-9, 1.6]], '#ffb030', null); poly([[-9, -0.8], [-9 - fl * 0.5, 0], [-9, 0.8]], '#fff2b0', null);
      if (fx() < 0.6) puff(b.x - Math.cos(Math.atan2(b.vy, b.vx)) * 2, b.y - Math.sin(Math.atan2(b.vy, b.vx)) * 2, 0, 1, 0.6, 1.6, 0.7, '#8a8478', 0.6);
    }
    poly([[-5, -2], [-9, -4], [-9, 4], [-5, 2]], '#3f4b2a'); ell(0, 0, 6, 2.4, grad(-2.4, 2.4, ['#7a8a50', '#3f4b2a']));
    ctx.fillStyle = b.kind === 'ap' ? '#2a2c30' : b.lvl >= 4 ? '#e2ad22' : '#a8392c'; ctx.fillRect(2, -2.3, 1.5, 4.6);
  });
  // bullets: bright tracers
  ctx.lineCap = 'round';
  for (const b of state.bullets) {
    const l = b.shell ? 0.045 : 0.03, lv = Math.min(5, (b.lvl || 1) + (b.shell ? 1 : 0)), x0 = sx(b.x), y0 = sy(b.y), x1 = sx(b.x - b.vx * l), y1 = sy(b.y - b.vy * l);
    ctx.globalCompositeOperation = 'lighter'; // a tracer glows: a wide faint halo, then the hot core
    ctx.strokeStyle = `rgba(${TRACER[lv - 1]},0.22)`; ctx.lineWidth = 6 + lv; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = `rgba(${TRACER[lv - 1]},0.95)`; ctx.lineWidth = 2 + lv * 0.4; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,240,0.9)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo((x0 + x1) / 2, (y0 + y1) / 2); ctx.stroke();
  }
  // enemy shots: red-orange, drawn over everything
  for (const s of state.shots) {
    const x = sx(s.x), y = sy(s.y);
    ctx.strokeStyle = 'rgba(255,120,60,0.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s.vx * 0.05 * PPU(), y + s.vy * 0.05 * PPU()); ctx.stroke();
    ell(x, y, 5.5, 5.5, 'rgba(255,90,40,0.55)', null); ell(x, y, 3, 3, '#ffe0b0', null);
  }
  // flak shells climbing to their burst, with the ring where they will burst
  for (const b of state.shells) {
    const k = 1 - b.t / tune.flak_warn, x = b.x0 + (b.x - b.x0) * k, y = b.y0 + (b.y - b.y0) * k;
    ell(sx(x), sy(y), 2.5, 2.5, '#ffd080', null);
    ctx.strokeStyle = `rgba(255,48,32,${0.35 + 0.55 * k})`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(sx(b.x), sy(b.y), tune.flak_radius * PPU() * (1.25 - 0.25 * k), 0, 7); ctx.stroke();
  }
  ctx.lineCap = 'butt';
  drawParticles();
  drawGrade();
  if (p.alive && scene !== 'title' && scene !== 'hangar' && !p.landT) { drawSight(); drawArc(); }
}
function drawMissile() { // a slim white missile with a red seeker head, fins and a bright flame
  const fl = 7 + Math.sin(clock.now() * 70) * 2.5;
  poly([[-8, -1.3], [-8 - fl, 0], [-8, 1.3]], '#ffb030', null); poly([[-8, -0.6], [-8 - fl * 0.5, 0], [-8, 0.6]], '#fff6c8', null);
  poly([[-8, -1.6], [5, -1.6], [9, 0], [5, 1.6], [-8, 1.6]], grad(-1.6, 1.6, ['#f4f2ea', '#a9a69a']), 'rgba(26,28,22,0.5)', 0.7);
  poly([[5, -1.6], [9, 0], [5, 1.6]], '#c23a2a', 'rgba(26,28,22,0.5)', 0.6);
  poly([[-7, -1.5], [-10, -4], [-5, -1.5]], '#6a6a5e', null); poly([[-7, 1.5], [-10, 4], [-5, 1.5]], '#6a6a5e', null);
}
// With the missile: a lock-on box on the target it would fly at, instead of a bomb's arc.
function drawLock() {
  const p = state.p, e = state.enemies.find(q => q.id === state.lockId && !q.dead), ready = p.bombCd <= 0;
  if (!e) { textShadow('MÍSSIL: PONHA UM ALVO À FRENTE', sx(p.x), sy(p.y) - 46, 16, '#ff9a7a'); return; }
  const lk = Math.min(1, tune.missile_lock > 0 ? state.lockT / tune.missile_lock : 1), locked = lk >= 1;
  const x = sx(e.x), y = sy(aimY(e)), s = Math.max(16, HALF[e.kind][0] * PPU() * 0.8) * (2.2 - 1.2 * lk), k = 6;
  ctx.strokeStyle = !locked ? '#ffd36b' : ready ? '#ff4a3a' : '#ff9a7a'; ctx.lineWidth = 3; ctx.beginPath();
  for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ctx.moveTo(x + dx * s, y + dy * (s - k)); ctx.lineTo(x + dx * s, y + dy * s); ctx.lineTo(x + dx * (s - k), y + dy * s); }
  ctx.stroke();
  ctx.setLineDash([4, 6]); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,90,70,0.6)'; ctx.beginPath(); ctx.moveTo(sx(p.x), sy(p.y)); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
  textShadow(!locked ? 'TRAVANDO...' : ready ? 'TRAVADO' : 'RECARREGANDO', x, y - s - 14, 15, !locked ? '#ffd36b' : ready ? '#ff6a5a' : '#ffb8a0');
}
// The bomb's arc: where a bomb dropped now would fall, and whether it would hit.
function drawArc() {
  const p = state.p;
  if (state.bombL === MISSILE) { drawLock(); return; }
  let { x, y, vx, vy } = bombLaunch(p);
  const dt = 0.05, pts = [];
  for (let i = 0; i < 400 && y > ground(x); i++) { vy -= tune.bomb_gravity * dt; x += vx * dt; y += vy * dt; pts.push([x, Math.max(ground(x), y)]); }
  const ix = x;
  const onTarget = state.enemies.some(e => !e.dead && !AIR[e.kind] && Math.abs(ix - e.x) < bombKind().r + HALF[e.kind][0] * 0.7);
  const ready = p.bombCd <= 0, col = onTarget ? '155,227,122' : ready ? '255,241,194' : '255,138,92';
  const n = pts.length, every = Math.max(1, Math.ceil(n / Math.max(1, tune.trail_dots)));
  const groups = [new Path2D(), new Path2D(), new Path2D(), new Path2D()]; // fading in four steps, one fill each
  for (let i = every - 1; i < n; i += every) { const [qx, qy] = pts[i], g = groups[Math.min(3, (i / n * 4) | 0)], X = sx(qx), Y = sy(qy); g.moveTo(X + 2.6, Y); g.arc(X, Y, 2.6, 0, 7); }
  groups.forEach((g, k) => { ctx.fillStyle = `rgba(${col},${0.85 - 0.5 * (k + 0.5) / 4})`; ctx.fill(g); });
  // Up high the ground is below the screen: a strip along the bottom edge shows where the
  // ground targets are and where the bomb will land, so a bomb can still be aimed from the ceiling.
  const low = sy(ground(ix)) > H - 10;
  if (low) {
    ctx.fillStyle = 'rgba(12,14,10,0.55)'; ctx.fillRect(0, H - 26, W, 26);
    for (const e of state.enemies) if (!e.dead && !AIR[e.kind]) { const ex = sx(e.x); if (ex > -10 && ex < W + 10) poly([[ex - 8, H - 4], [ex + 8, H - 4], [ex, H - 20]], '#ff6a4a', 'rgba(10,12,8,0.9)', 1.5); }
    ctx.fillStyle = 'rgba(12,14,10,0.9)'; roundRect(W / 2 - 100, H - 104, 200, 24, 8); ctx.fill();
    text(`chão ${feet(p.y - ground(p.x)).toLocaleString('pt-BR')} pés abaixo ↓`, W / 2, H - 92, 15, '#f1ead2', 'center', 'normal');
  }
  const X = Math.min(W - 26, sx(ix)), Y = low ? H - 13 : sy(ground(ix)) - 4;
  if (sx(ix) > W - 26) { textShadow('→', W - 24, Y - 26, 28, `rgb(${col})`); }
  ctx.strokeStyle = `rgba(${col},0.95)`; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(X - 12, Y - 12); ctx.lineTo(X + 12, Y + 12); ctx.moveTo(X + 12, Y - 12); ctx.lineTo(X - 12, Y + 12); ctx.stroke();
  if (onTarget) { ctx.beginPath(); ctx.arc(X, Y, 18, 0, 7); ctx.stroke(); }
  if (bombKey() === 'frag' && !low) { // the fragmentation bomb shows the ground its blast will cover
    const rr = bombKind().r * PPU();
    ctx.fillStyle = `rgba(${col},0.16)`; ctx.beginPath(); ctx.ellipse(X, Y + 4, rr, 9, 0, 0, 7); ctx.fill();
    ctx.setLineDash([7, 6]); ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
  }
}
// The gunsight: a ring ahead of the nose, green with a mark on the enemy the guns will hit.
function drawSight() {
  const p = state.p, cannon = gunKey() === 'cannon', d = tune.sight_dist;
  const e = sightTarget(p, cannon ? 0.05 : Math.max(0.05, tune.aim_assist));
  const x = sx(p.x + Math.cos(p.a) * d), y = sy(p.y + Math.sin(p.a) * d), col = e ? '155,227,122' : '255,241,194';
  ctx.strokeStyle = `rgba(${col},${e ? 0.95 : 0.55})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7);
  ctx.moveTo(x - 18, y); ctx.lineTo(x - 6, y); ctx.moveTo(x + 6, y); ctx.lineTo(x + 18, y); ctx.moveTo(x, y - 18); ctx.lineTo(x, y - 6); ctx.moveTo(x, y + 6); ctx.lineTo(x, y + 18); ctx.stroke();
  if (e) { const ex = sx(e.x), ey = sy(aimY(e)); ctx.beginPath(); ctx.moveTo(ex, ey - 12); ctx.lineTo(ex + 12, ey); ctx.lineTo(ex, ey + 12); ctx.lineTo(ex - 12, ey); ctx.closePath(); ctx.stroke(); }
}

// ---- HUD and touch controls ---------------------------------------------------------
function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function drawLifeIcon(x, y, color) { ctx.save(); ctx.translate(x, y); ctx.scale(0.55, 0.55); ctx.globalAlpha = color ? 1 : 0.35; drawPlayerPlaneIcon(color || '#5a5a50'); ctx.restore(); }
function drawPlayerPlaneIcon(c) { // the side profile, flat, for the HUD
  poly([[29, -3], [18, -7], [4, -7.5], [-20, -4.5], [-25, -16], [-31, -16], [-32, 2], [-18, 4.5], [24, 5], [30, 3]], c, 'rgba(10,12,8,0.8)', 2);
  ell(2, 3, 15, 3, c, 'rgba(10,12,8,0.8)', 2);
}
function bar(x, y, w, h, k, col, label) {
  const lw = 112; // the label sits on its own dark plate, the bar fills to its right
  ctx.fillStyle = 'rgba(12,14,10,0.85)'; roundRect(x - 3, y - 3, w + lw + 6, h + 6, 6); ctx.fill();
  ctx.fillStyle = col; roundRect(x + lw, y, Math.max(0, w * Math.min(1, k)), h, 4); ctx.fill();
  text(label, x + 6, y + h / 2, 15, '#fff8e0', 'left');
}
function drawHUD() {
  const p = state.p;
  if (state.hitFlash > 0) {
    const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.65);
    g.addColorStop(0, 'rgba(255,40,20,0)'); g.addColorStop(1, `rgba(255,40,20,${state.hitFlash * 1.4})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  // the panels along the top: small cached pictures
  const hk = state.hull / hullMax(), fk = state.fuel / tune.fuel_max, fuelLow = fk < tune.fuel_low, blink = Math.floor(clock.now() * 4) % 2 === 0;
  const ft = feet(p.y), r = state.regions[state.ri];
  drawHudPanels(p, r, hk, fk, fuelLow, blink, ft);
  if (savedT > 0) { ctx.globalAlpha = Math.min(1, savedT * 2); ctx.fillStyle = 'rgba(12,14,10,0.75)'; roundRect(W / 2 - 80, 94, 160, 26, 8); ctx.fill(); text('✔ JOGO SALVO', W / 2, 107, 16, '#9be37a'); ctx.globalAlpha = 1; }
  if (state.phase !== 'fight') { // an arrow to the runway or the next region while they are off screen
    const tx = state.phase === 'toBase' ? r.bx : state.regions[state.ri + 1].x0;
    if (tx > camX + viewW() - 10) {
      const ay = H / 2 - 40, ax = W - 70, pulse = 1 + Math.sin(clock.now() * 6) * 0.08;
      ctx.save(); ctx.translate(ax, ay); ctx.scale(pulse, pulse);
      ctx.fillStyle = state.phase === 'toBase' ? '#9be37a' : '#ffd36b'; ctx.strokeStyle = 'rgba(10,12,8,0.8)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(36, 0); ctx.lineTo(0, -30); ctx.lineTo(0, -13); ctx.lineTo(-34, -13); ctx.lineTo(-34, 13); ctx.lineTo(0, 13); ctx.lineTo(0, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      textShadow(state.phase === 'toBase' ? (isHangar(r) ? 'HANGAR' : 'PISTA') : 'FRENTE', ax - 4, ay + 52, 20, '#f1ead2');
    } else if (state.phase === 'toBase' && isHangar(r)) {
      if (!p.landT) textShadow(p.auto ? 'POUSO AUTOMÁTICO...' : 'HANGAR: CHEGUE PERTO', Math.min(sx(r.bx), W - 180), sy(32), 26, p.auto ? '#9be37a' : '#ffd36b');
    } else if (state.phase === 'toBase') {
      textShadow(p.refueling ? 'REABASTECENDO...' : 'VOE BAIXO SOBRE A PISTA', sx(r.bx), sy(32), 26, p.refueling ? '#9be37a' : '#ffd36b');
    }
  }
  for (const q of state.popups) { ctx.globalAlpha = Math.min(1, q.life * 2); textShadow(q.t, sx(q.x), Math.max(120, sy(q.y) - (1.1 - q.life) * 40), 24, q.color); ctx.globalAlpha = 1; }
  if (state.banner) {
    const b = state.banner, a = Math.min(1, b.life * 2, (b.dur - b.life) * 5 + 0.2);
    ctx.globalAlpha = a; textShadow(b.t, W / 2, H * 0.3, 54, b.color); if (b.sub) textShadow(b.sub, W / 2, H * 0.3 + 46, 24, '#f1ead2'); ctx.globalAlpha = 1;
  }
  if (state.hintT > 0 && state.hint) {
    ctx.globalAlpha = Math.min(1, state.hintT * 2); ctx.fillStyle = 'rgba(12,14,10,0.88)';
    ctx.font = `normal 22px ${FONT}`; const w = ctx.measureText(state.hint).width + 40;
    roundRect(W / 2 - w / 2, H - 72, w, 44, 10); ctx.fill(); text(state.hint, W / 2, H - 50, 22, '#fff1c2', 'center', 'normal'); ctx.globalAlpha = 1;
  }
  drawControls();
  if (portrait()) drawRotate();
}
// Each panel is its own small cached picture, made again only when what it shows changes, and copied 1:1.
function widget(key, x, y, w, h, fn) {
  const sp = sprite('w|' + key + '|' + PXR, x, y, w, h, PXR, fn);
  ctx.drawImage(sp.c, snap(x), snap(y), sp.c.width / PXR, sp.c.height / PXR);
}
function drawHudPanels(p, r, hk, fk, fuelLow, blink, ft) {
  widget('lives|' + state.lives, 12, 10, 208, 40, () => {
    ctx.fillStyle = 'rgba(12,14,10,0.6)'; roundRect(14, 12, 5 * 38 + 14, 36, 8); ctx.fill();
    for (let i = 0; i < tune.lives; i++) drawLifeIcon(40 + i * 38, 30, i < state.lives ? '#b5c27a' : null);
  });
  const hw = Math.round(hk * 150), hc = hk > 0.5 ? '#6fae4a' : hk > 0.25 ? '#d6a531' : '#d0452f';
  widget('hull|' + hw + hc, 15, 55, 274, 30, () => bar(20, 60, 150, 20, hw / 150, hc, 'CASCO'));
  const fw = Math.round(fk * 150), fc = fuelLow ? (blink ? '#e0502f' : '#8c3020') : '#d99a2b';
  widget('fuel|' + fw + fc, 15, 85, 274, 30, () => bar(20, 90, 150, 20, fw / 150, fc, 'COMBUSTÍVEL'));
  const safe = ft > tune.attack_all_ft, aw = Math.round(p.y / maxAlt() * 150); // above the line only flak reaches you
  widget('alt|' + ft + '|' + aw, 15, 115, 274, 54, () => {
    bar(20, 120, 150, 20, aw / 150, safe ? '#6fa6d6' : '#c9a24a', 'ALTITUDE');
    text(`${ft.toLocaleString('pt-BR')} pés`, 20 + 112 + 75, 130, 15, '#fff8e0', 'center');
    ctx.fillStyle = 'rgba(12,14,10,0.85)'; roundRect(20 + 112 + 5, 144, 140, 21, 6); ctx.fill();
    text(safe ? 'só o flak alcança' : 'todos podem atirar', 20 + 112 + 75, 154, 14, safe ? '#bfe0ff' : '#ffd9a0', 'center', 'normal');
  });
  const need = killsNeeded(r);
  widget('reg|' + W + '|' + r.i + '|' + state.phase + '|' + r.kills + '|' + regionLabel(r), W / 2 - 172, 10, 344, 78, () => {
    ctx.fillStyle = 'rgba(12,14,10,0.7)'; roundRect(W / 2 - 170, 12, 340, 74, 10); ctx.fill();
    text(`REGIÃO ${r.i + 1} · ${regionLabel(r)}`, W / 2, 32, 18, '#f1ead2');
    if (state.phase === 'fight') {
      const done = Math.min(r.kills, need), sp = Math.min(40, 232 / need);
      for (let i = 0; i < need; i++) {
        const cx = W / 2 - 22 - (need - 1) * sp / 2 + i * sp, cy = 62;
        ctx.strokeStyle = i < done ? '#ffd36b' : 'rgba(240,230,200,0.45)'; ctx.lineWidth = 3;
        const q = Math.min(10, sp * 0.45); ctx.beginPath(); ctx.moveTo(cx - q, cy); ctx.lineTo(cx + q, cy); ctx.moveTo(cx, cy - q); ctx.lineTo(cx, cy + q); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, q * 0.7, 0, Math.PI * 2); ctx.stroke();
      }
      text(`${done}/${need}`, W / 2 + 140, 62, 20, '#ffd36b', 'right');
    } else text(state.phase === 'toBase' ? (isHangar(r) ? 'HANGAR: POUSO AUTOMÁTICO →' : 'REABASTEÇA NA PISTA →') : 'AVANCE →', W / 2, 62, 22, '#9be37a');
  });
  widget('score|' + W + '|' + state.score + '|' + state.kills, W - 292, 12, 140, 68, () => {
    ctx.fillStyle = 'rgba(12,14,10,0.6)'; roundRect(W - 290, 14, 136, 64, 8); ctx.fill();
    textShadow(`${state.score}`, W - 166, 34, 30, '#ffd36b', 'right');
    text(`${state.kills} abates`, W - 166, 62, 17, '#f1ead2', 'right', 'normal');
  });
  widget('btns|' + W + '|' + muted, W - 154, 12, 140, 70, () => {
    drawRoundBtn(btn.mute, () => {
      ctx.fillStyle = '#f1ead2'; ctx.beginPath(); ctx.moveTo(-12, -5); ctx.lineTo(-5, -5); ctx.lineTo(3, -12); ctx.lineTo(3, 12); ctx.lineTo(-5, 5); ctx.lineTo(-12, 5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#f1ead2'; ctx.lineWidth = 2.5; ctx.beginPath();
      if (muted) { ctx.moveTo(7, -6); ctx.lineTo(15, 6); ctx.moveTo(15, -6); ctx.lineTo(7, 6); } else { ctx.arc(4, 0, 8, -0.8, 0.8); ctx.moveTo(10, -10); ctx.arc(4, 0, 13, -0.8, 0.8); }
      ctx.stroke();
    });
    drawRoundBtn(btn.pause, () => { ctx.fillStyle = '#f1ead2'; ctx.fillRect(-9, -11, 6, 22); ctx.fillRect(3, -11, 6, 22); });
  });
}
function drawRoundBtn(b, icon) {
  ctx.fillStyle = 'rgba(12,14,10,0.55)'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(241,234,210,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); ctx.translate(b.x, b.y); icon(); ctx.restore();
}
function drawControls() {
  // TIRO and BOMBA are one cached picture, drawn again when one of them changes (pressed, reloading, new ammo)
  const p = state.p, firing = [...pointers.values()].some(q => q.role === 'fire') || down.has('Space');
  const ready = p.bombCd <= 0, ring = ready ? 1 : Math.floor((1 - p.bombCd / bombReload()) * 40) / 40;
  const key = [W, PXR, firing, ready, ring, state.gunL, state.bombL, state.wlvl].join('|');
  if (key !== btnKey) {
    btnKey = key; if (!btnC) btnC = makeCanvas(BTN_W * PXR, BTN_H * PXR);
    drawInto(btnC, PXR, 0, H - BTN_H, () => { ctx.clearRect(0, H - BTN_H, BTN_W, BTN_H); drawButtons(firing, ready, ring); });
  }
  ctx.drawImage(btnC, 0, H - BTN_H, BTN_W, BTN_H);
  const R = stickRadius();
  const ox = stick.active ? stick.ox : W - 190, oy = stick.active ? stick.oy : H - 170;
  let kx = ox, ky = oy;
  if (stick.active) { const dx = stick.x - ox, dy = stick.y - oy, d = Math.hypot(dx, dy), m = Math.min(d, R); if (d > 0) { kx = ox + dx / d * m; ky = oy + dy / d * m; } }
  ctx.globalAlpha = stick.active ? 0.95 : 0.65;
  ctx.fillStyle = 'rgba(30,34,24,0.45)'; ctx.beginPath(); ctx.arc(ox, oy, R + 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(241,234,210,0.6)'; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; ctx.fillStyle = 'rgba(241,234,210,0.6)'; ctx.beginPath(); ctx.moveTo(ox + Math.cos(a) * (R + 8), oy + Math.sin(a) * (R + 8)); ctx.lineTo(ox + Math.cos(a + 0.12) * (R - 6), oy + Math.sin(a + 0.12) * (R - 6)); ctx.lineTo(ox + Math.cos(a - 0.12) * (R - 6), oy + Math.sin(a - 0.12) * (R - 6)); ctx.fill(); }
  ctx.fillStyle = 'rgba(181,194,122,0.92)'; ctx.beginPath(); ctx.arc(kx, ky, 38 + touchRadiusExtra, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(20,24,14,0.8)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); ctx.translate(kx, ky); ctx.scale(0.75, 0.75); drawPlayerPlaneIcon('#3f4b2a'); ctx.restore();
  ctx.globalAlpha = 1;
  if (!stick.active) text('PILOTAR', ox, oy + R + 32, 18, '#fff1c2');
  const rollReady = p.rollCd <= 0;
  ctx.fillStyle = 'rgba(12,14,10,0.6)'; roundRect(ox - 62, oy - R - 44, 124, 26, 8); ctx.fill();
  text(rollReady ? 'ROLAR: PRONTO' : 'ROLAR...', ox, oy - R - 31, 16, rollReady ? '#9be37a' : '#d9d1b6', 'center', 'normal');
}
const BTN_W = 500, BTN_H = 296;
function drawButtons(firing, ready, ring) {
  const p = state.p, f = btn.fire;
  ctx.fillStyle = firing ? 'rgba(200,120,30,0.55)' : 'rgba(30,34,24,0.5)'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,211,107,0.85)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.save(); ctx.translate(f.x, f.y - 8); ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.moveTo(-32, 0); ctx.lineTo(-10, 0); ctx.moveTo(32, 0); ctx.lineTo(10, 0); ctx.moveTo(0, -32); ctx.lineTo(0, -10); ctx.moveTo(0, 32); ctx.lineTo(0, 10); ctx.stroke();
  ctx.restore();
  text('TIRO', f.x, f.y + 50, 20, '#fff1c2');
  weaponTag(f.x, f.y - f.r - 16, GUN_NAMES[state.gunL - 1], state.wlvl);
  const b = btn.bomb;
  ctx.fillStyle = 'rgba(30,34,24,0.5)'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(241,234,210,0.3)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = ready ? 'rgba(255,211,107,0.9)' : '#ff8a5c'; ctx.beginPath();
  ctx.arc(b.x, b.y, b.r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ring); ctx.stroke();
  ctx.save(); ctx.translate(b.x, b.y - 8); ctx.rotate(Math.PI / 2 - 0.3);
  ctx.fillStyle = '#c9c19a'; ctx.strokeStyle = '#2a2a22'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-30, -10); ctx.lineTo(-30, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#a8392c'; ctx.fillRect(4, -9, 4, 18);
  ctx.restore();
  text('BOMBA', b.x, b.y + 42, 18, '#fff1c2');
  weaponTag(b.x + 20, b.y - b.r - 16, BOMB_NAMES[state.bombL - 1], state.wlvl);
}
function weaponTag(x, y, name, lvl) { // the ammunition in use, and its level, above its button
  const s = `Nv${lvl} · ${name}`; ctx.font = `bold 14px ${FONT}`; const w = ctx.measureText(s).width + 18;
  ctx.fillStyle = 'rgba(12,14,10,0.8)'; roundRect(x - w / 2, y - 12, w, 24, 8); ctx.fill();
  text(s, x, y, 14, lvl > 1 ? '#ffd36b' : '#f1ead2');
}
function drawRotate() {
  ctx.fillStyle = 'rgba(10,12,8,0.92)'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, H / 2 - 40); ctx.rotate(-Math.PI / 2 * ((Math.sin(clock.now() * 2) + 1) / 2));
  ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 6; roundRect(-45, -80, 90, 160, 14); ctx.stroke(); ctx.restore();
  text('Gire o celular (deitado)', W / 2, H / 2 + 110, 34, '#f1ead2');
}

// The figures scene: every kind side by side in play's look, with its name under it.
function drawFigures() {
  const t = clock.now();
  ctx.fillStyle = grad(0, H, ['#5f84a3', '#9fb3b8', '#e6cd9a']); ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = grad(H - 220, H, ['#748448', '#3e4628']); ctx.fillRect(0, H - 220, W * 0.62, 220);
  ctx.fillStyle = grad(H - 220, H, ['#3a7484', '#1c3d48']); ctx.fillRect(W * 0.62, H - 220, W * 0.38, 220);
  textShadow('Céu de Fogo: as figuras', W / 2, 36, 30, '#ffd36b');
  if (params.get('roll')) { // check only: each plane through its roll, side, banked, from above, belly, upside down
    const angs = [0, 0.7, 1.57, -1.0, 3.14], lab = ['de lado', 'inclinado', 'de cima', 'de baixo', 'invertido'];
    for (let i = 0; i < 3; i++) for (let j = 0; j < angs.length; j++) {
      ctx.save(); ctx.translate(W * (0.11 + j * 0.195), 150 + i * 170); ctx.scale(1.6, 1.6); drawPlane3D(i, t, false, angs[j]); ctx.restore();
      if (i === 0) textShadow(lab[j], W * (0.11 + j * 0.195), 80, 20, '#fff8e0');
    }
    return;
  }
  const S = 1.9, put = (x, y, fn, name, ny) => { ctx.save(); ctx.translate(x, y); ctx.scale(S, S); fn(); ctx.restore(); textShadow(name, x, ny, 24, '#fff8e0'); };
  put(W * 0.18, 210, () => drawPlayerPlane(t), NAMES.player, 290);
  put(W * 0.45, 210, () => drawFighter(t), NAMES.fighter, 290);
  put(W * 0.76, 210, () => drawBomber(t), NAMES.bomber, 300);
  put(W * 0.30, 345, () => drawHeavyPlane(t), 'Trovão (caça pesado)', 405);
  put(W * 0.64, 345, () => drawDivePlane(t), 'Martelo (bomb. de mergulho)', 405);
  put(W * 0.14, H - 220, () => drawFlak(-0.8), NAMES.flak, H - 190);
  put(W * 0.40, H - 220, () => drawTank(-0.5), NAMES.tank, H - 190);
  put(W * 0.80, H - 220, () => drawShip(-0.6, t), NAMES.ship, H - 190);
}

// ---- Loop: fixed step, frame time clamped ---------------------------------------------
function step() {
  if(events.length>512)events.splice(0,256);
  if (pressed('KeyM')) { setMuted(!muted); hit.delete('KeyM'); }
  layout();
  scenes[scene].update(STEP); hit.clear(); uiTap = false;
}
let last, acc = 0, ALPHA = 1; // ALPHA: how far the frame is between the last two steps
function tick() {
  if (suitePaused) return;
  const now = clock.now();
  acc += Math.min(now - last, 0.25); last = now; // a stall never fast-forwards the game
  while (acc >= STEP) { step(); acc -= STEP; }
  ALPHA = acc / STEP;
  drawFrame();
}
function drawFrame() { layout(); ctx.setTransform(...baseTransform); scenes[scene].draw(); drawFps(); }
// The fps readout: show_fps in config.js is the default; the switch in the pause menu overrides it and is kept.
let fpsChoice = (() => { try { const v = localStorage.getItem('ceu-de-fogo-fps'); return v === null ? null : v === '1'; } catch (_) { return null; } })();
const suiteFPS=window.parent?.SuiteFPS;
const fpsOn = () => suiteFPS?.enabled ?? fpsChoice ?? !!tune.show_fps;
function setFpsShown(on) {
  if(suiteFPS)suiteFPS.set(on);
  else {
    fpsChoice=on;
    try { localStorage.setItem('ceu-de-fogo-fps',on?'1':'0'); } catch {}
  }
  events.push({type:'fps',on});
}
const fpsBtn = () => ({ x: W / 2 - 220, y: H / 2 + 80, w: 440, h: 56 });
const menuBtn = () => ({ x: W / 2 - 220, y: H / 2 + 170, w: 440, h: 52 });
const hRetryBtn = () => ({ x: W / 2 - 220, y: H / 2 + 238, w: 440, h: 52 });
function drawFps() { // for testing on a phone: frames a second, the canvas's real size and the graphics chip
  if (!fpsOn() || CHECK) return;
  const s = `${perf.fps} fps · ${canvas.width}x${canvas.height} · nível ${qLevel} · ${perf.gpu.slice(0, 40)}`;
  ctx.font = `normal 13px ${FONT}`; const w = ctx.measureText(s).width + 12;
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(W - w - 8, H - 22, w, 18); text(s, W - 14, H - 13, 13, perf.fps >= 55 ? '#9be37a' : perf.fps >= 30 ? '#ffd36b' : '#ff8a6a', 'right', 'normal');
}
let suitePaused=true, frameId, timerId;
function frame() {
  if(suitePaused)return;
  measureFrame();tick();frameId=requestAnimationFrame(frame);
}
window.setFlightActive=function(active){
  if(active===!suitePaused)return;
  suitePaused=!active;
  if(active){
    fit();last=clock.now();
    Object.assign(perf,{last:performance.now(),acc:0,n:0,fps:0,since:performance.now()});
    frameId=requestAnimationFrame(frame);
    timerId=setInterval(timer,50);
    if(audio)audio.ac.resume().catch(()=>{});
  }else{
    hCheckpoint();
    clearCaches();hChunks.clear();hMini=null;hMiniKey='';
    cancelAnimationFrame(frameId);clearInterval(timerId);
    down.clear();hit.clear();pointers.clear();stick.active=false;uiTap=false;flick=null;
    if(audio)audio.ac.suspend().catch(()=>{});
  }
};
// A headless browser on a time budget runs timers but almost no animation frames: a timer
// ticks when no frame has come for 100 ms on a visible page; a hidden tab stays paused.
function timer() { if (document.visibilityState === 'visible' && clock.now() - last > 0.1) tick(); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible' && scene === 'play') scene = 'pause'; });

// ---- What a check can read and drive (?manual=1 stops the loop; players never see it) ----
window.game = {
  get scene() { return scene; },
  get state() { return state; },
  press(code) { hit.add(code); },
  hold(code, on) { on ? down.add(code) : down.delete(code); },
  get events() { return events; }, // the loop steps; a check empties it
  step(n = 1, draw = true, alpha = 1) {
    for (let i = 0; i < n; i++) step();
    if (draw) { ALPHA = alpha; drawFrame(); }
  },
};

reset();
scene = params.get('scene') || 'title';
last = clock.now();
if (params.get('manual') === '1') drawFrame();
// O menu inicia o loop após carregar os dois modos.
