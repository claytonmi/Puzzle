// PROTOTYPE - NOT FOR PRODUCTION
// RESGATE: Céu de Fogo's helicopter mode. A map seen from above (and a little from the south, so
// anything with height leans up the screen), with objectives: knock out the defences, break open the
// prison camps, winch the hostages aboard and carry them to the helipad. Three maps: cidade, deserto,
// neve, each built from its data below with a fixed seed. It shares the page's loop, input, sound,
// particles, camera (camX, camY, sx, sy, PPU) and drawing helpers with the plane mode.
// World: x east, y north (up the screen), in units; angles counter-clockwise from east.

const H_LEAN = 0.55; // looks only: how far up the screen one unit of height shows
const H_ALT = 9;     // looks only: the helicopter's height over its shadow
const H_CH = 64;     // the ground is drawn once per 64-unit chunk and copied
const HSAVE_KEY = 'ceu-de-fogo-heli';

// ---- The maps: what each one asks, and what defends it ----------------------------------
// goals: kind (a unit kind, or 'rescue' for hostages brought to the helipad), how many, the line shown.
const HMAPS = [
  { key: 'city', name: 'CIDADE', place: 'Porto de Vila Nova', look: 'city', w: 560, h: 520, seed: 311,
    brief: 'O porto foi tomado. Cale as defesas antiaéreas, derrube o radar e leve os reféns ao heliponto.',
    goals: [{ kind: 'aa', n: 4, text: 'Destrua as baterias antiaéreas' }, { kind: 'radar', n: 1, text: 'Destrua o radar' }, { kind: 'rescue', n: 6, camps: 2, text: 'Resgate os reféns' }],
    extra: { tank: 2, jeep: 4, soldier: 10 }, drums: 5, kits: 3 },
  { key: 'desert', name: 'DESERTO', place: 'Vale das Dunas', look: 'desert', w: 620, h: 560, seed: 523,
    brief: 'Lançadores de mísseis guardam os depósitos de combustível do inimigo. Destrua tudo e salve os prisioneiros.',
    goals: [{ kind: 'sam', n: 3, text: 'Destrua os lançadores de mísseis' }, { kind: 'depot', n: 2, text: 'Destrua os depósitos de combustível' }, { kind: 'rescue', n: 8, camps: 3, text: 'Resgate os prisioneiros' }],
    extra: { tank: 3, jeep: 5, soldier: 12, aa: 3 }, drums: 6, kits: 3 },
  { key: 'snow', name: 'NEVE', place: 'Passo do Lobo Branco', look: 'snow', w: 640, h: 600, seed: 877,
    brief: 'Uma base nas montanhas geladas guia o inimigo por radar. Derrube os radares e os tanques e salve os reféns.',
    goals: [{ kind: 'radar', n: 2, text: 'Destrua os radares' }, { kind: 'tank', n: 5, text: 'Destrua os tanques' }, { kind: 'rescue', n: 10, camps: 4, text: 'Resgate os reféns' }],
    extra: { jeep: 4, soldier: 12, aa: 4, sam: 2 }, drums: 7, kits: 4 },
];
const HLOOK = {
  city: { base: '#7f876f', blobs: ['#727b62', '#8b9278', '#6c7560'], road: '#4b4c49', line: '#d8c86a', side: '#a5a296', water: ['#3f6f7c', '#2b5260'], tree: ['#4f6a34', '#5f7b3e', '#3f5a2a'] },
  desert: { base: '#d2b47c', blobs: ['#c7a56b', '#dcc08c', '#bd9a60', '#e2c995'], road: '#a88654', line: null, side: '#c9ae80', water: ['#3f8a8e', '#2d6a70'], tree: ['#5f7a36', '#6f8a40'] },
  snow: { base: '#e6ecf0', blobs: ['#d5dfe6', '#f3f6f8', '#c9d5de', '#dfe7ec'], road: '#b9bfc6', line: null, side: '#d0d7dd', water: ['#bcd3df', '#a6c2d1'], tree: ['#2f4a34', '#3a5a3e', '#27402c'] },
};
const HNAMES = { aa: 'Bateria antiaérea', sam: 'Lançador de mísseis', tank: 'Tanque', jeep: 'Jipe armado', soldier: 'Soldado', radar: 'Radar', depot: 'Depósito de combustível', camp: 'Prisão' };
const HRAD = { tank: 3.4, jeep: 2.3, soldier: 1.3, aa: 3.4, sam: 3.6, radar: 4.6, depot: 5.6, camp: 6 }; // hit radius
const HFIRE = { aa: 1, sam: 1, tank: 1, jeep: 1, soldier: 1 }; // the kinds that shoot back

let HS = null;      // the mission in play
let hWorld = null;  // the map built for it (layout, decor, roads), kept for the map screen too
const hChunks = new Map();
let hMini = null, hMiniKey = '';

// ---- Building a map from its data --------------------------------------------------------
function hPath(pts) { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, L, len: L[L.length - 1] }; }
function hPathAt(P, s) {
  s = Math.max(0, Math.min(P.len, s)); let i = 1;
  while (i < P.L.length - 1 && P.L[i] < s) i++;
  const a = P.pts[i - 1], b = P.pts[i], f = (s - P.L[i - 1]) / ((P.L[i] - P.L[i - 1]) || 1);
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])];
}
function hInWater(w, x, y, pad = 0) {
  for (const q of w.water) {
    if (q.type === 'rect' ? x > q.x - pad && x < q.x + q.w + pad && y > q.y - pad && y < q.y + q.h + pad
      : ((x - q.x) / (q.rx + pad)) ** 2 + ((y - q.y) / (q.ry + pad)) ** 2 < 1) return true;
  }
  return false;
}
function hBuild(mi) {
  const M = HMAPS[mi], R = prng(M.seed), w = { M, mi, w: M.w, h: M.h, roads: [], water: [], blobs: [], decor: [], blocks: [], spots: [], units: [], hostages: [], items: [], pad: null };
  const look = M.look;
  // ground shading: big soft patches
  for (let i = 0; i < (M.w * M.h) / 900; i++) w.blobs.push({ x: R() * M.w, y: R() * M.h, rx: 14 + R() * 46, ry: 8 + R() * 26, c: HLOOK[look].blobs[(R() * HLOOK[look].blobs.length) | 0] });
  // roads and water
  const wavy = (x0, y0, x1, y1, amp) => { const pts = [], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 18), ph = R() * 6; for (let i = 0; i <= n; i++) { const f = i / n, nx = -(y1 - y0), ny = x1 - x0, l = Math.hypot(nx, ny), o = Math.sin(f * 7 + ph) * amp + Math.sin(f * 17 + ph * 2) * amp * 0.3; pts.push([x0 + (x1 - x0) * f + nx / l * o, y0 + (y1 - y0) * f + ny / l * o]); } return pts; };
  if (look === 'city') {
    const xs = [], ys = [];
    for (let x = 40; x < M.w; x += 90) { xs.push(x); w.roads.push({ w: 9, P: hPath([[x, -12], [x, M.h + 12]]) }); }
    for (let y = 40; y < M.h; y += 90) { ys.push(y); w.roads.push({ w: 9, P: hPath([[-12, y], [M.w + 12, y]]) }); }
    const cy = ys[2] + 45; w.water.push({ type: 'rect', x: -20, y: cy - 11, w: M.w + 40, h: 22 }); w.canal = cy; // a canal across the city; the avenues cross it on bridges
    const edges = v => [[2, v[0] - 7], ...v.slice(0, -1).map((a, i) => [a + 7, v[i + 1] - 7]), [v[v.length - 1] + 7, (v === xs ? M.w : M.h) - 2]];
    for (const [ax, bx] of edges(xs)) for (const [ay, by] of edges(ys)) {
      const parts = ay < cy + 11 && by > cy - 11 ? [[ay, cy - 14], [cy + 14, by]] : [[ay, by]];
      for (const [qa, qb] of parts) if (qb - qa > 8 && bx - ax > 8) w.blocks.push({ x: ax, y: qa, w: bx - ax, h: qb - qa, park: R() < 0.16 });
    }
    w.pad = { x: 85, y: 85 }; for (const b of w.blocks) if (85 > b.x && 85 < b.x + b.w && 85 > b.y && 85 < b.y + b.h) { b.base = true; b.park = false; }
  } else {
    w.pad = { x: 62, y: 62 };
    w.roads.push({ w: 8, P: hPath(wavy(-10, 62, M.w + 10, M.h * 0.45, 18)) });
    w.roads.push({ w: 8, P: hPath(wavy(M.w * 0.35, -10, M.w * 0.55, M.h + 10, 22)) });
    w.roads.push({ w: 7, P: hPath(wavy(M.w * 0.2, M.h + 10, M.w + 10, M.h * 0.8, 14)) });
    if (look === 'desert') for (let i = 0; i < 2; i++) w.water.push({ type: 'ell', x: M.w * (0.3 + 0.4 * i) + R() * 40, y: M.h * (0.7 - 0.45 * i) + R() * 30, rx: 22 + R() * 10, ry: 13 + R() * 6 });
    else w.water.push({ type: 'ell', x: M.w * 0.7, y: M.h * 0.3, rx: 46, ry: 28, ice: true });
  }
  // places for units: away from the helipad, the water, the edges and each other
  const spot = (minPad = 85, gap = 24) => {
    for (let k = 0; k < 400; k++) {
      const x = 20 + R() * (M.w - 40), y = 20 + R() * (M.h - 40);
      if (Math.hypot(x - w.pad.x, y - w.pad.y) < minPad || hInWater(w, x, y, 6)) continue;
      if (w.spots.some(s => Math.hypot(s.x - x, s.y - y) < gap)) continue;
      if (look === 'city' && w.roads.some(r => r.P.pts.length === 2 && (Math.abs(r.P.pts[0][0] - r.P.pts[1][0]) < 1 ? Math.abs(x - r.P.pts[0][0]) < 9 : Math.abs(y - r.P.pts[0][1]) < 9))) continue;
      const s = { x, y }; w.spots.push(s); return s;
    }
    const s = { x: 40 + R() * (M.w - 80), y: M.h - 40 }; w.spots.push(s); return s;
  };
  let id = 1;
  const unit = (kind, x, y, goal) => { const u = { id: id++, kind, x, y, a: R() * 6.28, aim: R() * 6.28, hp: tune['h_' + kind + '_hp'], goal: !!goal, cd: 1 + R() * 2, hitT: 0, dead: false, home: { x, y }, ph: R() * 6 }; u.hp0 = u.hp; w.units.push(u); return u; };
  const onRoad = (kind, goal) => { // a vehicle patrols back and forth along a stretch of road
    for (let k = 0; k < 200; k++) {
      const r = w.roads[(R() * w.roads.length) | 0], s = 30 + R() * (r.P.len - 60), [x, y] = hPathAt(r.P, s);
      if (x < 15 || y < 15 || x > M.w - 15 || y > M.h - 15 || Math.hypot(x - w.pad.x, y - w.pad.y) < 95 || hInWater(w, x, y, 4)) continue;
      const u = unit(kind, x, y, goal); u.path = r.P; u.s = s; u.s0 = Math.max(10, s - 35 - R() * 30); u.s1 = Math.min(r.P.len - 10, s + 35 + R() * 30); u.dir = R() < 0.5 ? 1 : -1;
      w.spots.push({ x, y }); return u;
    }
  };
  const squad = (n, cx, cy, r) => { for (let i = 0; i < n; i++) unit('soldier', cx + (R() - 0.5) * r * 2, cy + (R() - 0.5) * r * 2); };
  for (const g of M.goals) {
    if (g.kind === 'rescue') {
      for (let c = 0; c < g.camps; c++) {
        const per = Math.floor(g.n / g.camps) + Number(c < g.n % g.camps);
        const s = spot(110, 40), camp = unit('camp', s.x, s.y, false);
        for (let i = 0; i < per; i++) w.hostages.push({ x: s.x + (i % 3 - 1) * 2.4, y: s.y - 3 + Math.floor(i / 3) * 2.2, camp: camp.id, free: false, st: 'wait', t: 0, ph: R() * 6 });
        squad(3, s.x, s.y, 12);
      }
    } else if (g.kind === 'tank' || g.kind === 'jeep') for (let i = 0; i < g.n; i++) onRoad(g.kind, true);
    else for (let i = 0; i < g.n; i++) { const s = spot(); unit(g.kind, s.x, s.y, true); if (g.kind !== 'sam') squad(2, s.x, s.y, 9); }
  }
  for (const [kind, n] of Object.entries(M.extra)) for (let i = 0; i < n; i++) {
    if (kind === 'tank' || kind === 'jeep') onRoad(kind, false);
    else if (kind === 'soldier') { const s = spot(70, 14); unit('soldier', s.x, s.y); }
    else { const s = spot(); unit(kind, s.x, s.y); }
  }
  for (let i = 0; i < M.drums + M.kits; i++) { const s = spot(50, 18); w.items.push({ kind: i < M.drums ? 'fuel' : 'kit', x: s.x, y: s.y, taken: false }); }
  // scenery: buildings, trees, rocks; never over a unit, the helipad or the water
  const clear = (x, y, r) => !w.spots.some(s => Math.hypot(s.x - x, s.y - y) < r) && Math.hypot(x - w.pad.x, y - w.pad.y) > 26 + r && !hInWater(w, x, y, 3);
  const roadNear = (x, y, d) => w.roads.some(r => { for (let s = 0; s < r.P.len; s += 6) { const [px, py] = hPathAt(r.P, s); if (Math.abs(px - x) < d && Math.abs(py - y) < d) return true; } return false; });
  if (look === 'city') {
    const walls = ['#b9a48a', '#a98d73', '#c4b8a2', '#9a8f86', '#b07a62', '#8f969c'];
    for (const b of w.blocks) {
      if (b.base) continue;
      if (b.park) { for (let i = 0; i < b.w * b.h / 60; i++) { const x = b.x + 3 + R() * (b.w - 6), y = b.y + 3 + R() * (b.h - 6); if (clear(x, y, 9)) w.decor.push({ t: 'tree', x, y, r: 2.4 + R() * 1.6, h: 4 + R() * 3, c: (R() * 3) | 0 }); } continue; }
      const nx = Math.max(1, Math.round(b.w / 26)), ny = Math.max(1, Math.round(b.h / 26)), lw = b.w / nx, lh = b.h / ny;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const x = b.x + i * lw + 1.5 + R() * 2, y = b.y + j * lh + 1.5 + R() * 2, bw = lw - 3 - R() * 4, bd = lh - 3 - R() * 4;
        if (!clear(x + bw / 2, y + bd / 2, 13 + Math.max(bw, bd) / 2)) continue;
        const c = walls[(R() * walls.length) | 0];
        w.decor.push({ t: 'bldg', x, y, w: bw, d: bd, h: 4 + R() * 13, wall: c, roof: R() < 0.5 ? '#5d5a55' : '#6e6a62', seed: (R() * 1e6) | 0 });
      }
    }
  } else if (look === 'desert') {
    for (let i = 0; i < 70; i++) { const x = R() * M.w, y = R() * M.h; w.blobs.push({ x, y, rx: 30 + R() * 50, ry: 4 + R() * 5, c: R() < 0.5 ? 'rgba(160,120,70,0.35)' : 'rgba(250,230,190,0.45)', dune: true }); }
    for (const q of w.water) for (let i = 0; i < 14; i++) { const a = R() * 6.28, x = q.x + Math.cos(a) * (q.rx + 4 + R() * 8), y = q.y + Math.sin(a) * (q.ry + 4 + R() * 6); if (clear(x, y, 6)) w.decor.push({ t: 'palm', x, y, h: 6 + R() * 3, a: R() * 6 }); }
    for (let v = 0; v < 3; v++) { const cx = 80 + R() * (M.w - 160), cy = 80 + R() * (M.h - 160); for (let i = 0; i < 6; i++) { const x = cx + (R() - 0.5) * 50, y = cy + (R() - 0.5) * 40, bw = 7 + R() * 7, bd = 6 + R() * 6; if (clear(x + bw / 2, y + bd / 2, 12) && !roadNear(x + bw / 2, y + bd / 2, 8)) w.decor.push({ t: 'bldg', x, y, w: bw, d: bd, h: 3 + R() * 3, wall: '#c9a77a', roof: '#d8bd92', seed: (R() * 1e6) | 0, adobe: true }); } }
    for (let i = 0; i < 90; i++) { const x = R() * M.w, y = R() * M.h; if (clear(x, y, 5) && !roadNear(x, y, 6)) w.decor.push({ t: R() < 0.45 ? 'rock' : 'scrub', x, y, r: 1.2 + R() * 2.6, h: 1 + R() * 2, seed: (R() * 1e6) | 0 }); }
  } else {
    for (let f = 0; f < 9; f++) { const cx = R() * M.w, cy = R() * M.h, n = 14 + R() * 20; for (let i = 0; i < n; i++) { const x = cx + (R() - 0.5) * 70, y = cy + (R() - 0.5) * 50; if (clear(x, y, 7) && !roadNear(x, y, 6)) w.decor.push({ t: 'pine', x, y, r: 2.2 + R() * 1.6, h: 6 + R() * 5 }); } }
    for (let v = 0; v < 2; v++) { const cx = 90 + R() * (M.w - 180), cy = 90 + R() * (M.h - 180); for (let i = 0; i < 5; i++) { const x = cx + (R() - 0.5) * 44, y = cy + (R() - 0.5) * 34, bw = 7 + R() * 5, bd = 6 + R() * 4; if (clear(x + bw / 2, y + bd / 2, 12) && !roadNear(x + bw / 2, y + bd / 2, 8)) w.decor.push({ t: 'bldg', x, y, w: bw, d: bd, h: 4 + R() * 3, wall: '#7a5a42', roof: '#eef2f5', seed: (R() * 1e6) | 0, cabin: true }); } }
    for (let i = 0; i < 60; i++) { const x = R() * M.w, y = R() * M.h; if (clear(x, y, 5) && !roadNear(x, y, 6)) w.decor.push({ t: 'rock', x, y, r: 1.5 + R() * 3, h: 1.5 + R() * 2.5, seed: (R() * 1e6) | 0, snow: true }); }
  }
  w.decor.sort((a, b) => b.y - a.y); // the far (north) ones first, so nearer ones cover them
  return w;
}

