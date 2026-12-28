// KRBC · modelo do complexo (exterior), inspirado no Tencent Helix.
// Quatro torres de vidro prismático em volta de um vórtice, prédios baixos em gota, praça, água, quadra, garagem e jardins.
import * as THREE from 'three';
import { Molde, mtx, tampa, parede, folga, curva, fita, tubo, tuboReto, caixa, cil, geo, rnd } from './kit.js';
import { SALAS, HELIPONTO, CASA, ANFI, DOMO, LOTE, QUADRA, LAGO, ESPELHO, RUA, RUA_LESTE, CALCADA, ESCADARIA, ESCADARIA2, PASSEIOS, ILHA_R, ocupado, distQuadra, DENTRO } from './planta.js';
import { ambiente, materiais } from './materiais.js';

const PI = Math.PI, B = '#ffffff', V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const cx = P => P.reduce((s, p) => [s[0] + p[0] / P.length, s[1] + p[1] / P.length], [0, 0]);
const encolhe = (P, k, c = cx(P)) => P.map(p => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]);

/* ---------- torres ---------- */
// Polígono irregular: lista de [ângulo°, raio] em volta do centro.
const poli = (x, z, L) => L.map(([a, r]) => [x + Math.cos(a * PI / 180) * r, z + Math.sin(a * PI / 180) * r]);
const TORRES = [
  { P: poli(-10, -7, [[-125, 7.6], [-60, 7.4], [8, 7.4], [62, 7.6], [150, 8]]), h: 50, inc: [.14, -.16], mat: 'torre' },
  { P: poli(-14.2, .4, [[-140, 5], [-50, 6], [40, 6.4], [120, 5.2]]), h: 38, inc: [.12, -.14], mat: 'torre' },                        // ombro da torre 1
  { P: poli(1.6, 7, [[-120, 7.2], [-35, 7.6], [25, 7.4], [85, 6.4], [165, 7.6]]), h: 34.5, inc: [-.2, -.16], mat: 'torre' },
  { P: poli(-7.6, 9.4, [[-150, 6.2], [-60, 6.4], [30, 6], [92, 5.4]]), h: 28.5, inc: [-.16, -.14], mat: 'torre' },                         // ombro da torre 2
  { P: poli(4, -11, [[-135, 7.2], [-55, 7.4], [35, 7], [130, 7.2]]), h: 40.5, inc: [-.08, -.16], mat: 'torre' },
  { P: poli(13.6, .4, [[-130, 7.8], [-48, 8.2], [38, 8], [100, 6.9], [168, 7]]), h: 44, inc: [.03, .02], mat: 'torreEsc', solta: true },
];
function torre(m, { P, h, inc, mat, solta }) {
  const c = cx(P), topo = (x, z) => h + (x - c[0]) * inc[0] * 1.4 + (z - c[1]) * inc[1] * 1.4, base = solta ? 9 : 0, laje = (x, z) => topo(x, z) - 1.5;
  m.add(mat, parede(P, base, topo));                                                  // pele de vidro, passa 1,5 m do teto como guarda-corpo
  if (solta) { const p = encolhe(P, .72), pos = [], uv = [], n = P.length;               // a torre escura afina e "pousa" no vórtice
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, L = Math.hypot(P[j][0] - P[i][0], P[j][1] - P[i][1]), q = [[...p[i], 0, 0], [...p[j], 0, L], [...P[j], 9, L], [...P[i], 9, 0]]; for (const k of [0, 2, 1, 0, 3, 2]) { pos.push(q[k][0], q[k][2], q[k][1]); uv.push(q[k][3], q[k][2]); } } m.add(mat, geo(pos, uv)); }
  // arestas brancas e lâminas verticais
  P.forEach((p, i) => { m.add('branco', tubo([V3(p[0], base, p[1]), V3(p[0], topo(...p) + .5, p[1])], .17, 4), B); const q = P[(i + 1) % P.length], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 2.4)); const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz), ox = dz / l * .16, oz = -dx / l * .16;
    for (let k = 1; k < n; k++) { const x = p[0] + dx * k / n + ox, z = p[1] + dz * k / n + oz, y1 = topo(x, z) + .7, y0 = Math.max(base + 1, y1 - (8 + rnd() * h * .62)); m.add('metal', caixa(.07, y1 - y0, .3), '#cfd8ea', mtx(x, (y0 + y1) / 2, z, Math.atan2(ox, oz))); } });
  m.add('branco', tuboReto([...P, P[0]].map(p => V3(p[0], topo(...p), p[1])), .14), B);
  // coroa: teto branco, anel dobrado que sobe e um pátio rebaixado no meio
  const T0 = encolhe(P, .97), T1 = encolhe(P, .8), c2 = [c[0] + (P[0][0] - c[0]) * .1, c[1] + (P[0][1] - c[1]) * .1], T2 = encolhe(P, .46, c2), sobe = (x, z) => laje(x, z) + 1.1 + Math.max(0, (z - c[1]) * -.16 + 1), n = P.length;
  m.add('branco', tampa(T0, laje, 1, [T2]), '#f4f7fb'); m.add('branco', tampa(T2, (x, z) => laje(x, z) - 1.6), '#dfe6f0'); m.add('branco', parede(T2, (x, z) => laje(x, z) - 1.6, sobe, { inverte: true }), '#e8edf5');
  m.add('branco', parede(T1, laje, sobe), B); m.add('branco', tampa(T1, sobe, 1, [T2]), B);
}
/* ---------- vórtice: lâminas de vidro que descem das arestas das torres e varrem a praça ---------- */
const LAMINAS = [
  { a: 176, vao: 150, hi: 30, lo: 1.5, r0: 15.6, r1: 20.6 }, { a: 152, vao: 128, hi: 31, lo: 3.1, r0: 15.2, r1: 19 }, { a: 128, vao: 106, hi: 27, lo: 4.9, r0: 15, r1: 17.5 },
  { a: 104, vao: 84, hi: 26, lo: 6.8, r0: 14.6, r1: 16.2 }, { a: 78, vao: 62, hi: 21, lo: 8.6, r0: 12.2, r1: 12.8 },
  { a: 22, vao: 150, hi: 20, lo: 1.5, r0: 15.5, r1: 20.2 }, { a: -20, vao: 120, hi: 26, lo: 3.4, r0: 15, r1: 16.2 }, { a: -62, vao: 118, hi: 24, lo: 1.8, r0: 15, r1: 20 }, { a: -96, vao: 88, hi: 30, lo: 4, r0: 14.4, r1: 15.4 },
];
function vortice(m) {
  const N = 44; for (const L of LAMINAS) {
    const pt = s => { const a = (L.a - L.vao * s) * PI / 180, r = L.r0 + (L.r1 - L.r0) * Math.min(1, s * 1.35) ** 1.3, q = 1 - Math.pow(1 - Math.pow(1 - s, 2.1), 1 / 1.55), fim = Math.max(0, (s - .72) / .28), fs = fim * fim * (3 - 2 * fim); return [Math.cos(a) * r, L.lo * (1 - fs) + .12 * fs + (L.hi - L.lo) * q, Math.sin(a) * r, a]; };
    const s = i => Math.pow(i / N, 1.5), pos = [], uv = [], cap = [], cuv = [], jar = [], juv = [], bor = []; let u = 0, ant = null;
    for (let i = 0; i <= N; i++) { const p = pt(s(i)); if (ant) u += Math.hypot(p[0] - ant[0], p[2] - ant[2]); ant = p; bor.push(V3(p[0], p[1], p[2])); const ca = Math.cos(p[3]), sa = Math.sin(p[3]);
      pos.push(p[0], 0, p[2], p[0], p[1], p[2]); uv.push(u, 0, u, p[1]); cap.push(p[0], p[1], p[2], p[0] - ca * .7, p[1], p[2] - sa * .7); cuv.push(0, 0, 0, 0); jar.push(p[0] - ca * .7, p[1] - .12, p[2] - sa * .7, p[0] - ca * 3.2, p[1] + .1, p[2] - sa * 3.2); juv.push(u, 0, u, 2.5); }
    const idx = []; for (let i = 0; i < N; i++) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } const inv = idx.map((_, i) => idx[i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i]);
    m.add('torre', geo(pos, uv, inv)); m.add('branco', geo(cap, cuv, idx), B); m.add('grama', geo(jar, juv, idx)); m.add('branco', tubo(bor, .2, 5, 60), B); m.add('luz', tubo(bor.slice(10).map(p => p.clone().add(V3(0, -.42, 0)).multiply(V3(1.012, 1, 1.012))), .06, 4, 44), '#9fd2ff');
  }
  const C = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * PI; C.push([Math.cos(a) * 13.6, Math.sin(a) * 13.6]); } m.add('branco', tampa(C, 1.2), '#eef2f7'); m.add('torre', parede(C, 0, 7.6, { suave: true })); m.add('grama', tampa(C, 7.6, 1));
}
/* ---------- prédios em gota ---------- */
function gotaPredio(k, mats) {
  const s = SALAS[k], P = s.g.pts, m = new Molde(), casca = new THREE.Group(), fixo = new THREE.Group(), h = s.alt, terr = s.terracos || 0;
  // laje de teto com beiral e borda arredondada
  const R0 = folga(P, .55), R1 = folga(P, .95), R2 = folga(P, .6);
  m.add('branco', tampa(R2, h + .75), B); const faixa = (A, Bp, y0, y1) => { const pos = [], uv = [], n = A.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n; for (const q of [[A[i], y0], [Bp[j], y1], [A[j], y0], [A[i], y0], [Bp[i], y1], [Bp[j], y1]]) { pos.push(q[0][0], q[1], q[0][1]); uv.push(0, 0); } } return geo(pos, uv); };
  m.add('branco', faixa(R1, R2, h + .45, h + .75), B); m.add('branco', parede(R1, h + .1, h + .45, { suave: true }), B); m.add('branco', faixa(R0, R1, h - .05, h + .1), '#dfe5ec'); m.add('branco', tampa(R0, h - .05, 1, [], true), '#eef2f6');
  m.add('luz', tubo([...R0, R0[0]].map(p => V3(p[0], h - .12, p[1])), .06, 4, P.length), s.cor);
  // claraboia em gota, com nervuras
  const L = [], n = 22, a = s.g.eixo(.07), b = s.g.eixo(.52), d = [b[0] - a[0], b[1] - a[1]], w = s.R * .36; for (let i = 0; i < n; i++) { const t = i / n * 2 * PI, u = .5 - .5 * Math.cos(t), y = Math.sin(t) * (1 - u * .72) * w, l = Math.hypot(...d); L.push([a[0] + d[0] * u - d[1] / l * y, a[1] + d[1] * u + d[0] / l * y]); }
  const lc = cx(L), alt = p => h + .8 + .5 * (1 - Math.hypot(p[0] - lc[0], p[1] - lc[1]) / (w * 1.6)), pos = [], uv = [], ordem = i => i; for (let i = 0; i < n; i++) { const p = L[i], q = L[(i + 1) % n]; pos.push(lc[0], h + 1.35, lc[1], q[0], h + .8, q[1], p[0], h + .8, p[1]); uv.push(0, 0, 0, 0, 0, 0); void ordem; void alt; }
  m.add('claraboia', geo(pos, uv), '#58d8d0'); m.add('branco', tubo([...L, L[0]].map(p => V3(p[0], h + .82, p[1])), .12, 4, n), B); for (let i = 1; i < n; i += 2) m.add('branco', tubo([V3(L[i][0], h + .84, L[i][1]), V3(lc[0], h + 1.38, lc[1])], .04, 3), B);
  // paredes de vidro (com vão de porta) e lajes finas
  if (k === 'garagem') { m.add('vidroClaro', parede(P, .2, h, { suave: true })); for (let i = 0; i < P.length; i += 4) m.add('metal', cil(.13, .13, h, 8), '#e8edf4', mtx(P[i][0], h / 2, P[i][1])); }
  else m.add('gota', parede(P, .15, h, { suave: true }));
  for (let y = 2.4; y < h - 1; y += 2.4) if (k !== 'garagem') m.add('branco', parede(folga(P, .14), y - .07, y + .07, { suave: true }), B);
  m.fim(mats, casca);
  // base, terraços da cauda e marquise da porta (continuam quando o teto abre)
  m.add('branco', parede(folga(P, .5), 0, .16, { suave: true }), '#e9edf2'); m.add('branco', tampa(folga(P, .5), .16), '#eef1f5');
  const t1 = s.g.dir(1); for (let i = 0; i < terr; i++) { const q = 1 - i / terr, e = s.g.eixo(1), r = s.R * s.ponta0 * (1.5 + q * .9), av = 1.2 + i * 1.75, O = []; for (let j = 0; j < 26; j++) { const g = j / 26 * 2 * PI; O.push([e[0] + t1[0] * (av * .75 + Math.cos(g) * r * 1.45) - t1[1] * Math.sin(g) * r, e[1] + t1[1] * (av * .75 + Math.cos(g) * r * 1.45) + t1[0] * Math.sin(g) * r]); }
    const y = (h - 1.4) * q * .82 + .35; m.add('branco', parede(O, y - .38, y, { suave: true }), B); m.add('branco', tampa(O, y), B); m.add('branco', tampa(O, y - .38, 1, [], true), '#cfd6de'); m.add('gota', parede(encolhe(O, .84), .1, y - .3, { suave: true })); if (i % 2 === 0) m.add('grama', tampa(encolhe(O, .55), y + .04)); }
  const [px, pz] = s.pPorta, [nx, nz] = s.nPorta, ry = Math.atan2(nx, nz); m.add('branco', caixa(4.4, .22, 2.6), B, mtx(px + nx * 1.1, 3.1, pz + nz * 1.1, ry)); m.add('luz', caixa(3.6, .06, .1), s.cor, mtx(px + nx * 2.35, 2.98, pz + nz * 2.35, ry));
  for (const x of [-1.9, 1.9]) m.add('metal', cil(.07, .07, 3, 8), '#dfe6ef', mtx(px + nx * 2.1 + nz * x, 1.5, pz + nz * 2.1 - nx * x)); m.add('metal', caixa(2.8, 2.7, .12), '#1b2a44', mtx(px + nx * .12, 1.45, pz + nz * .12, ry)); m.add('luz', caixa(.06, 2.5, .05), '#ffffff', mtx(px + nx * .22, 1.45, pz + nz * .22, ry));
  m.fim(mats, fixo); const g = new THREE.Group(); g.add(fixo, casca); return { g, casca, fixo };
}
/* ---------- chão: ruas, praça, passeios, água ---------- */
function chao(m) {
  const eixo = (L, w, y, mat, borda) => { const c = curva(L, 110); if (borda) m.add('branco', fita(c, -w / 2 - .5, w / 2 + .5, y - .02), '#e3e6ea'); m.add(mat, fita(c, -w / 2, w / 2, y)); return c; };
  const rampa = curva(RUA[0], 120), hy = t => t < .3 ? -11.8 + 11.86 * Math.min(1, t / .26) ** 1.2 : .06; m.add('branco', fita(rampa, -3.7, 3.7, t => hy(t) - .02), '#e3e6ea'); m.add('asfalto', fita(rampa, -3, 3, hy)); m.add('branco', fita(rampa.slice(0, 40), -3.7, 3.7, t => hy(t * .33) - .5), '#cfd5dc');
  for (let i = 0; i < 34; i += 6) for (const e of [1]) { const p = rampa[i], y = hy(i / 120); m.add('branco', cil(1, 1.2, 14, 10), '#dfe3e8', mtx(p[0], y - 7.6, p[1])); void e; }
  const leste = eixo(RUA_LESTE[0], 5, .05, 'asfalto', true); for (const [c, y] of [[rampa, .085], [leste, .075]]) for (let i = c === rampa ? 40 : 2; i < c.length - 2; i += 3) m.add('branco', fita([c[i], c[i + 1]], -.09, .09, y), '#f5f5f4');
  eixo(CALCADA[0], CALCADA[1], .06, 'pedra'); PASSEIOS.forEach(([L, w]) => m.add('pedra', fita(curva(L, 40), -w / 2, w / 2, .065)));
  // praça em volta da torre e avental de cada prédio
  const disco = (r, x = 0, z = 0, n = 64) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * PI; return [x + Math.cos(a) * r, z + Math.sin(a) * r]; });
  m.add('pedra', tampa(disco(24.5), .1)); for (const s of Object.values(SALAS)) { m.add('pedra', tampa(folga(s.g.pts, s === SALAS.garagem ? 4 : 2.8), .08)); }
  m.add('asfalto', tampa([[-34, 68.4], [-8, 70.5], [2, 71.5], [2, 76], [-20, 76], [-40, 73.5]], .087)); for (let i = 0; i < 7; i++) m.add('branco', caixa(.12, .02, 4.4), '#f5f5f4', mtx(-31 + i * 4.1, .1, 71.2 + i * .33, .1));
  m.add('pedra', tampa([[-14, 20], [-24, 12], [-31, 26], [-31, 36], [-14, 46], [2, 52], [16, 42], [20, 30], [14, 18]], .07));
  // escadaria em faixas que desce da torre, como na foto
  for (const [[L, w], n, y0] of [[ESCADARIA, 11, .13], [ESCADARIA2, 6, .12]]) { const c = curva(L, 90); m.add('branco', fita(c, -w / 2, w / 2, y0), '#d7dce3'); for (let i = 0; i < n; i++) { const a = -w / 2 + w * i / n, y = y0 + .05 + (i % 2) * .07; m.add('metal', fita(c, a + .05, a + w / n * .52, y), i % 2 ? '#eef2f7' : '#c4ccd8'); m.add('tinta', fita(c, a + w / n * .56, a + w / n * .94, y0 + .012), '#3a404b'); } }
  // água
  m.add('branco', tampa(folga(LAGO, 1.1), .1), '#eef1f4'); m.add('agua', tampa(LAGO, .14)); m.add('branco', tampa(folga(ESPELHO, .9), .15), B); m.add('aguaEscura', tampa(ESPELHO, .18));
  for (const [x, z] of [[-30, -28], [-44, -24]]) m.add('branco', cil(.35, .5, .5, 10), B, mtx(x, .3, z));
  // riscos brancos no gramado
  for (const [L, w] of [[[[24, 45], [40, 45], [58, 40.5], [73, 30]], .7], [[[14, 53], [28, 53.6], [44, 53], [60, 50]], .7], [[[25, -14], [27, 2], [24, 14], [31, 19], [46, 11]], 1], [[[-30, 52], [-22, 56], [-8, 55], [2, 57]], .8], [[[-70, 2], [-60, 5], [-48, 4]], .9], [[[-70, -26], [-56, -34], [-46, -46], [-20, -54]], 1.2], [[[16, -28], [28, -36], [48, -38], [66, -10]], 1]]) m.add('branco', fita(curva(L, 50), -w / 2, w / 2, .055), '#f2f4f6');
  // ondulações de grama
  for (const [x, z, r, h] of [[-12, -34, 9, 1.3], [66, -4, 7, 1.5], [22, -28, 7, 1.1], [-66, 14, 6, 1.1], [-48, -42, 7, 1.2]]) { const g = new THREE.SphereGeometry(r, 24, 8, 0, PI * 2, 0, PI / 2), u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), p.getZ(i)); m.add('grama', g, B, mtx(x, 0, z, 0, 0, 0, [1.3, h / r, 1])); }
}
/* ---------- quadra de tênis (medidas oficiais) ---------- */
function quadra(m) {
  const { c, ang, hu, hv } = QUADRA, T = (x, y, z, ry = 0) => mtx(c[0], 0, c[1], -ang).multiply(mtx(x, y, z, ry)), ret = (w, d, x, z, y, cor, k = 'tinta') => m.add(k, new THREE.PlaneGeometry(w, d).rotateX(-PI / 2), cor, T(x, y, z));
  ret(hu * 2 + 1.4, hv * 2 + 1.4, 0, 0, .1, '#eef1f5'); ret(hu * 2, hv * 2, 0, 0, .13, '#1f7a4c'); ret(23.77, 10.97, 0, 0, .16, '#1f5fd6');
  const li = (w, d, x, z) => ret(w, d, x, z, .19, B, 'branco'), X = 11.885, Z = 5.485, s = 4.115, q = .11;
  [-X, X].forEach(x => li(q, 10.97, x, 0)); [-Z, Z, -s, s].forEach(z => li(23.77, q, 0, z)); [-6.4, 6.4].forEach(x => li(q, s * 2, x, 0)); li(12.8, q, 0, 0); [-X + .15, X - .15].forEach(x => li(.3, q, x, 0));
  [-6.4, 6.4].forEach(z => m.add('metal', cil(.07, .07, 1.2, 8), '#dfe6ef', T(0, .7, z))); m.add('branco', caixa(.05, .09, 12.8), B, T(0, 1.13, 0));
  for (let i = 0; i <= 42; i++) m.add('tinta', caixa(.02, .92, .02), '#1b2433', T(0, .64, -6.3 + i * .3)); for (let j = 0; j < 6; j++) m.add('tinta', caixa(.02, .02, 12.7), '#1b2433', T(0, .25 + j * .16, 0));
  // alambrado de vidro com perfil prata, bancos, cadeira do juiz e refletores
  for (const [w, x, z, ry] of [[hu * 2, 0, -hv, 0], [hv * 2, -hu, 0, PI / 2], [hv * 2, hu, 0, PI / 2]]) { m.add('vidroClaro', caixa(w, 2.6, .05), B, T(x, 1.45, z, ry)); m.add('metal', caixa(w, .1, .12), '#e8eef6', T(x, 2.8, z, ry)); const n = Math.round(w / 3); for (let i = 0; i <= n; i++) { const d = -w / 2 + w * i / n; m.add('metal', caixa(.08, 2.8, .08), '#dfe6ef', ry ? T(x, 1.4, d) : T(x + d, 1.4, z)); } }
  for (const x of [-4, 4]) { m.add('branco', caixa(3, .12, .7), B, T(x, .55, -7.6)); m.add('tinta', caixa(2.6, .4, .1), '#d4af37', T(x, .32, -7.6)); }
  m.add('metal', caixa(.08, 2, .08), '#c9d2de', T(-.5, 1.1, -7.3)); m.add('metal', caixa(.08, 2, .08), '#c9d2de', T(.5, 1.1, -7.3)); m.add('tinta', caixa(1.1, .12, .9), '#e3423b', T(0, 2.1, -7.4)); m.add('tinta', caixa(1.1, .8, .1), '#e3423b', T(0, 2.5, -7.85));
  for (const [x, z] of [[-14, -hv - .6], [14, -hv - .6], [-14, hv + .6], [14, hv + .6]]) { m.add('metal', cil(.09, .14, 8.4, 8), '#e4eaf2', T(x, 4.2, z)); m.add('metal', caixa(1.8, .16, .5), '#c9d2de', T(x, 8.4, z - Math.sign(z) * .5)); m.add('luz', caixa(1.6, .05, .4), '#ffffff', T(x, 8.3, z - Math.sign(z) * .5)); }
}
/* ---------- heliponto, casa, anfiteatro, estufa e lote ---------- */
function anexos(m) {
  { const [x, z] = HELIPONTO, d = (r, y, h, cor = B, r2 = r) => m.add('branco', cil(r, r2, h, 56), cor, mtx(x, y, z)); d(9.4, .35, .7, '#dfe4ea', 7.6); d(9.6, 1, .5); m.add('gota', parede(Array.from({ length: 48 }, (_, i) => [x + Math.cos(i / 48 * 2 * PI) * 7.6, z + Math.sin(i / 48 * 2 * PI) * 7.6]), 1.2, 2.6, { suave: true })); d(8.8, 2.85, .5); d(7.2, 3.3, .4); d(5.6, 3.62, .3); m.add('tinta', cil(4.9, 4.9, .06, 48), '#22407f', mtx(x, 3.81, z));
    m.add('branco', new THREE.TorusGeometry(4, .16, 4, 48).rotateX(PI / 2), '#ffd76a', mtx(x, 3.85, z)); for (const a of [-1.1, 1.1]) m.add('branco', caixa(.5, .05, 3.6), B, mtx(x + a, 3.87, z)); m.add('branco', caixa(2.2, .05, .5), B, mtx(x, 3.87, z)); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; m.add('luz', new THREE.SphereGeometry(.12, 6, 5), i % 2 ? '#7fd0ff' : '#ff6a5e', mtx(x + Math.cos(a) * 6.8, 3.6, z + Math.sin(a) * 6.8)); } }
  // casa: seis pavilhões em cunha, como o conjunto à direita na foto
  { const [x, z] = CASA; for (let i = 0; i < 6; i++) { const u = (i % 3 - 1) * 5.6, v = (i < 3 ? -2.9 : 2.7), a = -.32, L = [[-2.4, -2.1], [2.2, -2.4], [2.7, 1.5], [-.2, 2.4], [-2.6, 1.6]].map(([p, q]) => { const X = u + p + v * .3, Z = v + q; return [x + X * Math.cos(a) - Z * Math.sin(a), z + X * Math.sin(a) + Z * Math.cos(a)]; }), h = 3.4 + (i * 5 % 3) * .5; m.add('branco', tampa(folga(L, .5), .14), '#e9edf2'); m.add('gota', parede(L, .1, h)); m.add('branco', parede(folga(L, .35), h, h + .4), B); m.add('branco', tampa(folga(L, .35), h + .4), B); m.add('branco', tampa(folga(L, .35), h, 1, [], true), '#dfe5ec'); m.add('claraboia', caixa(1.6, .12, .7), '#58d8d0', mtx(cx(L)[0], h + .46, cx(L)[1], .3)); } }
  { const [x, z] = ANFI, arco = (r, a0, a1, n = 26) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + Math.cos(a) * r, z + Math.sin(a) * r]; }), a0 = -2.75, a1 = -.1; for (let i = 0; i < 6; i++) { const r = 5.4 + i * 1.15, O = [...arco(r + 1.15, a0, a1), ...arco(r, a1, a0)], y = .45 + i * .45; m.add('branco', parede(O, 0, y), '#e6eaf0'); m.add('branco', tampa(O, y), i % 2 ? '#f7f9fb' : '#dfe6ee'); if (i % 2) m.add('luz', tubo(arco(r + .03, a0, a1).map(p => V3(p[0], y - .08, p[1])), .04, 4, 26), '#5aa7ff'); }
    m.add('tinta', cil(4.6, 4.8, .5, 40), '#1f5fd6', mtx(x, .25, z)); m.add('branco', new THREE.TorusGeometry(4.6, .1, 4, 40).rotateX(PI / 2), '#e3b341', mtx(x, .5, z)); m.add('metal', caixa(6, 3, .2), '#1a2540', mtx(x + .6, 2.3, z + 4.4, .1)); m.add('luz', caixa(5.6, 2.6, .05), '#2f7bff', mtx(x + .6, 2.3, z + 4.27, .1)); }
  { const [x, z] = DOMO, g = new THREE.IcosahedronGeometry(6.4, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, Math.max(0, p.getY(i)) * .95); g.computeVertexNormals(); m.add('vidroClaro', g, B, mtx(x, .1, z)); const e = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(6.42, 2), 1).attributes.position; for (let i = 0; i < e.count; i += 2) { if (e.getY(i) < -.1 || e.getY(i + 1) < -.1) continue; m.add('branco', tubo([V3(x + e.getX(i), .1 + e.getY(i) * .95, z + e.getZ(i)), V3(x + e.getX(i + 1), .1 + e.getY(i + 1) * .95, z + e.getZ(i + 1))], .06, 3), B); } m.add('branco', cil(6.7, 6.9, .4, 40), '#e8ecf1', mtx(x, .2, z));
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 1 + (i * 37 % 45) / 10; m.add('folha', new THREE.IcosahedronGeometry(.5 + i % 3 * .25, 1), ['#2f9e44', '#e3423b', '#f0b429', '#3a7bff', '#7bd44a'][i % 5], mtx(x + Math.cos(a) * r, .7, z + Math.sin(a) * r)); } }
  { const [x, z] = LOTE; m.add('pedra', tampa(Array.from({ length: 40 }, (_, i) => [x + Math.cos(i / 40 * 2 * PI) * 12, z + Math.sin(i / 40 * 2 * PI) * 10.5]), .075)); for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * PI; m.add('tinta', caixa(1.8, .03, .22), '#2f6fe4', mtx(x + Math.cos(a) * 11.2, .11, z + Math.sin(a) * 9.7, -Math.atan2(Math.cos(a) * 9.7, -Math.sin(a) * 11.2))); } }
}
/* ---------- carros ---------- */
export function carro(m, M0, cor, tipo = 0) {
  const L = [[-2.25, .38], [-2.3, .72], [-2.02, .95], [-1.35, 1.02], [-.62, 1.36 + tipo * .1], [.42, 1.38 + tipo * .12], [1.22, .96], [2.05, .8], [2.3, .55], [2.22, .34]], s = new THREE.Shape(L.map(p => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(s, { depth: 1.62, bevelEnabled: true, bevelSize: .1, bevelThickness: .14, bevelSegments: 2, steps: 1 }); g.translate(0, 0, -.81); m.add('metal', g, cor, M0);
  const v = new THREE.Shape([[-1.2, 1.02], [-.58, 1.3 + tipo * .1], [.38, 1.32 + tipo * .12], [1.08, .98]].map(p => new THREE.Vector2(...p))), gv = new THREE.ExtrudeGeometry(v, { depth: 1.98, bevelEnabled: false }); gv.translate(0, 0, -.99); m.add('metal', gv, '#0b1220', M0); const pb = new THREE.PlaneGeometry(1.44, .86).rotateX(-1.1).rotateY(PI / 2); void pb;
  for (const [x0, y0, x1, y1] of [[1.24, .99, .46, 1.41 + tipo * .12], [-1.36, 1.05, -.66, 1.39 + tipo * .1]]) { const l = Math.hypot(x1 - x0, y1 - y0); m.add('metal', caixa(l, .03, 1.5), '#0b1220', M0.clone().multiply(mtx((x0 + x1) / 2, (y0 + y1) / 2 + .025, 0, 0, 0, Math.atan2(y1 - y0, x1 - x0)))); }
  for (const x of [-1.38, 1.42]) for (const z of [-.86, .86]) { m.add('tinta', cil(.36, .36, .26, 18).rotateX(PI / 2), '#12151b', M0.clone().multiply(mtx(x, .36, z))); m.add('metal', cil(.23, .23, .28, 10).rotateX(PI / 2), '#d8dfe8', M0.clone().multiply(mtx(x, .36, z))); }
  for (const z of [-.62, .62]) { m.add('luzSala', caixa(.06, .1, .42), '#fff6da', M0.clone().multiply(mtx(2.3, .68, z))); m.add('luzSala', caixa(.06, .09, .46), '#ff3b30', M0.clone().multiply(mtx(-2.36, .76, z))); }
}
/* ---------- árvores (instanciadas) ---------- */
function arvores(mats, mobile) {
  const g = new THREE.Group(), copa = (blobs, det) => { const m = new Molde(); for (const [x, y, z, r, q = 1] of blobs) { const e = new THREE.IcosahedronGeometry(r, det), p = e.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const k = 1 + .13 * Math.sin(p.getX(i) * 5.1 + p.getY(i) * 7.3 + p.getZ(i) * 6.1 + x * 9); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * q, p.getZ(i) * k); const l = .62 + .38 * Math.min(1, Math.max(0, (p.getY(i) + r * q + (y - 2.4) * .5) / (r * 2.2))); c.push(l, l, l); } e.setAttribute('normal', p.clone()); e.normalizeNormals(); e.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); m.add('folha', e, B, mtx(x, y, z)); } const t = new THREE.Group(); m.fim(mats, t); return t.children[0].geometry; };
  const D = mobile ? 1 : 1, tipos = [copa([[0, 3.6, 0, 1.5], [.95, 3, .35, 1.05], [-.85, 3.15, -.3, 1.1], [.1, 3, -.95, .95], [-.2, 4.6, .2, .95]], D), copa([[0, 3.1, 0, 1.05, 2.1], [0, 4.7, 0, .62, 1.7]], D), copa([[0, 4, 0, 1.9, .5], [1.2, 3.6, .5, 1.1, .5], [-1.1, 3.7, -.5, 1.2, .5]], D)];
  const cores = [['#4caf3d', '#5fc24a', '#3b9a3a', '#79cf52'], ['#2f8f45', '#3aa655', '#2b7d3f'], ['#58b848', '#8bd05a', '#e3b341', '#d8483c']], L = [[], [], []];
  const ok = (x, z, f) => Math.hypot(x, z) < ILHA_R - 3 && !ocupado(x, z, f) && distQuadra(x, z) > 2.2 && !(x > 6 && x < 54 && z > 64 && distQuadra(x, z) < 13) && Math.hypot(x - LOTE[0], z - LOTE[1]) > 13.5, faixas = [[RUA, 1], [RUA_LESTE, 1], [CALCADA, .6], [ESCADARIA, 1.4], [ESCADARIA2, 1.2], ...PASSEIOS.map(p => [p, .8])].map(([[c, w], f]) => [curva(c, 60), w / 2 + f]), PRACA = [[-14, 20], [-24, 12], [-31, 26], [-31, 36], [-14, 46], [2, 52], [16, 42], [20, 30], [14, 18]];
  const via = (x, z) => faixas.some(([c, w]) => c.some(p => Math.hypot(p[0] - x, p[1] - z) < w)) || Math.hypot(x, z) < 26 || DENTRO(PRACA, x, z) || (x > -42 && x < 4 && z > 66 && z < 78);
  const vistos = [], poe = (x, z, t, s) => { if (!ok(x, z, 2.6) || via(x, z) || vistos.some(v => Math.hypot(v[0] - x, v[1] - z) < 2.5)) return; vistos.push([x, z]); L[t].push([x, z, s]); };
  for (const [c, d] of [[curva(CALCADA[0], 70), 3.4], [curva(CALCADA[0], 70), -3.2]]) c.forEach((p, i) => { const q = c[Math.min(c.length - 1, i + 1)], o = c[Math.max(0, i - 1)], l = Math.hypot(q[0] - o[0], q[1] - o[1]); poe(p[0] - (q[1] - o[1]) / l * d, p[1] + (q[0] - o[0]) / l * d, i % 4 ? 0 : 1, .95 + rnd() * .35); });   // alamedas
  const n = mobile ? 900 : 1500; for (let i = 0; i < n && vistos.length < (mobile ? 190 : 270); i++) { const a = rnd() * 6.283, r = 26 + Math.sqrt(rnd()) * 63, x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 40 && Math.abs(x) < 62 && r < 80 && rnd() < .6) continue; poe(x, z, rnd() < .55 ? 0 : rnd() < .5 ? 1 : 2, .75 + rnd() * .75); }
  const o = new THREE.Object3D(), c = new THREE.Color(), tr = new THREE.InstancedMesh(new THREE.CylinderGeometry(.13, .22, 3, 6).translate(0, 1.5, 0), new THREE.MeshStandardMaterial({ color: '#7a5636', roughness: .95 }), vistos.length); let k = 0;
  L.forEach((l, t) => { const im = new THREE.InstancedMesh(tipos[t], mats.folha, l.length); l.forEach(([x, z, s], i) => { o.position.set(x, 0, z); o.rotation.y = rnd() * 6; o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); tr.setMatrixAt(k++, o.matrix); im.setColorAt(i, c.set(cores[t][Math.floor(rnd() * cores[t].length * (t === 2 ? .999 : 1))])); }); im.castShadow = true; im.raycast = () => {}; g.add(im); });
  tr.raycast = () => {}; tr.castShadow = true; g.add(tr); return g;
}
function postes(m) { const vist = []; for (const [L, w] of [CALCADA, RUA_LESTE, ...PASSEIOS]) curva(L, 26).forEach((p, i) => { if (i % 2 || Math.hypot(...p) > 87 || vist.some(v => Math.hypot(v[0] - p[0], v[1] - p[1]) < 6)) return; const x = p[0] + w / 2 + .5, z = p[1]; if (ocupado(x, z, .6) || distQuadra(x, z) < 1) return; vist.push(p); m.add('metal', cil(.05, .07, 2.6, 6), '#d5dce6', mtx(x, 1.3, z)); m.add('luz', new THREE.SphereGeometry(.2, 8, 6), '#ffe9b8', mtx(x, 2.7, z)); });
  for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * PI; m.add('luz', cil(.16, .16, .05, 10), '#bfe0ff', mtx(Math.cos(a) * 21.4, .13, Math.sin(a) * 21.4)); }
  // canteiros da praça: grama, flores azuis e vermelhas, bancos
  for (const [x, z, r] of [[-12, 37.5, 1.5], [21.5, -11, 1.8], [-20, -15, 2], [19, 24.5, 2.4], [-8, 51, 1.6]]) { m.add('branco', cil(r, r + .1, .5, 28), B, mtx(x, .3, z)); m.add('grama', tampa(Array.from({ length: 24 }, (_, i) => [x + Math.cos(i / 24 * 2 * PI) * (r - .25), z + Math.sin(i / 24 * 2 * PI) * (r - .25)]), .57)); for (let i = 0; i < 9; i++) { const a = i * 2.4, q = (r - .6) * Math.sqrt(i / 9); m.add('folha', new THREE.IcosahedronGeometry(.32, 1), ['#2f6fe4', '#e3423b', '#f0b429', '#ffffff'][i % 4], mtx(x + Math.cos(a) * q, .75, z + Math.sin(a) * q)); } }
}

