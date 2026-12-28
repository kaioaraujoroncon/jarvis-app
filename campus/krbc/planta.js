// KRBC · planta do complexo, inspirada no Tencent Helix (Büro Ole Scheeren, Shenzhen).
// Tudo em metros no plano do campus: x para a direita, z para a frente (a vista de abertura olha de +z).
// Este arquivo é a única fonte das posições: o modelo, as colisões, os caminhos e os rótulos leem daqui.

export const ILHA_R = 92;      // raio do gramado
export const ANDAVEL_R = 88;   // até onde dá para andar
export const TORRE_R = 21;   // base da torre
const PI = Math.PI;

// Prédio em gota: cabeça redonda (centro H, raio R), cauda até T, curvada por "curva".
function gota({ H, R, T, curva = 0, ponta = .22 }, n = 28) {
  const mx = (H[0] + T[0]) / 2, mz = (H[1] + T[1]) / 2, dx = T[0] - H[0], dz = T[1] - H[1], L = Math.hypot(dx, dz);
  const C = [mx - dz / L * curva, mz + dx / L * curva];
  const eixo = s => [(1 - s) ** 2 * H[0] + 2 * s * (1 - s) * C[0] + s * s * T[0], (1 - s) ** 2 * H[1] + 2 * s * (1 - s) * C[1] + s * s * T[1]];
  const dir = s => { const a = 2 * (1 - s) * (C[0] - H[0]) + 2 * s * (T[0] - C[0]), b = 2 * (1 - s) * (C[1] - H[1]) + 2 * s * (T[1] - C[1]), l = Math.hypot(a, b); return [a / l, b / l]; };
  const larg = s => R * (ponta + (1 - ponta) * (1 - s ** 1.55));
  const pts = [], cap = (c, d, r, a0, k) => { for (let i = 0; i <= k; i++) { const a = a0 + PI * i / k, ca = Math.cos(a), sa = Math.sin(a); pts.push([c[0] + r * (d[0] * ca - d[1] * sa), c[1] + r * (d[1] * ca + d[0] * sa)]); } };
  for (let i = 1; i < n; i++) { const s = i / n, p = eixo(s), d = dir(s), w = larg(s); pts.push([p[0] + d[1] * w, p[1] - d[0] * w]); }
  cap(T, dir(1), R * ponta, -PI / 2, 7);
  for (let i = n - 1; i > 0; i--) { const s = i / n, p = eixo(s), d = dir(s), w = larg(s); pts.push([p[0] - d[1] * w, p[1] + d[0] * w]); }
  cap(H, dir(0), R, PI / 2, 18);
  return { pts, eixo, dir, larg, L };
}

// Salas. "bots" são as chaves de sala do banco que moram ali.
export const SALAS = {
  jarvis:   { nome: 'Central Jarvis', emo: '🤖', H: [58, 23], R: 11.5, T: [21, 37], curva: -3, alt: 8.6, porta: .42, lado: 1, terracos: 6, bots: ['ia'], botao: 'Falar com o Jarvis', cor: '#22d3ee' },
  kaio:     { nome: 'Sala do Kaio', emo: '👑', H: [-23, 43], R: 9, T: [-20, 17], curva: 2.5, alt: 8, porta: .3, lado: 1, bots: ['diretoria', 'secretaria'], botao: 'Abrir meu dia', cor: '#3b82f6' },
  metas:    { nome: 'Sala de Metas 2027', emo: '🎯', H: [-51, 19], R: 7.6, T: [-25, 3], curva: 2, alt: 6.6, porta: .4, lado: 1, bots: ['coord', 'conselho', 'reuniao'], botao: 'Abrir metas', cor: '#ef4444' },
  relogios: { nome: 'Sala dos Relógios', emo: '⌚', H: [-55, 42.5], R: 7.6, T: [-40, 32], curva: -1.5, alt: 6.6, porta: .45, lado: -1, ponta: .34, bots: ['marketing'], botao: 'Abrir relógios', cor: '#eab308' },
  estoque:  { nome: 'Sala de Estoque', emo: '📦', H: [44, -17], R: 8.4, T: [33, 9], curva: 3, alt: 7.2, porta: .35, lado: 1, terracos: 4, bots: ['estoque'], botao: 'Abrir estoque', cor: '#22c55e' },
  garagem:  { nome: 'Garagem', emo: '🏎️', H: [-41, 60], R: 7.4, T: [-13, 63.5], curva: 1.5, alt: 5, porta: .3, lado: 1, ponta: .5, bots: [], botao: null, cor: '#cbd5e1' },
};
for (const s of Object.values(SALAS)) {
  s.g = gota(s);
  // porta: ponto na parede, com um passo para fora e outro para dentro
  const p = s.g.eixo(s.porta), d = s.g.dir(s.porta), w = s.g.larg(s.porta), n = [-d[1] * s.lado, d[0] * s.lado];
  s.pPorta = [p[0] + n[0] * w, p[1] + n[1] * w]; s.nPorta = n;
  s.fora = [p[0] + n[0] * (w + 2.4), p[1] + n[1] * (w + 2.4)];
  s.dentro = [p[0] + n[0] * (w - 2.2), p[1] + n[1] * (w - 2.2)];
}