// ---- Drawing the map (world coordinates, y up: the caller flips the context) ----------------
function hPaint(w, x0, y0, x1, y1, mini) {
  const L = HLOOK[w.M.look], inBox = (x, y, r) => x + r > x0 && x - r < x1 && y + r > y0 && y - r < y1;
  ctx.fillStyle = L.base; ctx.fillRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2);
  if (!mini) for (const b of w.blobs) if (inBox(b.x, b.y, b.rx)) { ctx.globalAlpha = b.dune ? 1 : 0.5; ctx.fillStyle = b.c; ctx.beginPath(); ctx.ellipse(b.x, b.y, b.rx, b.ry, 0, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  for (const b of w.blocks) if (inBox(b.x + b.w / 2, b.y + b.h / 2, Math.max(b.w, b.h))) {
    ctx.fillStyle = b.park ? '#6d8a4c' : b.base ? '#9c9a90' : L.side; ctx.fillRect(b.x, b.y, b.w, b.h);
    if (!mini && !b.park) { ctx.strokeStyle = 'rgba(60,60,55,0.25)'; ctx.lineWidth = 0.4; ctx.strokeRect(b.x + 0.6, b.y + 0.6, b.w - 1.2, b.h - 1.2); }
  }
  for (const q of w.water) {
    ctx.fillStyle = mini ? L.water[0] : (() => { const g = ctx.createLinearGradient(0, (q.y || 0) - 30, 0, (q.y || 0) + 30); g.addColorStop(0, L.water[0]); g.addColorStop(1, L.water[1]); return g; })();
    ctx.beginPath(); q.type === 'rect' ? ctx.rect(q.x, q.y, q.w, q.h) : ctx.ellipse(q.x, q.y, q.rx, q.ry, 0, 0, 7); ctx.fill();
    if (mini) continue;
    ctx.strokeStyle = q.ice ? 'rgba(255,255,255,0.7)' : 'rgba(225,215,180,0.8)'; ctx.lineWidth = 1.6; ctx.stroke(); // shore
    if (q.ice) { ctx.strokeStyle = 'rgba(120,150,170,0.45)'; ctx.lineWidth = 0.4; ctx.beginPath(); for (let i = 0; i < 9; i++) { const a = i * 0.7; ctx.moveTo(q.x, q.y); ctx.lineTo(q.x + Math.cos(a) * q.rx * 0.8, q.y + Math.sin(a * 1.3) * q.ry * 0.8); } ctx.stroke(); }
    else { ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 0.5; ctx.beginPath(); const yy = q.type === 'rect' ? q.y + q.h / 2 : q.y; for (let x = Math.max(x0, (q.x || 0) - 60); x < x1; x += 9) { ctx.moveTo(x, yy + Math.sin(x) * 3); ctx.lineTo(x + 4, yy + Math.sin(x) * 3 + 0.4); } ctx.stroke(); }
  }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const r of w.roads) {
    ctx.strokeStyle = L.road; ctx.lineWidth = mini ? r.w * 1.6 : r.w; ctx.beginPath(); r.P.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
    if (mini) continue;
    if (L.line) { ctx.strokeStyle = L.line; ctx.lineWidth = 0.4; ctx.setLineDash([3, 4]); ctx.stroke(); ctx.setLineDash([]); }
    else { ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 0.6; for (const o of [-1.8, 1.8]) { ctx.beginPath(); r.P.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x + o * 0.3, y + o) : ctx.moveTo(x + o * 0.3, y + o))); ctx.stroke(); } } // tyre tracks
  }
  if (w.canal !== undefined && !mini) { // the bridges' rails where the avenues cross the canal
    ctx.strokeStyle = '#d8d4c8'; ctx.lineWidth = 0.8;
    for (const r of w.roads) { const [a, b] = r.P.pts; if (r.P.pts.length !== 2 || Math.abs(a[0] - b[0]) > 1) continue; ctx.beginPath(); ctx.moveTo(a[0] - 5, w.canal - 12); ctx.lineTo(a[0] - 5, w.canal + 12); ctx.moveTo(a[0] + 5, w.canal - 12); ctx.lineTo(a[0] + 5, w.canal + 12); ctx.stroke(); }
  }
  ctx.lineCap = 'butt';
  // the helipad: a concrete square, its H, its lights
  const p = w.pad;
  ctx.fillStyle = '#a7a59c'; ctx.fillRect(p.x - 15, p.y - 15, 30, 30);
  if (!mini) {
    ctx.strokeStyle = 'rgba(40,40,36,0.35)'; ctx.lineWidth = 0.6; ctx.strokeRect(p.x - 15, p.y - 15, 30, 30);
    ctx.strokeStyle = '#f3f0e6'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, 7); ctx.stroke();
    ctx.fillStyle = '#ffd34a'; ctx.fillRect(p.x - 4.5, p.y - 5, 2, 10); ctx.fillRect(p.x + 2.5, p.y - 5, 2, 10); ctx.fillRect(p.x - 2.5, p.y - 1, 5, 2);
    for (const [dx, dy] of [[-14, -14], [14, -14], [-14, 14], [14, 14]]) { ctx.fillStyle = '#9be37a'; ctx.beginPath(); ctx.arc(p.x + dx, p.y + dy, 0.7, 0, 7); ctx.fill(); }
  }
  // scenery: shadows first (cast to the south-east), then the things themselves, far ones first
  const vis = w.decor.filter(d => inBox(d.x + (d.w || 0) / 2, d.y + (d.d || 0) / 2 + (d.h || 0) * H_LEAN / 2, (d.w || d.r || 4) + (d.d || 0) + (d.h || 0)));
  if (mini) { for (const d of vis) { ctx.fillStyle = d.t === 'bldg' ? 'rgba(60,56,50,0.75)' : d.t === 'pine' || d.t === 'tree' || d.t === 'palm' ? 'rgba(40,70,40,0.7)' : 'rgba(90,86,80,0.5)'; d.t === 'bldg' ? ctx.fillRect(d.x, d.y, d.w, d.d) : ctx.fillRect(d.x - 1.5, d.y - 1.5, 3, 3); } return; }
  for (const d of vis) {
    const sh = 'rgba(25,28,22,0.26)'; ctx.fillStyle = sh;
    if (d.t === 'bldg') { const k = d.h * 0.45, j = d.h * 0.25; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + d.w, d.y); ctx.lineTo(d.x + d.w + k, d.y - j); ctx.lineTo(d.x + d.w + k, d.y + d.d - j); ctx.lineTo(d.x + d.w, d.y + d.d); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.ellipse(d.x + d.h * 0.3, d.y - d.h * 0.15, (d.r || 2) * 1.1, (d.r || 2) * 0.7, 0, 0, 7); ctx.fill(); }
  }
  for (const d of vis) hDecor(d, L);
}
function hDecor(d, L) {
  const up = d.h * H_LEAN;
  if (d.t === 'bldg') {
    const R = prng(d.seed);
    ctx.fillStyle = d.wall; ctx.fillRect(d.x, d.y, d.w, up); // the south wall, facing us
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(d.x, d.y, d.w, up);
    const floors = Math.max(1, Math.floor(d.h / 3.2)), fh = up / floors;
    ctx.fillStyle = d.cabin ? 'rgba(255,220,150,0.6)' : 'rgba(40,52,62,0.75)';
    if (!d.adobe) for (let f = 0; f < floors; f++) for (let x = d.x + 1; x < d.x + d.w - 1.2; x += 2.4) ctx.fillRect(x, d.y + f * fh + fh * 0.3, 1.1, fh * 0.45);
    else { ctx.fillStyle = '#4a3424'; ctx.fillRect(d.x + d.w * 0.4, d.y, 1.4, up * 0.7); }
    ctx.fillStyle = d.roof; ctx.fillRect(d.x, d.y + up, d.w, d.d); // the roof
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 0.4; ctx.strokeRect(d.x + 0.4, d.y + up + 0.4, d.w - 0.8, d.d - 0.8);
    if (d.cabin) { ctx.strokeStyle = 'rgba(150,170,185,0.6)'; ctx.beginPath(); ctx.moveTo(d.x, d.y + up + d.d / 2); ctx.lineTo(d.x + d.w, d.y + up + d.d / 2); ctx.stroke(); }
    else if (!d.adobe) for (let i = 0; i < 2; i++) { ctx.fillStyle = R() < 0.5 ? '#8c8a84' : '#9b968c'; const ax = d.x + 1 + R() * (d.w - 4), ay = d.y + up + 1 + R() * (d.d - 4); ctx.fillRect(ax, ay, 2.2, 1.6); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(ax, ay - 0.4, 2.2, 0.4); }
    return;
  }
  if (d.t === 'tree') { const c = L.tree[d.c % L.tree.length]; ctx.fillStyle = '#4a3a26'; ctx.fillRect(d.x - 0.3, d.y, 0.6, up); ell2(d.x, d.y + up, d.r, c); ell2(d.x - d.r * 0.3, d.y + up + d.r * 0.3, d.r * 0.55, 'rgba(255,255,220,0.16)'); return; }
  if (d.t === 'pine') {
    for (let k = 0; k < 3; k++) ell2(d.x, d.y + up * (0.35 + k * 0.32), d.r * (1 - k * 0.27), L.tree[k % L.tree.length]);
    ell2(d.x - d.r * 0.25, d.y + up * 0.75, d.r * 0.35, 'rgba(255,255,255,0.75)'); ell2(d.x + d.r * 0.3, d.y + up * 0.4, d.r * 0.3, 'rgba(255,255,255,0.6)'); return;
  }
  if (d.t === 'palm') {
    ctx.strokeStyle = '#7a5a36'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + 0.6, d.y + up); ctx.stroke();
    ctx.strokeStyle = '#4f7a2e'; ctx.lineWidth = 0.9; ctx.beginPath(); for (let i = 0; i < 7; i++) { const a = d.a + i * 0.9; ctx.moveTo(d.x + 0.6, d.y + up); ctx.lineTo(d.x + 0.6 + Math.cos(a) * 3.2, d.y + up + Math.sin(a) * 2.4); } ctx.stroke(); return;
  }
  if (d.t === 'rock') {
    const R = prng(d.seed); ctx.fillStyle = '#8a8378'; ctx.beginPath();
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, rr = d.r * (0.7 + R() * 0.4); ctx.lineTo(d.x + Math.cos(a) * rr, d.y + up * 0.5 + Math.sin(a) * rr * 0.75); } ctx.closePath(); ctx.fill();
    ell2(d.x - d.r * 0.25, d.y + up * 0.5 + d.r * 0.25, d.r * 0.45, d.snow ? 'rgba(255,255,255,0.85)' : 'rgba(255,240,210,0.25)'); return;
  }
  if (d.t === 'scrub') { ell2(d.x, d.y + 0.4, d.r * 0.7, '#7a7a3e'); ell2(d.x + 0.4, d.y + 0.7, d.r * 0.4, '#8d8a4a'); }
}
function ell2(x, y, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }

