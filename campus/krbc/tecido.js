// KRBC · bandeiras com simulação de tecido (partículas ligadas por molas, integração de Verlet) e vento em rajadas.
import * as THREE from 'three';
import { MASTROS } from './planta.js';
import { OFF, PRETO } from './marca.js';

const NX = 15, NY = 10, L = 3.6, A = 2.3, ALT = 9.2;
function arte(cor, tinta, arq) { const c = document.createElement('canvas'); c.width = 512; c.height = 328; const g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 328); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const i = new Image(); i.onload = () => { const k = 230; g.drawImage(i, (512 - k) / 2, (328 - k) / 2, k, k); if (tinta) { g.globalCompositeOperation = 'source-over'; } t.needsUpdate = true; }; i.src = arq; return t; }

export function bandeiras(env) {
  const g = new THREE.Group(), metal = new THREE.MeshStandardMaterial({ color: '#dfe5ee', metalness: .95, roughness: .22, envMap: env }), ouro = new THREE.MeshStandardMaterial({ color: '#e3b341', metalness: .95, roughness: .25, envMap: env });
  const artes = [[PRETO], ['#1f5fd6'], [PRETO]].map(([c]) => arte(c, 0, 'krbc_simbolo_claro.svg')), S = [];
  MASTROS.forEach(([x, z], k) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(.06, .1, ALT + .3, 12), metal), b = new THREE.Mesh(new THREE.CylinderGeometry(.42, .5, .28, 24), metal), t = new THREE.Mesh(new THREE.SphereGeometry(.15, 14, 10), ouro); p.position.set(x, (ALT + .3) / 2 + .1, z); b.position.set(x, .22, z); t.position.set(x, ALT + .5, z);
    const geo = new THREE.PlaneGeometry(L, A, NX - 1, NY - 1), n = NX * NY, pos = geo.attributes.position, P = new Float32Array(n * 3), O = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const u = i % NX, v = Math.floor(i / NX); P[i * 3] = O[i * 3] = u * L / (NX - 1); P[i * 3 + 1] = O[i * 3 + 1] = -v * A / (NY - 1); P[i * 3 + 2] = O[i * 3 + 2] = Math.sin(u * .5) * .05; }
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: artes[k % 3], side: THREE.DoubleSide, roughness: .75, envMap: env, envMapIntensity: .4 })); m.position.set(x + .08, ALT, z); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true;
    for (const o of [p, b, t, m]) { o.raycast = () => {}; if (o !== m) o.castShadow = true; g.add(o); } S.push({ m, P, O, pos, geo, k });
  });
  const dx = L / (NX - 1), dy = A / (NY - 1), lig = []; for (let v = 0; v < NY; v++) for (let u = 0; u < NX; u++) { const i = v * NX + u; if (u < NX - 1) lig.push([i, i + 1, dx]); if (v < NY - 1) lig.push([i, i + NX, dy]); if (u < NX - 1 && v < NY - 1) { const d = Math.hypot(dx, dy); lig.push([i, i + NX + 1, d], [i + 1, i + NX, d]); } if (u < NX - 2) lig.push([i, i + 2, dx * 2]); }
  let resto = 0;
  function sub(s, T, h, forca, molhado) {
    const { P, O, k } = s, raj = .75 + .35 * Math.sin(T * .7 + k) + .2 * Math.sin(T * 1.9 + k * 2), amort = .985, gr = -(5.5 + molhado * 5) * h * h;
    for (let v = 0; v < NY; v++) for (let u = 1; u < NX; u++) { const i = (v * NX + u) * 3, onda = Math.sin(T * 5.2 - u * .62 + v * .22 + k * 1.7), fx = forca * raj * 17, fz = forca * (onda * 7.5 + Math.sin(T * 2.3 + v * .5 + k) * 3); for (const [q, a] of [[0, fx * h * h], [1, gr + forca * Math.cos(T * 3.1 - u * .4) * 1.2 * h * h], [2, fz * h * h]]) { const c = P[i + q], nv = c + (c - O[i + q]) * amort + a; O[i + q] = c; P[i + q] = nv; } }
    for (let r = 0; r < 5; r++) for (const [a, b, d] of lig) { const i = a * 3, j = b * 3, x = P[j] - P[i], y = P[j + 1] - P[i + 1], z = P[j + 2] - P[i + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, e = (l - d) / l, fa = a % NX === 0, fb = b % NX === 0; if (fa && fb) continue; const ka = fa ? 0 : fb ? 1 : .5, kb = 1 - ka; P[i] += x * e * ka; P[i + 1] += y * e * ka; P[i + 2] += z * e * ka; P[j] -= x * e * kb; P[j + 1] -= y * e * kb; P[j + 2] -= z * e * kb; }
  }
  return { g, passo(T, dt, { vento = 1, molhado = 0 } = {}) { resto = Math.min(.05, resto + dt); const h = 1 / 60; let n = 0; while (resto >= h) { for (const s of S) sub(s, T + n * h, h, vento, molhado); resto -= h; n++; } if (n) for (const s of S) { s.pos.array.set(s.P); s.pos.needsUpdate = true; s.geo.computeVertexNormals(); s.m.material.roughness = .75 - molhado * .35; } } };
}