export const HELIPONTO = [-61, -14, 9.5];
export const CASA = [62, -25, 8.5];
export const ANFI = [36, -54, 12];
export const DOMO = [-40, -58, 7];
export const TOTEM = [4, 25.2];   // placa com o nome, na praça
export const MASTROS = [[12.5, 25.6], [16.4, 23.9], [20, 21.4]];   // bandeiras da praça
export const LOTE = [4, -62, 14.5];
export const QUADRA = { c: [30, 64], ang: -5 * PI / 180, hu: 18, hv: 8.6 };   // área total; a quadra em si tem 23,77 x 10,97 m
export const LAGO = bolha([-37, -27], 18, 11.5, -.5, 5);
export const ESPELHO = bolha([4, 31], 9.5, 4.6, .12, 2);

function bolha([cx, cz], rx, rz, rot, f) { const o = []; for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * PI, k = 1 + .1 * Math.sin(a * 2 + f) + .05 * Math.sin(a * 3 + f * 2), x = Math.cos(a) * rx * k, z = Math.sin(a) * rz * k; o.push([cx + x * Math.cos(rot) - z * Math.sin(rot), cz + x * Math.sin(rot) + z * Math.cos(rot)]); } return o; }

// Faixas de chão: [pontos, largura]
export const RUA = [[[-128, 62], [-98, 50], [-80, 47], [-66, 60], [-44, 74], [-20, 76.5], [0, 76]], 6];
export const RUA_LESTE = [[[-80, 47], [-85, 20], [-85, -8], [-76, -38], [-56, -64], [-28, -80], [4, -85], [38, -76], [64, -56], [80, -28], [85, 2], [80, 30], [66, 53]], 5];
export const CALCADA = [[[-74, 34], [-77, 6], [-74, -24], [-58, -50], [-32, -71], [2, -78], [34, -70], [58, -51], [73, -25], [77, 2], [73, 28], [60, 49]], 3];
export const ESCADARIA = [[[-15, 15], [-13, 27], [-6, 39], [8, 48], [28, 51], [50, 47], [70, 37]], 9];
export const ESCADARIA2 = [[[-34.5, 22], [-35, 34], [-37, 46], [-45, 54]], 4.6];
export const PASSEIOS = [
  [[[0, 76], [3, 64], [4, 52]], 4], [[[20, 18], [34, 20], [46, 9]], 3], [[[23, -6], [32, -24], [38, -40]], 3.2], [[[48, -30], [60, -36], [66, -46]], 2.6],
  [[[-10, -24], [-10, -44], [-24, -56], [-34, -52]], 3], [[[-24, -2], [-42, -8], [-52, -12]], 3.4], [[[2, -22], [4, -48]], 3.2], [[[-58, 31], [-66, 34], [-74, 34]], 3],
];

const dentro = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, az] = P[i], [bx, bz] = P[j]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) c = !c; } return c; };
const distSeg = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
const distPoli = (P, x, z) => { if (dentro(P, x, z)) return 0; let m = 1e9; for (let i = 0; i < P.length; i++) m = Math.min(m, distSeg(x, z, P[i], P[(i + 1) % P.length])); return m; };
export function distQuadra(x, z) { const { c, ang, hu, hv } = QUADRA, dx = x - c[0], dz = z - c[1], u = dx * Math.cos(ang) + dz * Math.sin(ang), v = -dx * Math.sin(ang) + dz * Math.cos(ang); return Math.hypot(Math.max(Math.abs(u) - hu, 0), Math.max(Math.abs(v) - hv, 0)); }
export const distSala = (k, x, z) => distPoli(SALAS[k].g.pts, x, z);
export const naSala = (k, x, z, folga = .8) => { const P = SALAS[k].g.pts; if (!dentro(P, x, z)) return false; for (let i = 0; i < P.length; i++) if (distSeg(x, z, P[i], P[(i + 1) % P.length]) < folga) return false; return true; };

// true quando (x,z) está ocupado por uma construção ou água. "quadra" conta só para construir, não para andar.
export function ocupado(x, z, folga = 0, comQuadra = false) {
  if (Math.hypot(x, z) < TORRE_R + folga) return true;
  for (const [cx, cz, r] of [HELIPONTO, CASA, ANFI, DOMO]) if (Math.hypot(x - cx, z - cz) < r + folga) return true;
  for (const s of Object.values(SALAS)) if (Math.hypot(x - s.H[0], z - s.H[1]) < s.R + s.g.L + 4 + folga && distPoli(s.g.pts, x, z) <= folga) return true;
  if (Math.abs(x - TOTEM[0]) < 3.3 + folga && Math.abs(z - TOTEM[1]) < .35 + folga) return true;
  if (MASTROS.some(m => Math.hypot(x - m[0], z - m[1]) < .5 + folga)) return true;
  if (distPoli(LAGO, x, z) <= folga || distPoli(ESPELHO, x, z) <= folga) return true;
  return comQuadra && distQuadra(x, z) <= folga;
}
export const livre = (x, z) => Math.hypot(x, z) < ANDAVEL_R && !ocupado(x, z, .45);