// The ground on screen: chunks drawn once and copied, a few kept in memory.
function hDrawGround() {
  const Z = PPU(), x0 = Math.floor(camX / H_CH), x1 = Math.floor((camX + viewW()) / H_CH), y0 = Math.floor(camY / H_CH), y1 = Math.floor((camY + H / Z) / H_CH);
  let made = 0;
  for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) {
    const key = hWorld.M.key + '|' + cx + '|' + cy + '|' + PXR + '|' + Z;
    let c = hChunks.get(key);
    if (!c) {
      if (made++ > 2 && hChunks.size > 4) { ctx.fillStyle = HLOOK[hWorld.M.look].base; ctx.fillRect(sx(cx * H_CH), sy((cy + 1) * H_CH), H_CH * Z, H_CH * Z); continue; } // a few a frame; the rest next frame
      c = makeCanvas(H_CH * Z * PXR, H_CH * Z * PXR);
      const wx0 = cx * H_CH, wy1 = (cy + 1) * H_CH;
      drawInto(c, Z * PXR, 0, 0, () => { ctx.translate(-wx0, wy1); ctx.scale(1, -1); hPaint(hWorld, wx0, wy1 - H_CH, wx0 + H_CH, wy1, false); });
      hChunks.set(key, c); if (hChunks.size > 24) hChunks.delete(hChunks.keys().next().value);
    } else { hChunks.delete(key); hChunks.set(key, c); } // most recently used last
    ctx.drawImage(c, snap(sx(cx * H_CH)), snap(sy((cy + 1) * H_CH)), H_CH * Z, H_CH * Z);
  }
}
function hMiniMap(w, size) { // the whole map, small: built once per map and size
  const key = w.M.key + '|' + size + '|' + PXR;
  if (hMiniKey !== key) {
    const m = size / Math.max(w.w, w.h); hMini = makeCanvas(w.w * m * PXR, w.h * m * PXR); hMiniKey = key;
    drawInto(hMini, m * PXR, 0, 0, () => { ctx.translate(0, w.h); ctx.scale(1, -1); hPaint(w, 0, 0, w.w, w.h, true); });
  }
  return hMini;
}

