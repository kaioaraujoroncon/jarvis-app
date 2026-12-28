// KRBC · ferramentas de modelagem: juntam muita geometria em poucas chamadas de desenho (importante no iPhone).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const _c = new THREE.Color();
export class Molde {
  constructor() { this.b = {}; }
  // guarda uma geometria no balde do material "k", com cor por vértice
  add(k, g, cor = '#fff', m = null) {
    if (g.index) g = g.toNonIndexed(); if (m) g.applyMatrix4(m);
    const n = g.attributes.position.count; if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    if (!g.attributes.color) { _c.set(cor); const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
    for (const q of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(q)) g.deleteAttribute(q);
    (this.b[k] = this.b[k] || []).push(g); return g;
  }
  // cria um Mesh por material
  fim(mats, grupo, o = {}) { for (const [k, l] of Object.entries(this.b)) { const m = new THREE.Mesh(mergeGeometries(l), mats[k]); m.castShadow = o.sombra !== false && !/^(luz|holo|vidroClaro|agua)/.test(k); m.receiveShadow = !/^(luz|holo)/.test(k); m.raycast = () => {}; m.name = k; grupo.add(m); l.forEach(g => g.dispose()); } this.b = {}; return grupo; }
}
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3();
export const mtx = (x, y, z, ry = 0, rx = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), Array.isArray(s) ? S.set(...s) : S.set(s, s, s));

export function geo(pos, uv, idx) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); if (idx) g.setIndex(idx); g.computeVertexNormals(); return g; }
// polígono plano virado para cima; y pode ser número ou função (x,z)
export function tampa(P, y, esc = 1, furos = [], baixo = false) {
  const c = P.map(p => new THREE.Vector2(p[0], p[1])), h = furos.map(f => f.map(p => new THREE.Vector2(p[0], p[1])));
  const T = THREE.ShapeUtils.triangulateShape(c, h), all = [...c, ...h.flat()], pos = [], uv = [], fy = typeof y === 'function' ? y : () => y;
  for (let [a, b, d] of T) { const A = all[a], B = all[b], D = all[d], cr = (B.x - A.x) * (D.y - A.y) - (B.y - A.y) * (D.x - A.x); if ((cr > 0) !== baixo) [b, d] = [d, b]; for (const i of [a, b, d]) { const p = all[i]; pos.push(p.x, fy(p.x, p.y), p.y); uv.push(p.x * esc, p.y * esc); } }
  return geo(pos, uv);
}
export const area = P => { let s = 0; for (let i = 0; i < P.length; i++) { const [a, b] = P[i], [c, d] = P[(i + 1) % P.length]; s += a * d - c * b; } return s / 2; };
// parede em volta do polígono (normal para fora). y0,y1: número ou função (x,z,i). suave: normais contínuas
export function parede(P, y0, y1, { esc = 1, suave = false, fechado = true, inverte = false } = {}) {
  const f0 = typeof y0 === 'function' ? y0 : () => y0, f1 = typeof y1 === 'function' ? y1 : () => y1, pos = [], uv = [], n = P.length, inv = (area(P) > 0) !== inverte; let u = 0;
  const N = suave ? P.map((p, i) => { const a = P[(i - 1 + n) % n], b = P[(i + 1) % n]; let x = b[1] - a[1], z = -(b[0] - a[0]); const l = Math.hypot(x, z) || 1; const s = inv ? 1 : -1; return [x / l * s, z / l * s]; }) : null, nor = [];
  for (let i = 0; i < (fechado ? n : n - 1); i++) {
    const j = (i + 1) % n, a = P[i], b = P[j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), a0 = f0(a[0], a[1], i), a1 = f1(a[0], a[1], i), b0 = f0(b[0], b[1], j), b1 = f1(b[0], b[1], j);
    const q = [[a[0], a0, a[1], u, a0, i], [b[0], b0, b[1], u + L, b0, j], [b[0], b1, b[1], u + L, b1, j], [a[0], a1, a[1], u, a1, i]];
    for (const k of inv ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { const v = q[k]; pos.push(v[0], v[1], v[2]); uv.push(v[3] * esc, v[4] * esc); if (N) nor.push(N[v[5]][0], 0, N[v[5]][1]); }
    u += L;
  }
  const g = geo(pos, uv); if (N) g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g;
}
// afasta o contorno d metros para fora
export function folga(P, d) { const n = P.length, s = area(P) > 0 ? 1 : -1; return P.map((p, i) => { const a = P[(i - 1 + n) % n], b = P[(i + 1) % n]; let x = b[1] - a[1], z = -(b[0] - a[0]); const l = Math.hypot(x, z) || 1; return [p[0] + x / l * d * s, p[1] + z / l * d * s]; }); }
export function curva(P, n = 60) { const c = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(p[0], 0, p[1])), false, 'centripetal'); return c.getSpacedPoints(n).map(v => [v.x, v.z]); }
// fita no chão ao longo de uma linha, de d0 a d1 em relação ao eixo
export function fita(L, d0, d1, y, esc = 1) {
  const pos = [], uv = [], idx = []; let u = 0, fy = typeof y === 'function' ? y : () => y;
  L.forEach((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; if (i) u += Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]);
    const t = i / (L.length - 1); pos.push(p[0] + nx * d0, fy(t), p[1] + nz * d0, p[0] + nx * d1, fy(t), p[1] + nz * d1); uv.push(u * esc, d0 * esc, u * esc, d1 * esc); if (i < L.length - 1) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } });
  const g = geo(pos, uv, idx); if (g.attributes.normal.getY(0) < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]]; g.setIndex(idx); g.computeVertexNormals(); } return g;
}
export const tubo = (P, r, lados = 5, seg = null) => new THREE.TubeGeometry(P.length === 2 ? new THREE.LineCurve3(...P) : new THREE.CatmullRomCurve3(P), seg || (P.length === 2 ? 1 : P.length * 2), r, lados, false);
export const caixa = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cil = (a, b, h, s = 16) => new THREE.CylinderGeometry(a, b, h, s);
export const rnd = (s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; })(20270101);
// linha quebrada com cantos vivos (parapeitos, molduras)
export function tuboReto(P, r, lados = 4) { const l = []; for (let i = 0; i < P.length - 1; i++) l.push(tubo([P[i], P[i + 1]], r, lados).toNonIndexed()); return mergeGeometries(l); }