// Caminho a pé entre dois pontos de fora (A* em grade de 2 m, depois encurtado em linha reta).
const G = 2, N = 90, id = (i, j) => i * N + j, pos = i => (i - N / 2 + .5) * G; let mapa = null;
export function linhaLivre(a, b) { const d = Math.hypot(b.x - a.x, b.z - a.z), n = Math.ceil(d / .7); for (let i = 0; i <= n; i++) if (!livre(a.x + (b.x - a.x) * i / n, a.z + (b.z - a.z) * i / n)) return false; return true; }
export function caminho(a, b) {
  const fim = { f: 0, o: true, x: b.x, z: b.z };
  if (linhaLivre(a, b)) return [fim];
  if (!mapa) { mapa = new Uint8Array(N * N); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) mapa[id(i, j)] = livre(pos(i), pos(j)) ? 1 : 0; }
  const cel = p => { const ci = Math.round(p.x / G + N / 2 - .5), cj = Math.round(p.z / G + N / 2 - .5); let m = null, md = 1e9; for (let i = Math.max(0, ci - 5); i <= Math.min(N - 1, ci + 5); i++) for (let j = Math.max(0, cj - 5); j <= Math.min(N - 1, cj + 5); j++) if (mapa[id(i, j)]) { const d = Math.hypot(pos(i) - p.x, pos(j) - p.z); if (d < md) { md = d; m = [i, j]; } } return m; };
  const s = cel(a), t = cel(b); if (!s || !t) return [fim];
  const g = new Float32Array(N * N).fill(1e9), de = new Int32Array(N * N).fill(-1), feito = new Uint8Array(N * N), ab = [[0, s[0], s[1]]]; g[id(...s)] = 0;
  while (ab.length) {
    let k = 0; for (let q = 1; q < ab.length; q++) if (ab[q][0] < ab[k][0]) k = q;
    const [, i, j] = ab[k]; ab[k] = ab[ab.length - 1]; ab.pop(); const c = id(i, j); if (feito[c]) continue; feito[c] = 1; if (i === t[0] && j === t[1]) break;
    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) { const ni = i + di, nj = j + dj; if ((!di && !dj) || ni < 0 || nj < 0 || ni >= N || nj >= N) continue; const n = id(ni, nj); if (!mapa[n] || feito[n] || (di && dj && (!mapa[id(ni, j)] || !mapa[id(i, nj)]))) continue; const v = g[c] + (di && dj ? 1.414 : 1); if (v < g[n]) { g[n] = v; de[n] = c; ab.push([v + Math.hypot(ni - t[0], nj - t[1]), ni, nj]); } }
  }
  const cru = []; for (let c = id(...t); c >= 0; c = de[c]) cru.push({ x: pos(Math.floor(c / N)), z: pos(c % N) }); cru.reverse();
  const out = []; let at = { x: a.x, z: a.z }, i = 0; while (i < cru.length) { let k = i; for (let q = cru.length - 1; q > i; q--) if (linhaLivre(at, cru[q])) { k = q; break; } at = cru[k]; out.push({ f: 0, o: true, x: at.x, z: at.z }); i = k + 1; }
  out.push(fim); return out;
}

// Pontos de passeio dos agentes (praça, lago, quadra, jardins)
export const PONTOS = [[0, 22.5], [22, 8], [-21, -14], [16, -20], [-22, 58], [8, 58], [24, 22], [-48, -2], [-22, -44], [54, 4], [54, -40], [6, 43], [-60, 24], [18, -34]].filter(([x, z]) => livre(x, z));
// Rótulos do mundo KRBC: [texto, x, y, z, sala?]
export const ROTULOS = [
  ['Torre KRBC', -9, 56, -5], ['Heliponto', HELIPONTO[0], 6, HELIPONTO[1]], ['Casa', CASA[0], 7, CASA[1]], ['Quadra de tênis', QUADRA.c[0], 4.5, QUADRA.c[1]],
  ['Anfiteatro', ANFI[0], 6, ANFI[1]], ['Lago', -38, 2, -27], ['Jardins', DOMO[0], 9, DOMO[1]], ['Lote de expansão', LOTE[0], 2, LOTE[1]],
  ...Object.entries(SALAS).map(([k, s]) => { const p = s.g.eixo(.22); return [s.emo + ' ' + s.nome, p[0], s.alt + 2.2, p[1], k]; }),
];
export const DENTRO = dentro;