// ---- The figures (seen from above, nose along +x; drawn once, then turned) ----------------
function hSp(key, box, fn) { const Z = PPU(); return sprite('h|' + key + '|' + Math.round(Z * PXR * 10), box[0], box[1], box[2], box[3], Z * PXR, fn); }
function hBlit(sp, X, Y, a, hit) { const Z = PPU(); ctx.save(); ctx.translate(X, Y); if (a) ctx.rotate(-a); ctx.scale(Z, Z); blit(sp); if (hit) flash(sp); ctx.restore(); }
const HELI_K = 0.62;
function drawHeliBody(shadow) {
  ctx.save(); ctx.scale(HELI_K, HELI_K);
  const ol = 'rgba(20,24,16,0.55)', S = c => (shadow ? 'rgba(0,0,0,1)' : c);
  poly([[-13, -0.7], [-2, -1.3], [-2, 1.3], [-13, 0.7]], S('#55623c'), shadow ? null : ol, 0.4);            // tail boom
  poly([[-14, -3], [-12, -3], [-11.5, 3], [-13.5, 3]], S('#4a5634'), shadow ? null : ol, 0.4);             // tail plane
  poly([[-2, -5.2], [1, -5.2], [1, 5.2], [-2, 5.2]], S('#3d4a2b'), shadow ? null : ol, 0.4);               // stub wings
  for (const s of [-1, 1]) { ell(-0.5, s * 5.1, 2.4, 0.9, S('#2f3a22'), shadow ? null : ol, 0.3); if (!shadow) ell(1.6, s * 5.1, 0.5, 0.6, '#c9b46a', null); } // rocket pods
  if (!shadow) for (const s of [-1, 1]) { ctx.strokeStyle = '#1c2016'; ctx.lineWidth = 0.45; ctx.beginPath(); ctx.moveTo(-4, s * 2.9); ctx.lineTo(4.6, s * 2.9); ctx.stroke(); } // skids
  ctx.beginPath(); ctx.ellipse(0.5, 0, 6, 2.5, 0, 0, 7);
  if (shadow) { ctx.fillStyle = '#000'; ctx.fill(); ctx.restore(); return; }
  const g = ctx.createLinearGradient(0, -2.5, 0, 2.5); g.addColorStop(0, '#6f7d4c'); g.addColorStop(0.45, '#8a9960'); g.addColorStop(1, '#46532f');
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = ol; ctx.lineWidth = 0.4; ctx.stroke();
  ell(-1.3, -1.4, 0.9, 0.45, '#2a3020', null); ell(-1.3, 1.4, 0.9, 0.45, '#2a3020', null);                    // engine intakes
  ell(4.2, 0, 2, 1.45, '#8fb4c8', ol, 0.3); ell(2.1, 0, 1.6, 1.3, '#7ea4ba', ol, 0.3);                         // two cockpits, one behind the other
  ell(4.6, -0.5, 0.9, 0.35, 'rgba(255,255,255,0.65)', null);
  ell(-9, 0, 1.2, 1.2, '#24406e', null); star(-9, 0, 1, 0.42, '#f1ede0');                                      // the star on the boom
  ctx.fillStyle = 'rgba(255,240,200,0.25)'; ctx.fillRect(-12, -0.25, 10, 0.5);
  ctx.restore();
}
function drawHeliRotor(t, shadow) {
  const r = 6.6;
  ctx.fillStyle = shadow ? 'rgba(0,0,0,0.12)' : 'rgba(30,32,26,0.16)'; ctx.beginPath(); ctx.arc(0.4, 0, r, 0, 7); ctx.fill();
  if (shadow) return;
  ctx.strokeStyle = 'rgba(20,22,18,0.8)'; ctx.lineWidth = 0.4;
  for (let i = 0; i < 2; i++) { const a = t * 38 + i * Math.PI / 2; ctx.beginPath(); ctx.moveTo(0.4 - Math.cos(a) * r, -Math.sin(a) * r); ctx.lineTo(0.4 + Math.cos(a) * r, Math.sin(a) * r); ctx.stroke(); }
  ell(0.4, 0, 0.6, 0.6, '#2a2e24', null);
  ctx.fillStyle = 'rgba(40,40,34,0.3)'; ctx.beginPath(); ctx.ellipse(-8.4, 1, 1.4, 0.35, 0, 0, 7); ctx.fill(); // the tail rotor, a blur
}
function drawHTankHull() { // tracks, hull and engine deck
  ctx.fillStyle = '#2c2c26'; ctx.fillRect(-3.3, -2.4, 6.6, 1.1); ctx.fillRect(-3.3, 1.3, 6.6, 1.1);
  ctx.strokeStyle = 'rgba(90,90,80,0.7)'; ctx.lineWidth = 0.2; ctx.beginPath(); for (let x = -3.1; x < 3.3; x += 0.6) { ctx.moveTo(x, -2.4); ctx.lineTo(x, -1.3); ctx.moveTo(x, 1.3); ctx.lineTo(x, 2.4); } ctx.stroke();
  ctx.fillStyle = grad(-1.6, 1.6, ['#868a74', '#6e725e', '#585c4a']); ctx.fillRect(-2.9, -1.6, 5.8, 3.2);
  ctx.strokeStyle = 'rgba(20,22,16,0.5)'; ctx.lineWidth = 0.25; ctx.strokeRect(-2.9, -1.6, 5.8, 3.2);
  ctx.fillStyle = 'rgba(30,30,24,0.45)'; for (let i = 0; i < 3; i++) ctx.fillRect(-2.6 + i * 0.5, -1.1, 0.25, 2.2);
}
function drawHTurret() { ell(0, 0, 1.55, 1.45, '#7c806a', 'rgba(20,22,16,0.6)', 0.25); ctx.fillStyle = '#4a4c40'; ctx.fillRect(1.2, -0.28, 3.4, 0.56); ell(-0.4, -0.5, 0.45, 0.45, '#5c5f50', null); }
function drawHJeep() {
  ctx.fillStyle = '#1e1e1a'; for (const [x, y] of [[-1.4, -1.25], [1.1, -1.25], [-1.4, 0.95], [1.1, 0.95]]) ctx.fillRect(x, y, 0.8, 0.3);
  ctx.fillStyle = grad(-1, 1, ['#a29878', '#7e7558']); ctx.fillRect(-1.9, -1, 3.8, 2); ctx.strokeStyle = 'rgba(20,20,16,0.5)'; ctx.lineWidth = 0.2; ctx.strokeRect(-1.9, -1, 3.8, 2);
  ctx.fillStyle = '#4c5a64'; ctx.fillRect(0.7, -0.8, 0.3, 1.6); ctx.fillStyle = '#5b553f'; ctx.fillRect(-1.6, -0.8, 1.4, 1.6);
}
function drawHSoldier() { ell(0, 0, 0.55, 0.75, '#6e6a52', null); ell(0.05, 0, 0.36, 0.36, '#4c4a3a', null); ctx.fillStyle = '#222'; ctx.fillRect(0.2, 0.25, 1.1, 0.16); }
function drawHAABase() { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ell(Math.cos(a) * 3, Math.sin(a) * 3, 0.95, 0.6, i % 2 ? '#a8996e' : '#988a60', 'rgba(40,36,24,0.5)', 0.15); } ell(0, 0, 1.6, 1.6, '#5f6052', null); }
function drawHAAGun() { ctx.fillStyle = '#3e4036'; ctx.fillRect(0, -0.65, 3.6, 0.35); ctx.fillRect(0, 0.3, 3.6, 0.35); ell(0, 0, 1.1, 1.1, '#6a6c5c', 'rgba(20,20,16,0.6)', 0.2); }
function drawHSamBase() { ctx.fillStyle = '#8f8d84'; ctx.fillRect(-3.4, -3.4, 6.8, 6.8); ctx.strokeStyle = 'rgba(40,40,36,0.4)'; ctx.lineWidth = 0.25; ctx.strokeRect(-3.4, -3.4, 6.8, 6.8); ctx.fillStyle = '#ffd34a'; ctx.fillRect(-3.4, -3.4, 1.2, 0.4); }
function drawHSamRack() { ctx.fillStyle = '#5a5e4c'; ctx.fillRect(-1.6, -1.4, 3, 2.8); for (const y of [-0.8, 0.8]) { ctx.fillStyle = '#ecebe4'; ctx.fillRect(-1.2, y - 0.32, 4.2, 0.64); ctx.fillStyle = '#c23a2a'; ctx.fillRect(2.6, y - 0.32, 0.6, 0.64); } }
function drawHRadarBase() { // a small block house (its wall faces south), the dish turns live on its roof
  ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(-2.6, -0.4, 7, 4.4);
  ctx.fillStyle = '#7c7a70'; ctx.fillRect(-3.5, -1.5, 7, 3.6); ctx.fillStyle = '#5f5d55'; ctx.fillRect(-3.5, 1.2, 7, 1.2);
  ctx.fillStyle = '#9a978c'; ctx.fillRect(-3.5, -4.3, 7, 3); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 0.2; ctx.strokeRect(-3.3, -4.1, 6.6, 2.6);
}
function drawHDepot() {
  for (const [x, y] of [[-3, 1.6], [2.6, 1.8], [-0.2, -2.6]]) {
    ell(x + 0.8, y + 0.6, 2.4, 1.8, 'rgba(0,0,0,0.22)', null);
    ctx.fillStyle = '#8c8e86'; ctx.fillRect(x - 2.3, y - 1.3, 4.6, 1.5); ell(x, y + 0.2, 2.3, 1.1, '#7a7c74', null);
    ell(x, y - 1.3, 2.3, 1.7, '#b4b6ae', 'rgba(40,40,36,0.5)', 0.2); ell(x - 0.6, y - 1.7, 0.8, 0.5, 'rgba(255,255,255,0.45)', null);
  }
  ctx.strokeStyle = '#5e5a50'; ctx.lineWidth = 0.35; ctx.beginPath(); ctx.moveTo(-3, 0.6); ctx.lineTo(-0.2, -2); ctx.lineTo(2.6, 0.8); ctx.stroke();
}
function drawHCamp() { // a fenced yard with a wooden hut; the hostages wait inside
  ctx.fillStyle = 'rgba(120,96,60,0.35)'; ctx.fillRect(-7, -7, 14, 14);
  ctx.strokeStyle = '#5a4a32'; ctx.lineWidth = 0.25; ctx.strokeRect(-7, -7, 14, 14);
  ctx.strokeStyle = 'rgba(70,70,64,0.6)'; ctx.lineWidth = 0.12; ctx.beginPath(); for (let i = -7; i <= 7; i += 1.4) { ctx.moveTo(i, -7); ctx.lineTo(i + 0.7, -6.3); ctx.moveTo(i, 7); ctx.lineTo(i + 0.7, 6.3); } ctx.stroke();
  for (const [x, y] of [[-7, -7], [7, -7], [-7, 7], [7, 7], [0, -7], [0, 7], [-7, 0], [7, 0]]) ell(x, y, 0.35, 0.35, '#3e3222', null);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-2, -2, 6, 4.6);
  ctx.fillStyle = '#6e4e30'; ctx.fillRect(-3, 0.6, 6, 1.8); ctx.fillStyle = '#8a6a44'; ctx.fillRect(-3, -3.6, 6, 4.2);
  ctx.strokeStyle = 'rgba(40,28,16,0.6)'; ctx.lineWidth = 0.15; ctx.beginPath(); for (let x = -3; x < 3; x += 0.8) { ctx.moveTo(x, -3.6); ctx.lineTo(x, 0.6); } ctx.stroke();
}
function drawHHostage(wave, t) {
  ell(0, 0.4, 0.6, 0.35, 'rgba(0,0,0,0.3)', null);
  ell(0, -0.4, 0.55, 0.7, '#f1ead8', 'rgba(40,40,36,0.5)', 0.12); ell(0, -1.2, 0.35, 0.35, '#e0b48a', null);
  if (wave) { const k = Math.sin(t * 10) * 0.5; ctx.strokeStyle = '#f1ead8'; ctx.lineWidth = 0.22; ctx.beginPath(); ctx.moveTo(0.4, -0.8); ctx.lineTo(1.1, -1.8 + k); ctx.moveTo(-0.4, -0.8); ctx.lineTo(-1.1, -1.8 - k); ctx.stroke(); }
}
function drawHItem(kind) {
  if (kind === 'fuel') { ell(0.4, 0.4, 1.1, 0.8, 'rgba(0,0,0,0.3)', null); ctx.fillStyle = '#9a2a1e'; ctx.fillRect(-0.9, -0.6, 1.8, 1.2); ell(0, -0.6, 0.9, 0.5, '#c4402e', 'rgba(30,10,6,0.6)', 0.12); ell(0.3, -0.7, 0.15, 0.1, '#222', null); return; }
  ell(0.4, 0.4, 1.3, 0.9, 'rgba(0,0,0,0.3)', null); ctx.fillStyle = '#5d6a3a'; ctx.fillRect(-1.1, -1.1, 2.2, 2); ctx.strokeStyle = '#2a3018'; ctx.lineWidth = 0.15; ctx.strokeRect(-1.1, -1.1, 2.2, 2);
  ctx.strokeStyle = '#ffd34a'; ctx.lineWidth = 0.35; ctx.beginPath(); ctx.moveTo(-0.6, 0.5); ctx.lineTo(0.5, -0.6); ctx.stroke(); ell(0.55, -0.65, 0.35, 0.35, null, '#ffd34a', 0.25); // a wrench
}

