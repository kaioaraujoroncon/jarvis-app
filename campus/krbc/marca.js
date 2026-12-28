// KRBC · letreiros da logo em relevo. As medidas são as mesmas de marca/gerar_logo.py (grade de 190 x 204, traço 10,7).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const PRETO = '#0e0e10', OFF = '#f2efe8';
const L = 190, A = 204, T = 5.35, arco = (cx, cy, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }), q = Math.PI / 2;
const TRACOS = [
  [[5.4, 5.4], [5.4, 83.6]], [[65.5, 5.4], [5.4, 48.6]], [[23.4, 35.6], [65.5, 83.6]],
  [[120.6, 83.6], [120.6, 5.4], ...arco(157.4, 27.2, 21.8, -q, q, 18), [120.6, 49]], [[155, 49], [184.7, 83.6]],
  [[5.4, 198.6], [5.4, 120.6], ...arco(38, 140.1, 19.5, -q, q, 16), [5.4, 159.6]], [[38, 159.6], ...arco(42.4, 179.1, 19.5, -q, q, 16), [5.4, 198.6]],
  arco(155.05, 159.5, 39, -.787, -.787 - 4.71, 40),
];
// letras em relevo, centradas na origem, viradas para +z, com "alt" metros de altura
function letras(alt, prof) {
  const k = alt / A, g = [], P = p => [(p[0] - L / 2) * k, (A / 2 - p[1]) * k];
  for (const t of TRACOS) for (let i = 0; i < t.length; i++) {
    const a = P(t[i]); g.push(new THREE.CylinderGeometry(T * k, T * k, prof, 20).rotateX(q).translate(a[0], a[1], prof / 2));
    if (i < t.length - 1) { const b = P(t[i + 1]), d = Math.hypot(b[0] - a[0], b[1] - a[1]); g.push(new THREE.BoxGeometry(d, T * 2 * k, prof).rotateZ(Math.atan2(b[1] - a[1], b[0] - a[0])).translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, prof / 2)); }
  }
  const m = mergeGeometries(g); g.forEach(x => x.dispose()); return m;
}
// placa quadrada de cantos redondos com as letras: preta com letras claras (padrão) ou o contrário
export function placa(lado, { claro = false, env = null, prof = .18 } = {}) {
  const o = new THREE.Group(), r = lado * .06, m = lado / 2, s = new THREE.Shape(); s.moveTo(-m + r, -m); s.lineTo(m - r, -m); s.absarc(m - r, -m + r, r, -q, 0); s.lineTo(m, m - r); s.absarc(m - r, m - r, r, 0, q); s.lineTo(-m + r, m); s.absarc(-m + r, m - r, r, q, Math.PI); s.lineTo(-m, -m + r); s.absarc(-m + r, -m + r, r, Math.PI, 3 * q);
  const f = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: false, curveSegments: 6 }), new THREE.MeshStandardMaterial({ color: claro ? OFF : PRETO, roughness: .45, envMap: env, envMapIntensity: .25 })), l = new THREE.Mesh(letras(lado * .66, prof * .7), new THREE.MeshBasicMaterial({ color: claro ? PRETO : OFF, toneMapped: false }));
  l.position.z = prof; f.castShadow = true; for (const x of [f, l]) { x.raycast = () => {}; o.add(x); } return o;
}
// desenho plano (SVG) sobre uma tela 3D, para a versão com o nome da empresa
export function imagem(arq, w, h, px = 1024) {
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * h / w); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const i = new Image(); i.onload = () => { c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); t.needsUpdate = true; }; i.src = arq;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.raycast = () => {}; return m;
}