export function montarPredio({ renderer, noite, mobile }) {
  for (const s of Object.values(SALAS)) s.ponta0 = s.ponta || .22;
  const env = ambiente(renderer, noite), mats = materiais(env, noite), g = new THREE.Group(), salas = {};
  let m = new Molde(); TORRES.forEach(t => torre(m, t)); vortice(m); m.fim(mats, g);
  m = new Molde(); chao(m); m.fim(mats, g, { sombra: false });
  m = new Molde(); quadra(m); anexos(m); postes(m); [['#1f5fd6', -29, 71.2, 1.65], ['#d5202b', -20.8, 71.9, 1.65], ['#e9edf2', -12.6, 72.6, -1.5]].forEach(([c, x, z, r], i) => carro(m, mtx(x, .1, z, r), c, i === 2 ? 1 : 0)); m.fim(mats, g);
  for (const k of Object.keys(SALAS)) { salas[k] = gotaPredio(k, mats); g.add(salas[k].g); }
  g.add(arvores(mats, mobile));
  // logo no alto de uma face: na torre da frente e na torre escura, à direita
  const face = (T, i, y, lado) => { const a = T.P[i], b = T.P[(i + 1) % T.P.length], c = cx(T.P), x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2; let nx = b[1] - a[1], nz = a[0] - b[0]; if (nx * (x - c[0]) + nz * (z - c[1]) < 0) { nx = -nx; nz = -nz; } const l = Math.hypot(nx, nz); return { x: x + nx / l * .35, y, z: z + nz / l * .35, ry: Math.atan2(nx, nz), lado }; };
  const emblemas = [face(TORRES[2], 2, 26.5, 6.4), face(TORRES[5], 1, 37, 8)];
  return { g, mats, env, salas, emblemas, passo: T => { mats.onda.offset.set(T * .012, T * .008); } };
}