// ---- A mission: start, update ------------------------------------------------------------
let hProgress;
function hLoad() {
  if (!hProgress) {
    try { hProgress=JSON.parse(localStorage.getItem(HSAVE_KEY)); } catch {}
    if (!Array.isArray(hProgress?.done) || !hProgress.best) hProgress={done:[],best:{}};
  }
  return hProgress;
}
function hStore(v) {
  hProgress=v;
  try { localStorage.setItem(HSAVE_KEY, JSON.stringify(v)); } catch { hSaveWarning=true; }
}
const hUnlocked = i => i === 0 || hLoad().done.includes(HMAPS[i - 1].key) || !!params.get('hall');
// Um arquivo de retomada por missão. O terreno é reconstruído pela semente do mapa.
const hSlot = i => HSAVE_KEY + '-run-v1-' + HMAPS[i].key;
const hRuns = HMAPS.map((_,i)=>{
  try {
    const run = JSON.parse(localStorage.getItem(hSlot(i)));
    return run?.mi === i && run.p && Array.isArray(run.hostages) && Array.isArray(run.units) ? run : null;
  } catch { return null; }
});
let hNextSave = 0, hSaveWarning = false;
function hCheckpoint(){
  if (!HS || HS.done || HS.failed || !(scene==='heli' || (scene==='pause' && pauseFrom==='heli'))) return;
  const copy = JSON.stringify({...HS, savedSeed:seed, popups:[], banner:null, hint:'', hintT:0});
  hRuns[HS.mi]=JSON.parse(copy);
  hNextSave=HS.t+5;
  try { localStorage.setItem(hSlot(HS.mi),copy); hSaveWarning=false; }
  catch { hSaveWarning=true; }
}
function hClearRun(i){
  hRuns[i]=null;
  try { localStorage.removeItem(hSlot(i)); } catch {}
}
addEventListener('pagehide',hCheckpoint);
function hStart(mi, restart=false) {
  if(restart)hClearRun(mi);
  seed = Number(params.get('seed')) || CONFIG.seed; fx = prng(777); particles.length = 0; hChunks.clear();
  hWorld = hBuild(mi);
  const w = hWorld;
  HS = {
    mi, t: 0, score: 0, lives: tune.h_lives, armor: tune.h_armor, fuel: tune.h_fuel, cargo: 0, saved: 0, kills: 0,
    p: { x: w.pad.x, y: w.pad.y, vx: 0, vy: 0, a: Math.PI / 4, alive: true, respawnT: 0, invuln: tune.h_invuln, gunCd: 0, misCd: 0, hitT: 0, side: 1 },
    units: w.units, hostages: w.hostages, items: w.items, bullets: [], missiles: [], shots: [], sams: [], wrecks: [], popups: [],
    winchT: 0, padT: 0, banner: null, hint: '', hintT: 0, done: false, doneT: 0, failed: false, warnFuel: false, samWarnT: 0,
  };
  if(hRuns[mi]){
    HS=JSON.parse(JSON.stringify(hRuns[mi]));
    seed=HS.savedSeed;
    w.units=HS.units;w.hostages=HS.hostages;w.items=HS.items;
    hHint('Missão retomada · '+HS.saved+' resgates concluídos',2);
  }else hBanner(HMAPS[mi].name + ' · ' + HMAPS[mi].place, '#ffd36b', 3.2, HMAPS[mi].brief);
  camX = HS.p.x - viewW() / 2; camY = HS.p.y - 45;
  shake=0;
  scene = 'heli'; pauseFrom = 'heli'; stick.active = false;
  hCheckpoint();
  events.push({ type: 'heli-start', map: HMAPS[mi].key });
}
function hBanner(t, color, dur, sub = '') { HS.banner = { t, color, dur, life: dur, sub }; }
function hHint(t, dur = 3) { HS.hint = t; HS.hintT = dur; }
function hPopup(x, y, t, color = '#ffe08a') { HS.popups.push({ x, y, t, color, life: 1.2 }); }
function hGoalCount(g) {
  if (g.kind === 'rescue') return HS.saved;
  let n = 0; for (const u of HS.units) if (u.dead && u.goal && u.kind === g.kind) n++; return n;
}
const H_HINTS = [[3.5, 'Joystick: voe para onde apontar · TIRO: metralhadora · MÍSSIL: vai no alvo à frente'], [9, 'Derrube a cerca da prisão (alvo amarelo no mapa) e paire devagar sobre os reféns'], [15, 'Leve os reféns ao heliponto (H) e paire sobre ele: descarrega, abastece e conserta']];
function hUpdate(dt) {
  if (HS.done) {
    updateParticles(dt);
    if (HS.banner) HS.banner.life = HS.doneT;
    if ((HS.doneT -= dt) <= 0) scene = 'hend';
    return;
  }
  if (pressed('KeyP') || pressed('Escape') || portrait()) { hCheckpoint(); pauseFrom = 'heli'; scene = 'pause'; return; }
  HS.t += dt;
  const inp = readInput();
  hUpdatePlayer(dt, inp);
  if (scene !== 'heli') return;
  hUpdateUnits(dt);
  hUpdateShots(dt);
  updateParticles(dt);
  for (const [t, h] of H_HINTS) if (HS.mi === 0 && HS.t >= t && HS.t < t + dt) hHint(h, 5);
  HS.hintT -= dt; HS.samWarnT = Math.max(0, HS.samWarnT - dt);
  if (HS.banner) { HS.banner.life -= dt; if (HS.banner.life <= 0) HS.banner = null; }
  for (let i = HS.popups.length - 1; i >= 0; i--) { HS.popups[i].life -= dt; if (HS.popups[i].life <= 0) HS.popups.splice(i, 1); }
  shake = Math.max(0, shake - dt * 2.5);
  for (const k of HS.wrecks) if (k.fire > 0) { k.fire -= dt; if (fx() < 0.3) puff(k.x + (fx() - 0.5) * 2, k.y + 0.5, (fx() - 0.5) * 2, 4, 1, 3, 1.4, fx() < 0.4 ? '#ffb020' : '#3a3631', 0.6, 0, fx() < 0.4 ? 'fire' : undefined); }
  // all goals met: the mission is won
  if (!HS.done && HMAPS[HS.mi].goals.every(g => hGoalCount(g) >= g.n)) {
    HS.done = true; HS.doneT = 3.2; HS.score += 1000; sfx.good();
    hClearRun(HS.mi);
    hBanner('MISSÃO CUMPRIDA!', '#9be37a', 3.2, '+1000 pontos');
    const sv = hLoad(), key = HMAPS[HS.mi].key; if (!sv.done.includes(key)) sv.done.push(key); sv.best[key] = Math.max(sv.best[key] || 0, HS.score); hStore(sv);
    events.push({ type: 'heli-won', map: key, score: HS.score });
  }
  if(HS.t>=hNextSave)hCheckpoint();
  // the rotor's drone: the plane's engine tone, lower and steady
  if (audio && audio.engine) { audio.engine.g.gain.value = HS.p.alive ? 0.05 : 0; audio.engine.o.frequency.value = 38 + Math.hypot(HS.p.vx, HS.p.vy) * 0.6; }
}
function hUpdatePlayer(dt, inp) {
  const p = HS.p, w = hWorld;
  if (!p.alive) {
    p.respawnT -= dt;
    if (p.respawnT <= 0) {
      if (HS.lives <= 0) { HS.failed = true; hClearRun(HS.mi); scene = 'hend'; events.push({ type: 'heli-lost', map: HMAPS[HS.mi].key }); return; }
      Object.assign(p, { alive: true, x: w.pad.x, y: w.pad.y, vx: 0, vy: 0, invuln: tune.h_invuln }); HS.armor = tune.h_armor; HS.fuel = tune.h_fuel; HS.warnFuel = false;
      HS.shots.length = 0; HS.sams.length = 0;
    }
    return;
  }
  p.invuln = Math.max(0, p.invuln - dt); p.hitT = Math.max(0, p.hitT - dt);
  // The stick says where to fly and how fast; the helicopter gets there with a little inertia.
  const tvx = inp.jx * tune.h_speed, tvy = -inp.jy * tune.h_speed, dvx = tvx - p.vx, dvy = tvy - p.vy, dv = Math.hypot(dvx, dvy), acc = tune.h_accel * dt;
  if (dv > acc) { p.vx += dvx / dv * acc; p.vy += dvy / dv * acc; } else { p.vx = tvx; p.vy = tvy; }
  p.x = Math.max(8, Math.min(w.w - 8, p.x + p.vx * dt)); p.y = Math.max(8, Math.min(w.h - 8, p.y + p.vy * dt));
  const sp = Math.hypot(p.vx, p.vy);
  if (sp > 3) p.a = turnToward(p.a, Math.atan2(p.vy, p.vx), tune.h_turn * dt);
  const hover = sp < tune.h_hover_speed;
  // the gun: it turns onto a target near the nose; the missile: it flies to the target ahead
  p.gunCd -= dt; p.misCd -= dt;
  if (inp.fire && p.gunCd <= 0) {
    p.gunCd = tune.h_gun_interval; p.side = -p.side;
    const t = hTarget(p, tune.h_gun_assist, tune.h_bullet_speed * tune.h_bullet_life), a = t ? Math.atan2(t.y - p.y, t.x - p.x) : p.a;
    const ox = -Math.sin(p.a) * p.side * 2.6, oy = Math.cos(p.a) * p.side * 2.6;
    HS.bullets.push({ x: p.x + ox + Math.cos(a) * 3, y: p.y + oy + Math.sin(a) * 3, vx: Math.cos(a) * tune.h_bullet_speed + p.vx, vy: Math.sin(a) * tune.h_bullet_speed + p.vy, life: tune.h_bullet_life });
    sfx.gun();
  }
  if (inp.bomb && p.misCd <= 0) {
    p.misCd = tune.h_missile_cd;
    const t = hTarget(p, tune.h_missile_cone, tune.h_missile_range);
    HS.missiles.push({ x: p.x, y: p.y, a: p.a, target: t ? t.id : -1, life: 2.6 });
    sfx.bomb(); events.push({ type: 'heli-missile', target: t ? t.kind : 'none' });
  }
  // fuel; the helipad refuels, repairs and takes the hostages off
  const onPad = Math.hypot(p.x - w.pad.x, p.y - w.pad.y) < 15;
  if (onPad && hover) {
    HS.fuel = Math.min(tune.h_fuel, HS.fuel + tune.h_pad_rate * dt); HS.armor = Math.min(tune.h_armor, HS.armor + tune.h_pad_rate * dt);
    if (HS.cargo > 0 && (HS.padT += dt) >= tune.h_winch_time) {
      HS.hostages.find(h => h.st === 'aboard').st = 'saved';
      HS.padT = 0; HS.cargo--; HS.saved++; HS.score += tune.h_score_hostage; hPopup(p.x, p.y + 6, '+' + tune.h_score_hostage, '#9be37a'); sfx.good();
      events.push({ type: 'heli-saved', n: HS.saved });
      hNextSave=HS.t;
      if (HS.cargo === 0) hHint(`Reféns salvos: ${HS.saved}`, 2.5);
    }
  } else { HS.padT = 0; HS.fuel = Math.max(0, HS.fuel - tune.h_fuel_drain * dt); }
  if (HS.fuel < tune.h_fuel * 0.25 && !HS.warnFuel) { HS.warnFuel = true; hBanner('COMBUSTÍVEL BAIXO', '#ffb347', 2.2, 'Pegue um tambor vermelho ou volte ao heliponto'); sfx.warn(); }
  if (HS.fuel >= tune.h_fuel * 0.3) HS.warnFuel = false;
  if (HS.fuel <= 0) { hCrash('SEM COMBUSTÍVEL'); return; }
  // pick-ups: fly over a drum or a crate
  for (const it of HS.items) if (!it.taken && Math.hypot(it.x - p.x, it.y - p.y) < 5) {
    it.taken = true; sfx.good();
    if (it.kind === 'fuel') { HS.fuel = Math.min(tune.h_fuel, HS.fuel + tune.h_fuel_drum); hPopup(it.x, it.y + 4, 'COMBUSTÍVEL +', '#ffb347'); }
    else { HS.armor = Math.min(tune.h_armor, HS.armor + tune.h_repair_kit); hPopup(it.x, it.y + 4, 'BLINDAGEM +', '#9be37a'); }
    events.push({ type: 'heli-pickup', kind: it.kind });
  }
  // hostages: freed ones run under a hovering helicopter and climb the rope, one at a time
  let roping = HS.hostages.find(h => h.st === 'rope');
  for (const h of HS.hostages) {
    if (h.st === 'aboard' || h.st === 'saved' || !h.free) continue;
    const d = Math.hypot(h.x - p.x, h.y - p.y);
    if (h.st === 'rope') { roping = h; continue; }
    if (hover && d < tune.h_winch_range * 2.2 && HS.cargo < tune.h_cargo) { h.st = 'run'; const k = Math.min(1, 7 * dt / Math.max(0.01, d)); h.x += (p.x - h.x) * k; h.y += (p.y - h.y) * k; if (d < 2.5 && !roping) { h.st = 'rope'; h.t = 0; roping = h; } }
    else if (h.st === 'run') h.st = 'wait';
  }
  if (roping) {
    if (!hover || Math.hypot(roping.x-p.x, roping.y-p.y)>tune.h_winch_range) { roping.st = 'wait'; }
    else if ((roping.t += dt) >= tune.h_winch_time) {
      roping.st = 'aboard'; HS.cargo++; sfx.good(); hPopup(p.x, p.y + 6, `A BORDO ${HS.cargo}/${tune.h_cargo}`, '#fff1c2'); events.push({ type: 'heli-aboard', n: HS.cargo });
      if (HS.cargo >= tune.h_cargo) hHint('Helicóptero cheio: leve os reféns ao heliponto (H)', 4);
    }
  }
}
function hTarget(p, cone, range) { // the enemy nearest the nose inside cone and range
  let best = null, bs = Infinity;
  for (const u of HS.units) {
    if (u.dead) continue;
    const d = Math.hypot(u.x - p.x, u.y - p.y), off = Math.abs(angDiff(p.a, Math.atan2(u.y - p.y, u.x - p.x)));
    if (d > range || off > cone) continue;
    const sc = d * (1 + off * 2); if (sc < bs) { bs = sc; best = u; }
  }
  return best;
}
function hDamage(n) {
  const p = HS.p;
  if (!p.alive || p.invuln > 0 || HS.done) return;
  HS.armor -= n; p.hitT = 0.25; shake = Math.max(shake, 0.35); sfx.hit(); events.push({ type: 'heli-hit', n });
  if (HS.armor <= 0) hCrash('ABATIDO');
}
function hCrash(why) {
  const p = HS.p;
  p.alive = false; p.respawnT = tune.h_respawn; HS.lives--; explode(p.x, p.y, true); HS.wrecks.push({ x: p.x, y: p.y, fire: 4, heli: true });
  // whoever was aboard is back on the ground where it fell, waiting to be picked up again
  for (const h of HS.hostages) if (h.st === 'aboard' || h.st === 'rope') { h.st = 'wait'; h.x = p.x + (fx() - 0.5) * 8; h.y = p.y + (fx() - 0.5) * 8; }
  HS.cargo = 0; HS.padT=0;
  hNextSave=HS.t;
  hBanner(why, '#ff8a5c', 2, HS.lives > 0 ? `Helicópteros: ${HS.lives}` : 'Último helicóptero perdido');
  events.push({ type: 'heli-crash', why });
}
function hUpdateUnits(dt) {
  const p = HS.p, fm = 1 + HS.mi * tune.h_map_harder;
  for (const u of HS.units) {
    if (u.dead) continue;
    u.hitT = Math.max(0, u.hitT - dt);
    const dx = p.x - u.x, dy = p.y - u.y, d = Math.hypot(dx, dy), want = Math.atan2(dy, dx);
    const range = CONFIG['h_' + u.kind + '_range']?.value ?? 0, sees = p.alive && !HS.done && d < range;
    if (u.path) { // patrol: along the road and back
      if (!(u.kind === 'tank' && sees)) { // a tank stops to shoot
        u.s += u.dir * tune['h_' + u.kind + '_speed'] * dt;
        if (u.s > u.s1) { u.s = u.s1; u.dir = -1; } if (u.s < u.s0) { u.s = u.s0; u.dir = 1; }
        const [x, y, a] = hPathAt(u.path, u.s); u.x = x; u.y = y; u.a = turnToward(u.a, u.dir > 0 ? a : a + Math.PI, 3 * dt);
      }
      u.aim = turnToward(u.aim, sees ? want : u.a, (u.kind === 'tank' ? 1.4 : 3) * dt);
    } else if (u.kind === 'soldier') {
      if (sees) u.a = turnToward(u.a, want, 4 * dt);
      else { if (!u.to || Math.hypot(u.to.x - u.x, u.to.y - u.y) < 0.5) u.to = { x: u.home.x + (rng() - 0.5) * 16, y: u.home.y + (rng() - 0.5) * 16 }; const a = Math.atan2(u.to.y - u.y, u.to.x - u.x); u.a = turnToward(u.a, a, 4 * dt); u.x += Math.cos(u.a) * 3 * dt; u.y += Math.sin(u.a) * 3 * dt; }
      u.aim = u.a;
    } else if (u.kind === 'aa' || u.kind === 'sam') u.aim = turnToward(u.aim, sees ? want : u.aim + 0.3, (u.kind === 'aa' ? 2.4 : 1.2) * dt);
    else if (u.kind === 'radar') u.aim += dt * 1.6;
    if (!HFIRE[u.kind]) continue;
    u.cd -= dt * fm;
    if (sees && u.cd <= 0 && Math.abs(angDiff(u.aim, want)) < 0.18) {
      u.cd = tune['h_' + u.kind + '_cd'] * (0.85 + rng() * 0.3);
      const mx = u.x + Math.cos(u.aim) * 3, my = u.y + Math.sin(u.aim) * 3;
      if (u.kind === 'sam') { HS.sams.push({ x: mx, y: my, a: u.aim, life: 5, hp: 1 }); HS.samWarnT = 1.6; sfx.warn(); events.push({ type: 'heli-sam' }); }
      else { const sp = tune.h_shot_speed * (u.kind === 'tank' ? 1.2 : 1); HS.shots.push({ x: mx, y: my, vx: Math.cos(u.aim) * sp, vy: Math.sin(u.aim) * sp, life: range / sp + 0.3, dmg: tune['h_' + u.kind + '_damage'], big: u.kind === 'tank' }); sfx.enemyGun(); }
      puff(mx, my, 0, 1, 0.6, 1.5, 0.12, '#fff0b0', 1, 0, 'fire');
    }
  }
}
function hHitUnit(u, dmg) {
  if (u.dead) return;
  u.hp -= dmg; u.hitT = 0.12;
  if (u.hp > 0) return;
  u.dead = true; HS.kills++; const pts = tune.h_score_kill * (u.goal ? 2 : 1) * (u.kind === 'soldier' ? 0.3 : 1);
  HS.score += Math.round(pts); hPopup(u.x, u.y + 5, '+' + Math.round(pts));
  const big = u.kind !== 'soldier' && u.kind !== 'jeep';
  explode(u.x, u.y, big); if (u.kind !== 'soldier') HS.wrecks.push({ x: u.x, y: u.y, fire: big ? 6 : 3, kind: u.kind });
  events.push({ type: 'heli-kill', kind: u.kind, goal: u.goal });
  if (u.kind === 'camp') { // the hut is down: its hostages are free and wave for the helicopter
    for (const h of HS.hostages) if (h.camp === u.id) h.free = true;
    hBanner('REFÉNS LIVRES!', '#9be37a', 2, 'Paire devagar sobre eles para içá-los'); sfx.good();
  }
  if (u.kind === 'depot') { explode(u.x + 3, u.y + 2, true); for (const o of HS.units) if (!o.dead && o !== u && Math.hypot(o.x - u.x, o.y - u.y) < 14) hHitUnit(o, 6); } // the fuel goes up and takes the neighbours
  if (u.goal) { const g = HMAPS[HS.mi].goals.find(q => q.kind === u.kind); if (g) { const n = hGoalCount(g); hHint(`${g.text}: ${Math.min(n, g.n)}/${g.n}`, 2.5); if (n === g.n) sfx.good(); } }
}
function hUpdateShots(dt) {
  const p = HS.p;
  for (let i = HS.bullets.length - 1; i >= 0; i--) {
    const b = HS.bullets[i]; b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt;
    let gone = b.life <= 0;
    for (const u of HS.units) if (!gone && !u.dead && Math.hypot(u.x - b.x, u.y - b.y) < HRAD[u.kind]) { hHitUnit(u, tune.h_gun_damage); gone = true; puff(b.x, b.y, 0, 1, 0.6, 1, 0.15, '#fff0a0', 1); }
    for (const m of HS.sams) if (!gone && Math.hypot(m.x - b.x, m.y - b.y) < 1.8) { m.hp = 0; gone = true; }
    if (gone) HS.bullets.splice(i, 1);
  }
  for (let i = HS.missiles.length - 1; i >= 0; i--) {
    const m = HS.missiles[i];
    let t = HS.units.find(u => u.id === m.target && !u.dead);
    if (!t && m.target >= 0) { t = hTarget({ x: m.x, y: m.y, a: m.a }, 1, 80); m.target = t ? t.id : -2; }
    if (t) m.a = turnToward(m.a, Math.atan2(t.y - m.y, t.x - m.x), tune.h_missile_turn * dt);
    m.x += Math.cos(m.a) * tune.h_missile_speed * dt; m.y += Math.sin(m.a) * tune.h_missile_speed * dt; m.life -= dt;
    if (fx() < 0.8) puff(m.x - Math.cos(m.a) * 2, m.y - Math.sin(m.a) * 2, 0, 0.5, 0.5, 1.5, 0.7, '#d8d2c4', 0.5);
    const struck = HS.units.find(u => !u.dead && Math.hypot(u.x - m.x, u.y - m.y) < HRAD[u.kind]);
    if (!struck && m.life > 0) continue;
    explode(m.x, m.y, true);
    for (const u of [...HS.units]) if (!u.dead && Math.hypot(u.x - m.x, u.y - m.y) < tune.h_missile_radius + HRAD[u.kind] * 0.5) hHitUnit(u, tune.h_missile_damage);
    HS.missiles.splice(i, 1);
  }
  for (let i = HS.shots.length - 1; i >= 0; i--) {
    const s = HS.shots[i]; s.life -= dt; s.x += s.vx * dt; s.y += s.vy * dt;
    let gone = s.life <= 0;
    if (!gone && p.alive && Math.hypot(s.x - p.x, s.y - p.y) < 3.6) { hDamage(s.dmg); gone = true; }
    if (gone) HS.shots.splice(i, 1);
  }
  for (let i = HS.sams.length - 1; i >= 0; i--) { // the enemy missile turns after you, slower than you can turn
    const m = HS.sams[i];
    if (p.alive) m.a = turnToward(m.a, Math.atan2(p.y - m.y, p.x - m.x), tune.h_sam_turn * dt);
    m.x += Math.cos(m.a) * tune.h_sam_speed * dt; m.y += Math.sin(m.a) * tune.h_sam_speed * dt; m.life -= dt;
    if (fx() < 0.9) puff(m.x - Math.cos(m.a) * 1.5, m.y - Math.sin(m.a) * 1.5, 0, 0.4, 0.5, 2, 1, '#e8e4da', 0.55);
    let gone = m.life <= 0 || m.hp <= 0;
    if (!gone && p.alive && Math.hypot(m.x - p.x, m.y - p.y) < 3.6) { hDamage(tune.h_sam_damage); gone = true; }
    if (gone) { explode(m.x, m.y, false); HS.sams.splice(i, 1); }
  }
}

// ---- Drawing a mission ---------------------------------------------------------------------
function hCamera() {
  const p = HS.p, vh = H / PPU(), w = hWorld;
  const tx = p.x - viewW() / 2 + p.vx * 0.5, ty = p.y - vh * 0.42 + p.vy * 0.4;
  camX += (tx - camX) * 0.12; camY += (ty - camY) * 0.12;
  camX = Math.max(-10, Math.min(w.w + 10 - viewW(), camX)); camY = Math.max(-10, Math.min(w.h + 10 - vh, camY));
}
function hDrawWorld() {
  const p = HS.p, Z = PPU(), t = clock.now();
  hCamera();
  shx = shake > 0 ? (fx() - 0.5) * shake * 10 : 0; shy = shake > 0 ? (fx() - 0.5) * shake * 10 : 0;
  ctx.fillStyle = '#1c2419'; ctx.fillRect(0, 0, W, H);
  hDrawGround();
  const onScreen = (x, y, m = 12) => sx(x) > -m * Z && sx(x) < W + m * Z && sy(y) > -m * Z && sy(y) < H + m * Z;
  for (const k of HS.wrecks) if (onScreen(k.x, k.y)) { // scorch and wreckage left behind
    const r = (k.kind === 'depot' || k.kind === 'camp' || k.kind === 'radar' ? 7 : 4) * Z;
    ctx.globalAlpha = 0.75; ctx.drawImage(softSprite('#1a1612'), sx(k.x) - r, sy(k.y) - r * 0.8, r * 2, r * 1.6); ctx.globalAlpha = 1;
    const R = prng((k.x * 13 + k.y * 7) | 0); ctx.fillStyle = '#2a2620'; for (let i = 0; i < 6; i++) ctx.fillRect(sx(k.x + (R() - 0.5) * 6), sy(k.y + (R() - 0.5) * 4), Z * (0.5 + R()), Z * 0.4);
  }
  for (const it of HS.items) if (!it.taken && onScreen(it.x, it.y)) { const sp = hSp('it' + it.kind, [-1.6, -1.6, 3.4, 3.4], () => drawHItem(it.kind)); hBlit(sp, sx(it.x), sy(it.y) - Math.sin(t * 3 + it.x) * Z * 0.2, 0); }
  // units, far (north) first
  const vis = HS.units.filter(u => !u.dead && onScreen(u.x, u.y)).sort((a, b) => b.y - a.y);
  for (const u of vis) {
    const X = sx(u.x), Y = sy(u.y), hit = u.hitT > 0;
    if (u.kind === 'tank') { ell(X + Z * 0.7, Y + Z * 0.5, Z * 3.4, Z * 2.4, 'rgba(0,0,0,0.25)', null); hBlit(hSp('tank', [-3.6, -2.7, 7.2, 5.4], drawHTankHull), X, Y, u.a, hit); hBlit(hSp('tur', [-1.8, -1.8, 6.6, 3.6], drawHTurret), X, Y, u.aim, hit); }
    else if (u.kind === 'jeep') { ell(X + Z * 0.5, Y + Z * 0.4, Z * 2.2, Z * 1.4, 'rgba(0,0,0,0.25)', null); hBlit(hSp('jeep', [-2.2, -1.5, 4.4, 3], drawHJeep), X, Y, u.a, hit); }
    else if (u.kind === 'soldier') hBlit(hSp('sold', [-1, -1, 2.6, 2], drawHSoldier), X, Y, u.a, hit);
    else if (u.kind === 'aa') { hBlit(hSp('aab', [-4.2, -4, 8.4, 8], drawHAABase), X, Y, 0, hit); hBlit(hSp('aag', [-1.3, -1.3, 5.2, 2.6], drawHAAGun), X, Y, u.aim, hit); }
    else if (u.kind === 'sam') { hBlit(hSp('samb', [-3.6, -3.6, 7.2, 7.2], drawHSamBase), X, Y, 0, hit); hBlit(hSp('samr', [-1.8, -1.6, 5.2, 3.2], drawHSamRack), X, Y, u.aim, hit); }
    else if (u.kind === 'radar') {
      hBlit(hSp('rad', [-3.8, -4.6, 8, 9], drawHRadarBase), X, Y, 0, hit);
      ctx.save(); ctx.translate(X, Y - Z * 2.8); ctx.scale(Z, Z); ctx.strokeStyle = '#3c3a34'; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -1.4); ctx.stroke();
      const c = Math.cos(u.aim); ctx.fillStyle = '#d8d6ce'; ctx.strokeStyle = '#55524a'; ctx.lineWidth = 0.2; ctx.beginPath(); ctx.ellipse(0, -1.6, Math.max(0.3, Math.abs(c) * 3.2), 1.2, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    else if (u.kind === 'depot') hBlit(hSp('dep', [-6, -5, 12, 9.4], drawHDepot), X, Y, 0, hit);
    else if (u.kind === 'camp') hBlit(hSp('camp', [-7.6, -7.6, 15.2, 15.2], drawHCamp), X, Y, 0, hit);
  }
  // hostages: waving when free, climbing the rope, small figures on the ground
  const up = H_ALT * Z * H_LEAN;
  for (const h of HS.hostages) {
    if (h.st === 'aboard' || h.st === 'saved' || !onScreen(h.x, h.y)) continue;
    let X = sx(h.x), Y = sy(h.y);
    if (h.st === 'rope') { const f = Math.min(1, h.t / tune.h_winch_time); Y -= up * f; X = sx(HS.p.x); }
    ctx.save(); ctx.translate(X, Y); ctx.scale(Z, Z); drawHHostage(h.free && h.st !== 'rope', t + h.ph); ctx.restore();
  }
  // bullets: yours bright tracers, theirs one at a time, orange
  ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,236,160,0.95)'; ctx.lineWidth = 2.2; ctx.beginPath();
  for (const b of HS.bullets) { ctx.moveTo(sx(b.x), sy(b.y)); ctx.lineTo(sx(b.x - b.vx * 0.025), sy(b.y - b.vy * 0.025)); }
  ctx.stroke(); ctx.lineCap = 'butt';
  for (const s of HS.shots) { const r = s.big ? 4.5 : 3; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(softSprite('#ff9a3a'), sx(s.x) - r * 2, sy(s.y) - r * 2, r * 4, r * 4); ctx.globalCompositeOperation = 'source-over'; ell(sx(s.x), sy(s.y), r * 0.55, r * 0.55, '#fff0c0', null); }
  for (const m of [...HS.missiles, ...HS.sams]) { ctx.save(); ctx.translate(sx(m.x), sy(m.y)); ctx.rotate(-m.a); ctx.scale(Z * 0.25, Z * 0.25); drawMissile(); ctx.restore(); }
  drawParticles();
  // the helicopter: its shadow on the ground, itself above it, the rope while winching
  if (p.alive) {
    const X = sx(p.x), Y = sy(p.y), blink = p.invuln > 0 && Math.floor(t * 10) % 2 === 0;
    ctx.save(); ctx.translate(X + Z * 1.6, Y + Z * 0.8); ctx.rotate(-p.a); ctx.scale(Z, Z); ctx.globalAlpha = 0.28; blit(hSp('hsh', [-10, -4.2, 15, 8.4], () => drawHeliBody(true))); ctx.globalAlpha = 1; drawHeliRotor(t, true); ctx.restore();
    const roping = HS.hostages.find(h => h.st === 'rope');
    if (roping) { ctx.strokeStyle = 'rgba(40,36,28,0.9)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X, Y - up); ctx.lineTo(X, Y); ctx.stroke(); }
    ctx.save(); ctx.translate(X, Y - up); ctx.rotate(-p.a); ctx.scale(Z, Z); if (blink) ctx.globalAlpha = 0.45;
    const sp = hSp('heli', [-10, -4.2, 15, 8.4], () => drawHeliBody(false)); blit(sp); if (p.hitT > 0) flash(sp);
    drawHeliRotor(t, false); ctx.restore();
    // the missile's target: a bracket on what the next missile will fly to
    const mt = hTarget(p, tune.h_missile_cone, tune.h_missile_range);
    if (mt) { const mx = sx(mt.x), my = sy(mt.y), s = Math.max(14, HRAD[mt.kind] * Z), k = 6, ready = p.misCd <= 0; ctx.strokeStyle = ready ? '#ffd36b' : 'rgba(255,211,107,0.45)'; ctx.lineWidth = 2.5; ctx.beginPath(); for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ctx.moveTo(mx + dx * s, my + dy * (s - k)); ctx.lineTo(mx + dx * s, my + dy * s); ctx.lineTo(mx + dx * (s - k), my + dy * s); } ctx.stroke(); }
  }
  drawGrade();
}
function hDrawHUD() {
  const p = HS.p, M = HMAPS[HS.mi];
  widget('hl|' + HS.lives, 12, 10, 200, 40, () => {
    ctx.fillStyle = 'rgba(12,14,10,0.6)'; roundRect(14, 12, tune.h_lives * 42 + 14, 36, 8); ctx.fill();
    for (let i = 0; i < tune.h_lives; i++) { ctx.save(); ctx.translate(42 + i * 42, 30); ctx.scale(2.3, 2.3); ctx.globalAlpha = i < HS.lives ? 1 : 0.3; drawHeliBody(false); ctx.restore(); }
  });
  const ak = HS.armor / tune.h_armor, aw = Math.round(ak * 150), ac = ak > 0.5 ? '#6fae4a' : ak > 0.25 ? '#d6a531' : '#d0452f';
  widget('ha|' + aw + ac, 15, 55, 274, 30, () => bar(20, 60, 150, 20, aw / 150, ac, 'BLINDAGEM'));
  const fk = HS.fuel / tune.h_fuel, fw = Math.round(fk * 150), low = fk < 0.25, fc = low ? (Math.floor(clock.now() * 4) % 2 ? '#e0502f' : '#8c3020') : '#d99a2b';
  widget('hf|' + fw + fc, 15, 85, 274, 30, () => bar(20, 90, 150, 20, fw / 150, fc, 'COMBUSTÍVEL'));
  widget('hc|' + HS.cargo, 15, 115, 274, 34, () => {
    ctx.fillStyle = 'rgba(12,14,10,0.7)'; roundRect(20, 120, 262, 26, 8); ctx.fill();
    text(`REFÉNS A BORDO ${HS.cargo}/${tune.h_cargo}`, 151, 133, 16, HS.cargo >= tune.h_cargo ? '#ffd36b' : '#f1ead2');
  });
  // the goals, top centre
  const lines = M.goals.map(g => [g.text, Math.min(hGoalCount(g), g.n), g.n]);
  widget('hg|' + W + '|' + lines.map(l => l[1]).join(',') + '|' + HS.score, W / 2 - 200, 8, 400, 30 + lines.length * 24, () => {
    ctx.fillStyle = 'rgba(12,14,10,0.7)'; roundRect(W / 2 - 196, 10, 392, 24 + lines.length * 24, 10); ctx.fill();
    text(`${M.name} · ${HS.score} pts`, W / 2, 24, 16, '#ffd36b');
    lines.forEach(([s, n, of], i) => { const ok = n >= of; text(`${ok ? '✔' : '•'} ${s}`, W / 2 - 180, 46 + i * 24, 16, ok ? '#9be37a' : '#f1ead2', 'left', 'normal'); text(`${n}/${of}`, W / 2 + 180, 46 + i * 24, 16, ok ? '#9be37a' : '#ffd36b', 'right'); });
  });
  hDrawMiniMap(W - 186, 84, 170);
  if (p.alive && !HS.done) {
    const lift=HS.hostages.find(h=>h.st==='rope');
    const atBase=Math.hypot(p.x-hWorld.pad.x,p.y-hWorld.pad.y)<15;
    const waiting=HS.hostages.some(h=>h.free && (h.st==='wait'||h.st==='run') &&
      Math.hypot(h.x-p.x,h.y-p.y)<tune.h_winch_range*2.2);
    const label=lift?'EMBARCANDO':HS.padT>0?'DESEMBARCANDO':
      atBase && HS.cargo?'PARE PARA DESEMBARCAR':
      HS.cargo>=tune.h_cargo?'LOTAÇÃO MÁXIMA · VOLTE AO H':
      waiting?'PAIRE PARA RESGATAR':'';
    if(label){
      const progress=Math.min(1,(lift?lift.t:HS.padT)/tune.h_winch_time);
      ctx.fillStyle='rgba(12,24,22,.88)';roundRect(W/2-160,117,320,42,10);ctx.fill();
      text(label,W/2,135,17,'#fff1c2');
      ctx.fillStyle='#9be37a';ctx.fillRect(W/2-148,149,296*progress,5);
    }
  }
  widget('btns|' + W + '|' + muted, W - 154, 12, 140, 70, () => {
    drawRoundBtn(btn.mute, () => { ctx.fillStyle = '#f1ead2'; ctx.beginPath(); ctx.moveTo(-12, -5); ctx.lineTo(-5, -5); ctx.lineTo(3, -12); ctx.lineTo(3, 12); ctx.lineTo(-5, 5); ctx.lineTo(-12, 5); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#f1ead2'; ctx.lineWidth = 2.5; ctx.beginPath(); if (muted) { ctx.moveTo(7, -6); ctx.lineTo(15, 6); ctx.moveTo(15, -6); ctx.lineTo(7, 6); } else { ctx.arc(4, 0, 8, -0.8, 0.8); ctx.moveTo(10, -10); ctx.arc(4, 0, 13, -0.8, 0.8); } ctx.stroke(); });
    drawRoundBtn(btn.pause, () => { ctx.fillStyle = '#f1ead2'; ctx.fillRect(-9, -11, 6, 22); ctx.fillRect(3, -11, 6, 22); });
  });
  // the way home while carrying hostages: an arrow at the edge toward the helipad
  const pad = hWorld.pad, px = sx(pad.x), py = sy(pad.y);
  if (p.alive && HS.cargo > 0 && (px < 0 || px > W || py < 0 || py > H)) {
    const a = Math.atan2(py - H / 2, px - W / 2), ex = W / 2 + Math.cos(a) * (W / 2 - 60), ey = Math.max(150, Math.min(H - 150, H / 2 + Math.sin(a) * (H / 2 - 60)));
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(a); poly([[22, 0], [-10, -14], [-4, 0], [-10, 14]], '#9be37a', 'rgba(10,12,8,0.8)', 2); ctx.restore(); textShadow('H', ex, ey + 30, 22, '#9be37a');
  }
  for (const q of HS.popups) { ctx.globalAlpha = Math.min(1, q.life * 2); textShadow(q.t, sx(q.x), sy(q.y) - (1.2 - q.life) * 40, 22, q.color); ctx.globalAlpha = 1; }
  if (HS.samWarnT > 0 && Math.floor(clock.now() * 6) % 2) textShadow('MÍSSIL INIMIGO! VIRE FORTE OU ATIRE NELE', W / 2, H * 0.42, 26, '#ff6a5a');
  if (HS.banner) { const b = HS.banner, a = Math.min(1, b.life * 2, (b.dur - b.life) * 5 + 0.2); ctx.globalAlpha = a; textShadow(b.t, W / 2, H * 0.3, 48, b.color); if (b.sub) textShadow(b.sub, W / 2, H * 0.3 + 42, 20, '#f1ead2'); ctx.globalAlpha = 1; }
  if (HS.hintT > 0 && HS.hint) {
    ctx.globalAlpha = Math.min(1, HS.hintT * 2); ctx.fillStyle = 'rgba(12,14,10,0.88)'; ctx.font = `normal 20px ${FONT}`; const w = Math.min(W - 40, ctx.measureText(HS.hint).width + 40);
    roundRect(W / 2 - w / 2, H - 70, w, 42, 10); ctx.fill(); text(HS.hint, W / 2, H - 49, 20, '#fff1c2', 'center', 'normal'); ctx.globalAlpha = 1;
  }
  hDrawControls();
  if (portrait()) drawRotate();
}
function hDrawMiniMap(x, y, size) {
  const w = hWorld, m = size / Math.max(w.w, w.h), c = hMiniMap(w, size), mw = w.w * m, mh = w.h * m;
  ctx.fillStyle = 'rgba(12,14,10,0.7)'; roundRect(x - 6, y - 6, mw + 12, mh + 12, 8); ctx.fill();
  ctx.globalAlpha = 0.9; ctx.drawImage(c, x, y, mw, mh); ctx.globalAlpha = 1;
  const X = v => x + v * m, Y = v => y + (w.h - v) * m;
  for (const u of HS.units) if (!u.dead && (u.goal || u.kind === 'camp')) { ctx.fillStyle = u.kind === 'camp' ? '#ffd34a' : '#ff5a4a'; ctx.fillRect(X(u.x) - 2.5, Y(u.y) - 2.5, 5, 5); }
  ctx.fillStyle = '#fff1c2'; for (const h of HS.hostages) if (h.free && (h.st === 'wait' || h.st === 'run')) ctx.fillRect(X(h.x) - 1.5, Y(h.y) - 1.5, 3, 3);
  ctx.fillStyle = '#9be37a'; ctx.fillRect(X(w.pad.x) - 4, Y(w.pad.y) - 4, 8, 8); text('H', X(w.pad.x), Y(w.pad.y), 9, '#1c2419');
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1; ctx.strokeRect(X(camX), Y(camY + H / PPU()), viewW() * m, H / PPU() * m);
  const p = HS.p; if (p.alive) { ctx.save(); ctx.translate(X(p.x), Y(p.y)); ctx.rotate(-p.a); poly([[6, 0], [-4, -4], [-2, 0], [-4, 4]], '#ffffff', 'rgba(0,0,0,0.7)', 1); ctx.restore(); }
}
function hDrawControls() {
  const p = HS.p, firing = [...pointers.values()].some(q => q.role === 'fire') || down.has('Space');
  const ready = p.misCd <= 0, ring = ready ? 1 : Math.floor((1 - p.misCd / tune.h_missile_cd) * 30) / 30;
  widget('hbt|' + W + '|' + firing + '|' + ring, 0, H - BTN_H, BTN_W, BTN_H, () => {
    const f = btn.fire, b = btn.bomb;
    ctx.fillStyle = firing ? 'rgba(200,120,30,0.55)' : 'rgba(30,34,24,0.5)'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,211,107,0.85)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(f.x, f.y - 8); ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 20, 0, 7); ctx.moveTo(-32, 0); ctx.lineTo(-10, 0); ctx.moveTo(32, 0); ctx.lineTo(10, 0); ctx.moveTo(0, -32); ctx.lineTo(0, -10); ctx.moveTo(0, 32); ctx.lineTo(0, 10); ctx.stroke(); ctx.restore();
    text('TIRO', f.x, f.y + 50, 20, '#fff1c2');
    ctx.fillStyle = 'rgba(30,34,24,0.5)'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(241,234,210,0.3)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = ready ? 'rgba(255,211,107,0.9)' : '#ff8a5c'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ring); ctx.stroke();
    ctx.save(); ctx.translate(b.x, b.y - 8); ctx.rotate(-0.6); ctx.scale(2.6, 2.6); drawMissile(); ctx.restore();
    text('MÍSSIL', b.x, b.y + 42, 18, '#fff1c2');
  });
  const R = stickRadius(), ox = stick.active ? stick.ox : W - 190, oy = stick.active ? stick.oy : H - 170;
  let kx = ox, ky = oy;
  if (stick.active) { const dx = stick.x - ox, dy = stick.y - oy, d = Math.hypot(dx, dy), m = Math.min(d, R); if (d > 0) { kx = ox + dx / d * m; ky = oy + dy / d * m; } }
  ctx.globalAlpha = stick.active ? 0.95 : 0.65;
  ctx.fillStyle = 'rgba(30,34,24,0.45)'; ctx.beginPath(); ctx.arc(ox, oy, R + 14, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(241,234,210,0.6)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(181,194,122,0.92)'; ctx.beginPath(); ctx.arc(kx, ky, 38 + touchRadiusExtra, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(20,24,14,0.8)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); ctx.translate(kx, ky); ctx.rotate(-Math.PI / 2); ctx.scale(2.6, 2.6); drawHeliBody(false); ctx.restore();
  ctx.globalAlpha = 1;
  if (!stick.active) text('VOAR', ox, oy + R + 32, 18, '#fff1c2');
}

// ---- The map screen and the end of a mission -----------------------------------------------
function hMapCards() { const n = HMAPS.length, w = Math.min(380, (W - 80 - (n - 1) * 20) / n), x0 = W / 2 - (n * w + (n - 1) * 20) / 2; return HMAPS.map((M, i) => ({ i, x: x0 + i * (w + 20), y: 120, w, h: 500 })); }
const hBackBtn = () => ({ x: 20, y: 20, w: 150, h: 50 });
const inRect = (q, b) => q.x >= b.x && q.x <= b.x + b.w && q.y >= b.y && q.y <= b.y + b.h;
function wrapText(s, maxW, size, weight = 'normal') {
  ctx.font = `${weight} ${size}px ${FONT}`; const out = []; let line = '';
  for (const word of s.split(' ')) { const t = line ? line + ' ' + word : word; if (ctx.measureText(t).width > maxW && line) { out.push(line); line = word; } else line = t; }
  if (line) out.push(line); return out;
}
function hMapsUpdate() {
  if (audio && audio.engine) audio.engine.g.gain.value = 0;
  if (pressed('Escape') || (uiTap && inRect(uiPos, hBackBtn()))) { uiTap = false; scene = 'title'; return; }
  for (const [k, i] of [['Digit1', 0], ['Digit2', 1], ['Digit3', 2]]) if (pressed(k) && hUnlocked(i)) { hStart(i); return; }
  if (pressed('Enter') || pressed('Space')) { const sv = hLoad(); let i = HMAPS.findIndex((M, j) => hUnlocked(j) && !sv.done.includes(M.key)); hStart(i < 0 ? 0 : i); return; }
  if (uiTap) { uiTap = false; const c = hMapCards().find(c => inRect(uiPos, c)); if (c) { if (hUnlocked(c.i)) hStart(c.i); else sfx.warn(); } }
}
function hMapsDraw() {
  ctx.fillStyle = grad(0, H, ['#24301f', '#141a12']); ctx.fillRect(0, 0, W, H);
  textShadow('RESGATE · ESCOLHA A MISSÃO', W / 2, 60, 40, '#ffd36b');
  const sv = hLoad(), b = hBackBtn();
  ctx.fillStyle = 'rgba(30,34,24,0.92)'; roundRect(b.x, b.y, b.w, b.h, 12); ctx.fill(); ctx.strokeStyle = 'rgba(241,234,210,0.5)'; ctx.lineWidth = 2; ctx.stroke(); text('← VOLTAR', b.x + b.w / 2, b.y + b.h / 2, 20, '#f1ead2');
  for (const c of hMapCards()) {
    const M = HMAPS[c.i], open = hUnlocked(c.i), done = sv.done.includes(M.key);
    ctx.globalAlpha = open ? 1 : 0.5;
    ctx.fillStyle = 'rgba(30,34,24,0.95)'; roundRect(c.x, c.y, c.w, c.h, 14); ctx.fill(); ctx.strokeStyle = done ? '#9be37a' : open ? '#ffd36b' : 'rgba(241,234,210,0.3)'; ctx.lineWidth = 3; ctx.stroke();
    const tw = c.w - 30, th = 170;
    const key = 'thumb|' + c.i + '|' + Math.round(tw) + '|' + PXR;
    const sp = sprite(key, 0, 0, tw, th, PXR, () => { const w = hBuildCached(c.i), m = Math.max(tw / w.w, th / w.h); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, tw, th); ctx.clip(); ctx.scale(m, m); ctx.translate(0, w.h); ctx.scale(1, -1); hPaint(w, 0, 0, w.w, w.h, true); ctx.restore(); });
    ctx.drawImage(sp.c, c.x + 15, c.y + 15, tw, th);
    textShadow(M.name, c.x + c.w / 2, c.y + 214, 30, '#ffd36b');
    text(M.place, c.x + c.w / 2, c.y + 244, 17, '#e0d8bc', 'center', 'normal');
    wrapText(M.brief, c.w - 36, 16).slice(0, 3).forEach((l, i) => text(l, c.x + c.w / 2, c.y + 276 + i * 21, 16, '#f1ead2', 'center', 'normal'));
    M.goals.forEach((g, i) => text(`• ${g.text} (${g.n})`, c.x + 22, c.y + 354 + i * 22, 15, '#cfe3b4', 'left', 'normal'));
    const run=hRuns[c.i];
    const st = !open ? 'BLOQUEADA · cumpra a anterior' : run ? 'RETOMAR · '+run.saved+' resgates' : done ? `CUMPRIDA ✔ · recorde ${sv.best[M.key] || 0}` : 'TOQUE PARA DECOLAR';
    text(st, c.x + c.w / 2, c.y + c.h - 30, 18, !open ? '#ff9a7a' : done ? '#9be37a' : '#ffd36b');
    ctx.globalAlpha = 1;
  }
  text(hSaveWarning?'Salvamento indisponível. Progresso apenas nesta sessão.':'Toque no mapa para jogar ou retomar · 1, 2, 3 no teclado', W / 2, H - 30, 18, '#cfc7ac', 'center', 'normal');
  if (portrait()) drawRotate();
}
const hBuilt = new Map();
function hBuildCached(i) { if (!hBuilt.has(i)) hBuilt.set(i, hBuild(i)); return hBuilt.get(i); } // the map screen's pictures only: a mission builds its own
function hEndBtns() { return [{ x: W / 2 - 290, y: H - 190, w: 280, h: 70 }, { x: W / 2 + 10, y: H - 190, w: 280, h: 70 }]; }
function hEndUpdate() {
  if (audio && audio.engine) audio.engine.g.gain.value = 0;
  updateParticles(STEP);
  const [a, b] = hEndBtns(), next = HS.failed ? HS.mi : Math.min(HMAPS.length - 1, HS.mi + 1);
  if (pressed('Enter') || (uiTap && inRect(uiPos, a))) { uiTap = false; hStart(next); return; }
  if (pressed('Escape') || (uiTap && inRect(uiPos, b))) { uiTap = false; scene = 'hmaps'; }
}
function hEndDraw() {
  hDrawWorld(); ctx.fillStyle = 'rgba(12,14,10,0.72)'; ctx.fillRect(0, 0, W, H);
  const M = HMAPS[HS.mi], last = HS.mi === HMAPS.length - 1;
  textShadow(HS.failed ? 'MISSÃO FRACASSADA' : last ? 'CAMPANHA CONCLUÍDA!' : 'MISSÃO CUMPRIDA!', W / 2, 130, 64, HS.failed ? '#ff8a5c' : '#9be37a');
  text(`${M.name} · ${M.place}`, W / 2, 190, 24, '#f1ead2');
  M.goals.forEach((g, i) => { const n = Math.min(hGoalCount(g), g.n), ok = n >= g.n; text(`${ok ? '✔' : '✗'} ${g.text}: ${n}/${g.n}`, W / 2, 250 + i * 34, 22, ok ? '#9be37a' : '#ffb09a', 'center', 'normal'); });
  text(`${HS.score} pontos · ${HS.kills} destruídos · ${HS.saved} reféns salvos`, W / 2, 380, 26, '#ffd36b');
  const [a, b] = hEndBtns();
  ctx.fillStyle = '#4a5a2e'; roundRect(a.x, a.y, a.w, a.h, 14); ctx.fill(); ctx.strokeStyle = '#ffd36b'; ctx.lineWidth = 3; ctx.stroke();
  text(HS.failed ? 'TENTAR DE NOVO' : last ? 'JOGAR DE NOVO' : 'PRÓXIMA MISSÃO', a.x + a.w / 2, a.y + a.h / 2, 26, '#ffd36b');
  ctx.fillStyle = 'rgba(30,34,24,0.92)'; roundRect(b.x, b.y, b.w, b.h, 14); ctx.fill(); ctx.strokeStyle = 'rgba(241,234,210,0.5)'; ctx.lineWidth = 2; ctx.stroke();
  text('MAPAS', b.x + b.w / 2, b.y + b.h / 2, 26, '#f1ead2');
  if (portrait()) drawRotate();
}

scenes.heli = { update: hUpdate, draw() { hDrawWorld(); hDrawHUD(); } };
scenes.hmaps = { update: hMapsUpdate, draw: hMapsDraw };
scenes.hend = { update: hEndUpdate, draw: hEndDraw };
// The helicopter's own figures, for the figures scene and the title's card.
function drawHeliIcon(t) { drawHeliBody(false); drawHeliRotor(t || 0, false); }
// Check hooks: ?scene=heli&map=N starts a mission; ?scene=hmaps opens the map screen; ?hall=1 opens every map.
if (scene === 'heli') hStart(Math.min(HMAPS.length - 1, Number(params.get('map')) || 0));
