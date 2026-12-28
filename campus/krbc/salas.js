// KRBC · interior das salas. Cada sala é montada só quando alguém entra (não pesa na vista de cima).
import * as THREE from 'three';
import { Molde, mtx, tampa, parede, folga, tubo, caixa, cil, rnd } from './kit.js';
import { SALAS } from './planta.js';
import { tela, tex } from './materiais.js';
import { carro } from './predio.js';

const PI = Math.PI, B = '#ffffff', V3 = (x, y, z) => new THREE.Vector3(x, y, z), OURO = '#e3b341', AZUL = '#1f5fd6', PRATA = '#d5dce6', VERM = '#d5202b', NAVY = '#0f1d3d', MAD = '#8a5a35';
const FONTE = '"Plus Jakarta Sans",system-ui,sans-serif';

// Referencial da sala: (s) ao longo do eixo da gota, de 0 na cabeça a 1 na cauda; (l) metros para o lado; rot em relação ao eixo.
function base(k) {
  const s = SALAS[k], m = new Molde(), P = s.g.pts, extras = new THREE.Group();
  const at = (t, l = 0) => { const p = s.g.eixo(Math.max(0, t)), d = s.g.dir(Math.max(0, t)); const a = t < 0 ? t * s.g.L : 0; return [p[0] - d[1] * l + d[0] * a, p[1] + d[0] * l + d[1] * a, Math.atan2(-d[1], d[0])]; };
  const F = (t, l, r = 0) => { const [x, z, a] = at(t, l); return mtx(x, .2, z, a + r); };
  const kit = (M0, e = 1) => { if (e !== 1) M0 = M0.clone().scale(new THREE.Vector3(e, e, e)); return { cx: (w, h, d, x, y, z, c, mat = 'tinta', ry = 0, rx = 0, rz = 0) => m.add(mat, caixa(w, h, d), c, M0.clone().multiply(mtx(x, y, z, ry, rx, rz))), ci: (a, b, h, x, y, z, c, mat = 'tinta', n = 18, rx = 0, rz = 0) => m.add(mat, cil(a, b, h, n), c, M0.clone().multiply(mtx(x, y, z, 0, rx, rz))), g: (geo, c, mat, x, y, z, ry = 0, rx = 0, rz = 0, e = 1) => m.add(mat, geo, c, M0.clone().multiply(mtx(x, y, z, ry, rx, rz, e))) }; };
  return { s, k, m, P, extras, at, F, kit };
}
// tela com desenho próprio
function painel(R, M0, w, h, x, y, z, desenha, { ry = 0, px = 512, transp = false, rx = 0 } = {}) { const c = tela(px, Math.round(px * h / w), desenha), t = tex(c, { an: 4 }), q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: transp, toneMapped: false, side: transp ? THREE.DoubleSide : THREE.FrontSide, depthWrite: !transp })); q.applyMatrix4(M0.clone().multiply(mtx(x, y, z, ry, rx))); q.raycast = () => {}; R.extras.add(q); return { q, c, t }; }
const texto = (g, t, x, y, px, cor = '#fff', al = 'center', p = 800) => { g.font = `${p} ${px}px ${FONTE}`; g.fillStyle = cor; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(t, x, y); };
const piso = (R, mat, cor, orla = '#c9d0d9') => { R.m.add('branco', tampa(R.P, .19), orla); R.m.add(mat, tampa(folga(R.P, -.5), .21, 1), cor); };
const parapeito = (R, h = 1.15) => { R.m.add('vidroClaro', parede(R.P, .2, h, { suave: true })); R.m.add('metal', tubo([...R.P, R.P[0]].map(p => V3(p[0], h, p[1])), .06, 5, R.P.length), '#eef3f9'); };
function planta(K, x, z, e = 1) { K.ci(.32 * e, .24 * e, .55 * e, x, .28 * e, z, B, 'branco'); for (let i = 0; i < 9; i++) K.g(new THREE.SphereGeometry(.5 * e, 7, 5), i % 2 ? '#3f9d46' : '#5bbd55', 'folha', x + Math.cos(i * 2.4) * .28 * e, (.85 + i * .1) * e, z + Math.sin(i * 2.4) * .28 * e, i, .5, 0, [.28, 1, .5]); }
function cadeira(K, x, z, ry, cor = '#1b2233') { const c = Math.cos(ry), s = Math.sin(ry), q = (a, b) => [x + a * c + b * s, z - a * s + b * c]; K.ci(.05, .05, .4, x, .25, z, PRATA, 'metal', 8); K.ci(.32, .34, .05, x, .05, z, PRATA, 'metal', 10); K.cx(.62, .12, .6, x, .5, z, cor, 'tinta', ry); const [bx, bz] = q(0, -.3); K.cx(.6, .85, .12, bx, .98, bz, cor, 'tinta', ry, -.12); }
function sofa(K, x, z, w, ry, cor = AZUL) { const c = Math.cos(ry), s = Math.sin(ry), q = (a, b) => [x + a * c + b * s, z - a * s + b * c]; K.cx(w, .42, .95, x, .27, z, cor, 'tinta', ry); let [a, b] = q(0, -.42); K.cx(w, .55, .24, a, .72, b, cor, 'tinta', ry); for (const e of [-1, 1]) { [a, b] = q(e * (w / 2 - .1), 0); K.cx(.22, .7, .95, a, .42, b, cor, 'tinta', ry); } for (let i = 0; i < Math.round(w / 1); i++) { [a, b] = q(-w / 2 + .6 + i * ((w - 1.2) / Math.max(1, Math.round(w) - 1)), -.22); K.cx(.45, .4, .16, a, .72, b, i % 2 ? OURO : B, 'tinta', ry, -.25); } }

/* ---------- Central Jarvis: reator, anéis de luz, telas em arco ---------- */
function jarvis(R) {
  const { m, F, kit } = R, K = kit(F(.06, 0)); piso(R, 'metal', '#1a2338', '#0c1426');
  const ciano = '#4fe3ff';
  // círculos de luz no chão e raios
  for (const [r, w, c] of [[2.4, .1, ciano], [3.2, .05, '#2f8dff'], [5, .12, ciano], [7.2, .05, '#2f8dff'], [8.6, .1, ciano]]) K.g(new THREE.RingGeometry(r, r + w, 72).rotateX(-PI / 2), c, 'luzSala', 0, .035, 0);
  for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI; K.g(new THREE.PlaneGeometry(i % 3 ? .6 : 1.6, .05).rotateX(-PI / 2), i % 3 ? '#2f8dff' : ciano, 'luzSala', Math.cos(a) * 6, .035, Math.sin(a) * 6, -a); }
  // pedestal do reator
  K.ci(2.2, 2.6, .35, 0, .18, 0, '#27324e', 'metal', 48); K.ci(1.7, 2, .35, 0, .5, 0, VERM, 'metal', 48); K.ci(1.72, 1.72, .06, 0, .7, 0, OURO, 'metal', 48); K.ci(1.4, 1.4, .05, 0, .74, 0, '#d9fbff', 'luzSala', 40);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; K.cx(.5, .5, .34, Math.cos(a) * 2.15, .55, Math.sin(a) * 2.15, i % 2 ? OURO : '#c4ccd8', 'metal', -a); }
  // reator flutuante (gira)
  const nucleo = new THREE.Group(), M2 = new Molde(), anel = (r, t, c, k = 'luzSala') => M2.add(k, new THREE.TorusGeometry(r, t, 8, 64), c); anel(1.15, .09, '#e9fdff'); anel(1.6, .16, '#aeb9ca', 'metal'); anel(1.85, .04, ciano); M2.add('luzSala', new THREE.CircleGeometry(.62, 32), '#f2feff', mtx(0, 0, .02)); M2.add('luzSala', new THREE.CircleGeometry(.62, 32), '#f2feff', mtx(0, 0, -.02, PI)); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; M2.add('metal', caixa(.5, .26, .3), i % 2 ? OURO : '#dfe6ef', mtx(Math.cos(a) * 1.38, Math.sin(a) * 1.38, 0, 0, 0, a)); M2.add('luzSala', caixa(.42, .05, .08), ciano, mtx(Math.cos(a) * .88, Math.sin(a) * .88, 0, 0, 0, a)); } M2.fim(R.mats, nucleo, { sombra: false });
  const holo = new THREE.Group(), M3 = new Molde(); M3.add('holo', new THREE.CylinderGeometry(3, 1.5, 4.6, 48, 1, true), '#0b5f8f', mtx(0, 2.6, 0)); for (let i = 0; i < 5; i++) M3.add('holo', new THREE.RingGeometry(2.1 + i * .16, 2.16 + i * .16, 64, 1, i, 3 + i * .5), '#6fe9ff', mtx(0, 1.5 + i * .75, 0, 0, -PI / 2)); M3.add('holo', new THREE.IcosahedronGeometry(2.4, 1), '#0a3f66', mtx(0, 2.9, 0)); M3.fim(R.mats, holo, { sombra: false });
  const o = R.at(.06, 0); nucleo.position.set(o[0], 3.1, o[1]); holo.position.set(o[0], .2, o[1]); R.extras.add(nucleo, holo);
  // arco de telas no fundo
  const telas = []; for (let i = 0; i < 7; i++) { const a = PI + (i - 3) * .36, x = Math.cos(a) * 8.8, z = Math.sin(a) * 8.8; const p = painel(R, F(.06, 0), 2.9, 2, x, 2.6, z, (g, w, h) => hud(g, w, h, i), { ry: PI / 2 - a + PI }); telas.push(p); K.cx(3.05, 2.15, .08, x * 1.012, 2.6, z * 1.012, '#0a1122', 'metal', PI / 2 - a); K.cx(.12, 1.5, .12, x * 1.012, .8, z * 1.012, PRATA, 'metal', PI / 2 - a); K.cx(3.05, .05, .1, x, 1.47, z, i % 2 ? OURO : ciano, i % 2 ? 'metal' : 'luzSala', PI / 2 - a); }
  // bancadas curvas com hologramas
  for (const e of [-1, 1]) for (let i = 0; i < 3; i++) { const a = e * (.75 + i * .42), x = Math.cos(a) * 5.6, z = Math.sin(a) * 5.6; K.cx(1, .1, 2.1, x, .95, z, '#e9eef6', 'branco', -a); K.cx(.7, .85, .3, x, .45, z, '#28344f', 'metal', -a); K.cx(.06, .04, 2, x - Math.cos(a) * .5, .98, z - Math.sin(a) * .5, ciano, 'luzSala', -a); K.g(new THREE.PlaneGeometry(1.7, .95), '#2b9fd0', 'holo', x * 1.03, 1.65, z * 1.03, PI / 2 - a, -.15); cadeira(K, x * 1.2, z * 1.2, -PI / 2 - a, '#e9eef6'); }
  // colunas de servidores vermelho e dourado rumo à cauda
  for (let i = 0; i < 6; i++) for (const e of [-1, 1]) { const t = .3 + i * .085, w = R.s.g.larg(t) - 1.4, q = kit(F(t, e * w)); if (e * R.s.lado > 0 && Math.abs(t - R.s.porta) < .1) continue; q.cx(1.5, 2.6, .9, 0, 1.3, 0, i % 2 ? '#8f1420' : '#1a2338', 'metal'); q.cx(1.56, .08, .96, 0, 2.62, 0, OURO, 'metal'); for (let j = 0; j < 7; j++) q.cx(1.1, .05, .02, 0, .5 + j * .3, -e * .46, j % 3 ? ciano : '#ffd76a', 'luzSala'); }
  { const H = kit(F(.47, 0)); H.ci(1.7, 1.9, .9, 0, .45, 0, '#27324e', 'metal', 40); H.ci(1.75, 1.75, .06, 0, .92, 0, OURO, 'metal', 40); H.ci(1.55, 1.55, .04, 0, .95, 0, '#0d6f9e', 'luzSala', 40); H.g(new THREE.SphereGeometry(1.05, 20, 12), '#1b86b5', 'holo', 0, 2.3, 0); for (const a of [0, .6, 1.2]) H.g(new THREE.TorusGeometry(1.25, .02, 5, 48), a ? ciano : '#ffd76a', 'luzSala', 0, 2.3, 0, a, .9 + a); for (const e of [-1, 1]) H.cx(18, .03, .06, 2, .04, e * 2.3, '#2f8dff', 'luzSala'); }   // globo e trilhos de luz
  K.cx(9, .04, 1.4, 10.5, .03, 0, '#0f2f66', 'tinta'); for (const e of [-.75, .75]) K.cx(9, .05, .05, 10.5, .05, e, ciano, 'luzSala');
  parapeito(R); return { passo: T => { nucleo.rotation.y = T * .5; nucleo.position.y = 3.1 + Math.sin(T * 1.6) * .1; holo.rotation.y = -T * .25; } };
}
function hud(g, w, h, i) { const c = '#58e4ff'; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#04172e'); gr.addColorStop(1, '#0a2f57'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(88,228,255,.18)'; g.lineWidth = 1; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.strokeStyle = c; g.lineWidth = 4; g.strokeRect(8, 8, w - 16, h - 16);
  if (i === 3) { texto(g, 'J.A.R.V.I.S', w / 2, h * .4, 70, '#eafcff'); texto(g, 'CENTRAL DE IA · KRBC', w / 2, h * .62, 27, c); g.fillStyle = '#ffd76a'; g.fillRect(w * .3, h * .75, w * .4, 5); return; }
  if (i % 3 === 0) { for (let r = 40; r < 140; r += 24) { g.beginPath(); g.lineWidth = r % 48 ? 10 : 4; g.strokeStyle = r % 48 ? c : '#ffd76a'; g.arc(w * .35, h / 2, r, r * .1, r * .1 + 4.2); g.stroke(); } for (let j = 0; j < 7; j++) { g.fillStyle = c; g.globalAlpha = .4 + (j % 3) * .25; g.fillRect(w * .68, 60 + j * 34, 40 + (j * 53 % 90), 12); } g.globalAlpha = 1; }
  else if (i % 3 === 1) { g.beginPath(); g.moveTo(30, h * .7); for (let x = 30; x < w - 30; x += 8) g.lineTo(x, h * .55 - Math.sin(x * .02 + i) * 50 - Math.sin(x * .07) * 22); g.lineWidth = 5; g.stroke(); for (let j = 0; j < 11; j++) { g.fillStyle = j % 4 ? 'rgba(47,141,255,.8)' : '#ff5a4d'; const q = 24 + (j * 37 % 70); g.fillRect(40 + j * 40, h - 30 - q, 22, q); } }
  else { for (let j = 0; j < 26; j++) { const x = 50 + (j * 97 % (w - 100)), y = 50 + (j * 61 % (h - 100)), x2 = 50 + ((j + 3) * 97 % (w - 100)), y2 = 50 + ((j + 3) * 61 % (h - 100)); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); g.fillStyle = j % 5 ? c : '#ffd76a'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } } }

/* ---------- Sala do Kaio ---------- */
function kaio(R) {
  const { F, kit } = R, K = kit(F(.05, 0)); piso(R, 'tinta', '#a06b41'); for (let i = -6; i < 7; i++) { const q = kit(F(.4, i * .75)); q.cx(R.s.g.L * .7, .01, .02, 0, .02, 0, '#80532f'); }
  const MD = F(.09, 0).scale(new THREE.Vector3(1.3, 1.3, 1.3)), D = kit(MD);
  D.ci(4.4, 4.4, .03, 0, .03, 0, '#17408f', 'tinta', 48); D.ci(3.9, 3.9, .034, 0, .032, 0, '#1f5fd6', 'tinta', 48); D.g(new THREE.TorusGeometry(4.15, .05, 4, 60).rotateX(PI / 2), OURO, 'metal', 0, .05, 0);
  // mesa em curva, três telas, cadeira
  for (let i = -3; i <= 3; i++) { const a = PI + i * .26, x = 5.2 + Math.cos(a) * 4.4, z = Math.sin(a) * 4.4; D.cx(1.15, .1, 1.24, x, .98, z, '#5b3820', 'tinta', -a); D.cx(1.17, .03, 1.24, x, .91, z, OURO, 'metal', -a); if (Math.abs(i) !== 1) D.cx(.12, .9, 1, x + .1, .45, z, NAVY, 'metal', -a); }
  for (const [z, r] of [[-1.3, .4], [0, 0], [1.3, -.4]]) { const x = .85 + Math.abs(z) * .32; painel(R, MD, 1.25, .72, x - .04, 1.62, z, (g, w, h) => hud(g, w, h, z ? (z > 0 ? 1 : 2) : 4), { ry: -PI / 2 + r, px: 320 }); D.cx(1.32, .78, .05, x, 1.62, z, '#11182a', 'metal', PI / 2 + r); D.cx(.08, .3, .08, x + .03, 1.15, z, PRATA, 'metal'); }
  cadeira(D, -.9, 0, PI / 2, '#14161d'); D.cx(.3, .06, .2, .3, 1.06, 1.9, VERM); D.ci(.06, .05, .14, .25, 1.1, -1.7, B, 'branco', 12); for (const z of [-1, 1]) cadeira(D, 3.4, z, -PI / 2, AZUL);
  // parede do emblema, atrás da mesa
  const fx = -R.s.R + 1.2; K.cx(.3, 4, 7, fx, 2, 0, NAVY, 'branco'); for (let i = -3; i <= 3; i++) K.cx(.1, 4, .06, fx + .17, 2, i, OURO, 'metal'); const p = new THREE.Mesh(new THREE.CircleGeometry(1.35, 48), new THREE.MeshBasicMaterial({ map: R.emblema, transparent: true, toneMapped: false })); p.applyMatrix4(F(.05, 0).clone().multiply(mtx(fx + .26, 2.4, 0, PI / 2))); p.raycast = () => {}; R.extras.add(p); K.ci(1.5, 1.5, .08, fx + .2, 2.4, 0, PRATA, 'metal', 48, 0, PI / 2);
  for (const z of [-3, 3]) { planta(K, fx + 1, z * 1.12, 1.5); } for (const e of [-1, 1]) for (let j = 0; j < 3; j++) { K.cx(.5, .06, 1.6, fx + .4, 1 + j * .8, e * 2.55, MAD); for (let i = 0; i < 6; i++) K.cx(.3, .34 + (i * 7 % 3) * .06, .13, fx + .4, 1.22 + j * .8, e * 2.55 - .6 + i * .2, [AZUL, VERM, OURO, '#e8ecf2', '#2f7d4c', NAVY][(i + j) % 6]); }
  // estar: sofá, mesa, TV, e vitrine de troféus
  const S = kit(F(.54, 0), 1.25); S.cx(5.4, .03, 4.6, 0, .03, 0, '#e8ecf3'); sofa(S, 0, -2, 3.6, 0); sofa(S, -2.4, .3, 2, PI / 2, '#e9edf4'); S.ci(.95, .95, .07, .2, .5, .3, '#eaf3fb', 'metal', 32); S.ci(.12, .4, .46, .2, .24, .3, OURO, 'metal'); S.g(new THREE.IcosahedronGeometry(.18, 1), '#3f9d46', 'folha', .2, .7, .3); planta(S, 3, -2, 1.3);
  const Z = kit(F(.8, 0)); Z.cx(.4, 1, 2.2, 0, .5, 0, '#f0f3f7', 'branco'); painel(R, F(.8, 0), 2.6, 1.5, -.3, 2, 0, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#0c2a66'); gr.addColorStop(1, '#2f7bff'); g.fillStyle = gr; g.fillRect(0, 0, w, h); texto(g, 'KRBC', w / 2, h * .42, 130); texto(g, '2027', w / 2, h * .76, 54, '#ffd76a'); }, { ry: -PI / 2 }); Z.cx(.08, 1.62, 2.72, -.22, 2, 0, '#10141d', 'metal');
  parapeito(R); return {};
}

/* ---------- Sala de Metas 2027 ---------- */
function metas(R) {
  const { F, kit } = R, K = kit(F(.04, 0)); piso(R, 'tinta', '#e9edf3'); K.ci(5.2, 5.2, .02, 0, .02, 0, AZUL, 'tinta', 56); K.ci(5, 5, .024, 0, .022, 0, '#f4f7fb', 'tinta', 56); for (const [r, c] of [[3.4, VERM], [2.5, '#f4f7fb'], [1.6, VERM]]) K.ci(r, r, .03 + (3.5 - r) * .004, 0, .022, 0, c, 'tinta', 48);
  // mesa de decisão
  const Mz = kit(F(.04, 0), 1.35);
  Mz.ci(1.5, 1.5, .1, 0, .98, 0, '#f7f9fb', 'branco', 40); Mz.ci(1.52, 1.52, .03, 0, .92, 0, OURO, 'metal', 40); Mz.ci(.2, .7, .9, 0, .45, 0, PRATA, 'metal'); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI; cadeira(Mz, Math.cos(a) * 2.2, Math.sin(a) * 2.2, -PI / 2 - a, i % 2 ? AZUL : '#e9edf4'); }
  // colunas de progresso: uma por meta, com o nome e a data. Recebe os dados reais da aba de metas.
  const grupo = new THREE.Group(); R.extras.add(grupo); const quadro = painel(R, F(.04, 0), 7, 3.1, -R.s.R + 1.25, 2.3, 0, () => {}, { ry: PI / 2, px: 1024 }); K.cx(.12, 3.3, 7.2, -R.s.R + 1.12, 2.3, 0, NAVY, 'metal'); K.cx(.14, .08, 7.2, -R.s.R + 1.2, .68, 0, OURO, 'metal');
  const atualiza = lista => {
    while (grupo.children.length) { const c = grupo.children.pop(); c.traverse?.(q => { q.geometry?.dispose(); q.material?.map?.dispose(); if (q.material?.map) q.material.dispose(); }); }
    const L = (lista || []).slice(0, 8), M2 = new Molde(), hoje = new Date();
    L.forEach((q, i) => { const t = .34 + Math.floor(i / 2) * .15, e = i % 2 ? 1 : -1, w = Math.max(1, R.s.g.larg(t) - 1.7), M0 = F(t, e * w).scale(new THREE.Vector3(1.35, 1.35, 1.35)), pr = Math.max(0, Math.min(1, +q.progresso || 0)), cor = pr >= .99 ? '#2fbf71' : [AZUL, VERM, OURO, '#8fa3c4'][i % 4]; const A = (g, c, k, y) => M2.add(k, g, c, M0.clone().multiply(mtx(0, y, 0))); A(cil(.62, .7, .3, 24), PRATA, 'metal', .15); A(cil(.45, .45, 2.4, 24), B, 'vidroClaro', 1.5); if (pr > .01) A(cil(.4, .4, 2.36 * pr, 24), cor, 'luzSala', .32 + 1.18 * pr); A(cil(.5, .5, .08, 24), OURO, 'metal', 2.74);
      const c = tela(384, 160, (g, W, H) => { g.fillStyle = 'rgba(12,22,48,.92)'; g.beginPath(); g.roundRect(0, 0, W, H, 26); g.fill(); texto(g, String(q.nome || '').slice(0, 20), W / 2, 46, 34); texto(g, `${Math.round(pr * 100)}%`, 90, 112, 52, '#7fd0ff'); texto(g, q.prazo ? new Date(q.prazo + (String(q.prazo).length === 10 ? 'T12:00' : '')).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' }) : 'sem data', 262, 114, 34, '#ffd76a'); }), sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(c, { an: 1 }), toneMapped: false })); sp.scale.set(2.7, 1.13, 1); const o = R.at(t, e * w); sp.position.set(o[0], 4.75, o[1]); sp.raycast = () => {}; grupo.add(sp); });
    M2.fim(R.mats, grupo, { sombra: false });
    const g = quadro.c.getContext('2d'), W = quadro.c.width, H = quadro.c.height; g.fillStyle = '#0d1a3a'; g.fillRect(0, 0, W, H); texto(g, 'METAS 2027', 40, 62, 62, '#fff', 'left'); texto(g, L.length ? `${L.length} em andamento` : 'Crie a primeira meta na aba', W - 40, 62, 30, '#8fb8ff', 'right'); const ms = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'], cw = (W - 80) / 12; ms.forEach((n, i) => { g.fillStyle = i % 2 ? '#14264f' : '#182d5c'; g.fillRect(40 + i * cw, 118, cw, H - 150); texto(g, n, 40 + cw * (i + .5), 142, 24, hoje.getFullYear() === 2027 && hoje.getMonth() === i ? '#ffd76a' : '#a9c3f5'); });
    (lista || []).slice(0, 8).forEach((q, i) => { const d = q.prazo ? new Date(q.prazo) : null, y = 178 + i * 30, f = d && d.getFullYear() === 2027 ? 40 + cw * (d.getMonth() + d.getDate() / 31) : W - 40, pr = Math.max(0, Math.min(1, +q.progresso || 0)); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(40, y, f - 40, 20); g.fillStyle = [AZUL, VERM, OURO, '#8fa3c4'][i % 4]; g.fillRect(40, y, (f - 40) * pr, 20); texto(g, String(q.nome || '').slice(0, 34), 50, y + 11, 18, '#fff', 'left', 700); }); quadro.t.needsUpdate = true;
  };
  atualiza(window.KRBC_METAS); parapeito(R); return { atualiza };
}

/* ---------- Sala dos Relógios ---------- */
function relogio(K, x, y, z, cx, aro, e = 1) { K.ci(.13 * e, .13 * e, .05 * e, x, y + .03 * e, z, aro, 'metal', 20); K.ci(.105 * e, .105 * e, .052 * e, x, y + .032 * e, z, cx, 'tinta', 20); K.cx(.012 * e, .008, .08 * e, x, y + .062 * e, z - .03 * e, B, 'branco'); K.cx(.06 * e, .008, .012 * e, x + .025 * e, y + .062 * e, z, B, 'branco'); for (const s of [-1, 1]) K.cx(.13 * e, .03 * e, .2 * e, x, y + .02 * e, z + s * .21 * e, aro, 'metal'); }
function relogios(R) {
  const { F, kit, s } = R, K = kit(F(.04, 0)); piso(R, 'tinta', '#1b2942', '#d9dfe8'); K.ci(4.8, 4.8, .02, 0, .02, 0, '#24407a', 'tinta', 48); K.g(new THREE.TorusGeometry(4.8, .05, 4, 60).rotateX(PI / 2), OURO, 'metal', 0, .04, 0);
  const cores = ['#0f3fa8', '#0b0f18', '#f2f4f7', '#1f7a4c', '#8f1420', '#5a6a86'], aros = [PRATA, OURO, '#e8edf4', '#caa08a'];
  // gaveteiros em arco, gavetas abertas com almofada azul
  const N = 11; for (let i = 0; i < N; i++) { const a = PI + (i - (N - 1) / 2) * .3, r = s.R - 1.35, x = Math.cos(a) * r, z = Math.sin(a) * r, q = kit(F(.04, 0).clone().multiply(mtx(x, 0, z, PI / 2 - a + PI))); q.cx(1.62, 1.9, .8, 0, .95, 0, '#f3f5f8', 'branco'); q.cx(1.66, .06, .86, 0, 1.92, 0, OURO, 'metal'); for (let j = 0; j < 5; j++) { const ab = j === (i * 2) % 3 + 2 ? .52 : j === 1 && i % 2 ? .3 : 0, y = .25 + j * .35; q.cx(1.5, .3, .05, 0, y, .42 + ab, '#17305f', 'metal'); q.cx(.5, .03, .05, 0, y + .04, .47 + ab, OURO, 'metal'); if (ab) { q.cx(1.44, .06, ab, 0, y - .06, .42 + ab / 2, '#2456b8'); for (let w = 0; w < 4; w++) relogio(q, -.52 + w * .35, y - .03, .42 + ab * .55, cores[(w + i) % 6], aros[(w + i) % 4], ab > .4 ? 1 : .7); } }
    q.cx(1.5, .04, .06, 0, 2.9, -.3, '#ffe9b8', 'luzSala'); q.cx(1.62, 1.1, .06, 0, 2.5, -.38, '#22407f', 'branco'); for (let w = 0; w < 3; w++) { q.ci(.2, .2, .06, -.5 + w * .5, 2.45, -.32, aros[(w + i) % 4], 'metal', 20, PI / 2); q.ci(.165, .165, .07, -.5 + w * .5, 2.45, -.315, cores[(i + w * 2) % 6], 'tinta', 20, PI / 2); q.cx(.14, .22, .04, -.5 + w * .5, 2.72, -.33, aros[(w + i) % 4], 'metal'); q.cx(.14, .22, .04, -.5 + w * .5, 2.18, -.33, aros[(w + i) % 4], 'metal'); } }
  // ilha de vidro com o relógio em destaque
  const I = kit(F(.04, 0), 1.45);
  I.ci(1.5, 1.6, .85, 0, .43, 0, '#f3f5f8', 'branco', 36); I.ci(1.55, 1.55, .05, 0, .88, 0, OURO, 'metal', 36); I.ci(1.42, 1.42, .04, 0, .92, 0, '#2456b8', 'tinta', 36); I.ci(1.5, 1.5, .55, 0, 1.2, 0, B, 'vidroClaro', 36); for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI; relogio(I, Math.cos(a) * 1, .94, Math.sin(a) * 1, cores[i % 6], aros[i % 4], 1.25); }
  const giro = new THREE.Group(), M2 = new Molde(); M2.add('metal', cil(.62, .62, .2, 40).rotateX(PI / 2), OURO); M2.add('tinta', cil(.52, .52, .22, 40).rotateX(PI / 2), '#0f3fa8'); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; for (const f of [1, -1]) M2.add('luzSala', caixa(.04, i % 3 ? .08 : .14, .02), B, mtx(Math.cos(a) * .43, Math.sin(a) * .43, .115 * f, 0, 0, a + PI / 2)); } for (const f of [1, -1]) { M2.add('luzSala', caixa(.045, .3, .02), B, mtx(.09, .1, .12 * f, 0, 0, -.8)); M2.add('luzSala', caixa(.03, .4, .02), '#ffd76a', mtx(-.12, .12, .125 * f, 0, 0, .8)); } for (const e of [-1, 1]) M2.add('metal', caixa(.5, .5, .1), PRATA, mtx(0, e * .82, 0, 0, e * -.25)); M2.fim(R.mats, giro, { sombra: false }); const o = R.at(.04, 0); giro.position.set(o[0], 3.5, o[1]); giro.scale.setScalar(1.5); R.extras.add(giro);
  // bancada do relojoeiro e poltronas
  const Q = kit(F(.66, 0), 1.25); Q.cx(2.6, .1, 1.1, 0, .95, 0, MAD); Q.cx(2.4, .85, .1, 0, .45, 0, '#24324f'); Q.cx(.8, .02, .5, -.4, 1.01, .1, '#2f7d4c'); relogio(Q, -.4, 1.02, .1, '#f2f4f7', PRATA, 1.3); Q.ci(.03, .03, .8, .9, 1.4, 0, PRATA, 'metal', 6); Q.g(new THREE.ConeGeometry(.2, .25, 16, 1, true), OURO, 'metal', .75, 1.85, 0); Q.ci(.1, .1, .02, .75, 1.76, 0, '#fff0c9', 'luzSala', 12); cadeira(Q, 0, -1, 0); const Y = kit(F(.4, 0), 1.25); Y.cx(3, .03, 4.4, .3, .03, 0, '#e8ecf3'); sofa(Y, 0, 1.3, 1.7, PI / 2, '#8f1420'); sofa(Y, 0, -1.3, 1.7, PI / 2, '#8f1420'); Y.ci(.5, .5, .06, 1.2, .5, 0, '#eaf3fb', 'metal', 24); Y.ci(.06, .25, .46, 1.2, .24, 0, OURO, 'metal'); planta(kit(F(.85, 0)), 0, 0, 1.2);
  parapeito(R); return { passo: T => { giro.rotation.y = T * .7; } };
}

/* ---------- Sala de Estoque ---------- */
function estoque(R) {
  const { F, kit, s } = R, K = kit(F(.04, 0)); piso(R, 'tinta', '#dfe4ea'); const roupa = ['#1f5fd6', '#f4f6f9', '#d5202b', '#141a26', '#e3b341', '#2f8f45', '#8fa3c4', '#5b3820'];
  // prateleiras com caixas em arco
  for (let i = 0; i < 9; i++) { const a = PI + (i - 4) * .36, r = s.R - 1.3, q = kit(F(.04, 0).clone().multiply(mtx(Math.cos(a) * r, 0, Math.sin(a) * r, PI / 2 - a + PI))); for (const x of [-1, 1]) for (const z of [-.35, .35]) q.cx(.07, 3, .07, x, 1.5, z, PRATA, 'metal'); for (let j = 0; j < 4; j++) { q.cx(2.1, .06, .8, 0, .3 + j * .82, 0, '#f3f5f8', 'branco'); let x = -.9; while (x < .7) { const w = .34 + rnd() * .3, h = .3 + rnd() * .3, t = rnd(); q.cx(w, h, .55, x + w / 2, .33 + j * .82 + h / 2, 0, t < .55 ? '#c69a63' : t < .8 ? '#2f6fe4' : '#eef1f5'); if (t < .55) q.cx(w * .25, h + .005, .56, x + w / 2, .33 + j * .82 + h / 2, 0, '#e8cfa5'); else q.cx(w * .6, .1, .565, x + w / 2, .33 + j * .82 + h / 2, 0, B); x += w + .06; } } }
  // araras de roupa
  for (const [t, l] of [[.0, -2.6], [.0, 2.6], [.24, -3.1], [.24, 1.6]]) { const q = kit(F(t, l), 1.35); for (const x of [-1.5, 1.5]) { q.cx(.05, 1.75, .05, x, .9, 0, PRATA, 'metal'); q.cx(.05, .05, .7, x, .05, 0, PRATA, 'metal'); } q.ci(.03, .03, 3, 0, 1.75, 0, OURO, 'metal', 8, 0, PI / 2); for (let i = 0; i < 13; i++) { const x = -1.35 + i * .225, c = roupa[(i * 3 + Math.round(l) + 11) % 8]; q.cx(.07, .72, .46, x, 1.3, 0, c); q.cx(.075, .2, .72, x, 1.54, 0, c); q.cx(.015, .1, .02, x, 1.7, 0, PRATA, 'metal'); } }
  // estúdio de foto para os anúncios
  const S = kit(F(.55, 0), 1.2); S.cx(.1, 3, 3, 2.6, 1.5, 0, '#ffffff', 'branco'); S.cx(2.4, .03, 3, 1.4, .03, 0, '#ffffff', 'branco'); S.cx(.7, .8, .7, 1.6, .4, 0, '#e8edf4', 'branco'); S.cx(.5, .18, .3, 1.6, .9, 0, VERM); for (const z of [-1.6, 1.6]) { S.ci(.025, .03, 2.1, .4, 1.05, z, '#1b2233', 'metal', 6); S.cx(.08, .9, .9, .45, 2.1, z * .97, '#fff7e2', 'luzSala', z > 0 ? .5 : -.5); S.cx(.1, .98, .98, .36, 2.1, z * 1.0, '#141a26', 'tinta', z > 0 ? .5 : -.5); } for (const a of [0, 2.1, 4.2]) S.g(cil(.02, .02, 1.4, 6), '#1b2233', 'metal', -1 + Math.cos(a) * .22, .68, Math.sin(a) * .22, 0, Math.sin(a) * .3, -Math.cos(a) * .3); S.cx(.4, .28, .34, -1, 1.5, 0, '#141a26'); S.ci(.12, .12, .24, -.72, 1.5, 0, '#2a3347', 'metal', 14, 0, PI / 2);
  // mesa de embalagem
  const E = kit(F(.86, 0), 1.1); E.cx(1.5, .1, 2, 0, .95, 0, '#f3f5f8', 'branco'); E.cx(1.3, .85, .1, 0, .45, 0, '#2456b8'); E.cx(.55, .4, .45, 0, 1.2, .4, '#c69a63'); E.cx(.4, .26, .5, 0, 1.13, -.4, '#c69a63');
  parapeito(R); return {};
}

/* ---------- Garagem ---------- */
function garagem(R) {
  const { m, F, kit } = R; piso(R, 'tinta', '#4a5568', '#e4e8ee'); [[.0, '#d5202b', 0], [.2, '#1f5fd6', 0], [.4, '#f0f3f7', 1], [.6, '#e3b341', 0], [.8, '#11151e', 1]].forEach(([t, c, tp], i) => { const w = R.s.g.larg(t) * .1, q = kit(F(t, 0)); carro(m, F(t, w, PI / 2 + .12), c, tp); for (const x of [-2.4, 2.4]) q.cx(.1, .02, 6.6 - i * .4, x, .03, 0, B, 'branco'); });
  const K = kit(F(-.02, 0)); K.ci(3.4, 3.4, .1, 0, .05, 0, '#e9edf3', 'branco', 40); K.g(new THREE.TorusGeometry(3.4, .05, 4, 48).rotateX(PI / 2), '#4fb8ff', 'luzSala', 0, .1, 0);
  for (let i = 0; i < 6; i++) { const q = kit(F(.1 + i * .13, -R.s.lado * (R.s.g.larg(.1 + i * .13) - .7))); q.cx(1.8, 1, .5, 0, .5, 0, i % 2 ? '#d5202b' : '#1b2942', 'metal'); q.cx(1.85, .06, .55, 0, 1.03, 0, PRATA, 'metal'); for (let j = 0; j < 3; j++) q.cx(1.5, .03, .02, 0, .3 + j * .25, .26, OURO, 'metal'); }
  parapeito(R); return {};
}

const MONTA = { jarvis, kaio, metas, relogios, estoque, garagem };
export function montarSala(k, { mats, emblema }) {
  const R = base(k); R.mats = mats; R.emblema = emblema; const r = MONTA[k](R) || {}, g = new THREE.Group(); R.m.fim(mats, g); g.add(R.extras);
  const luz = new THREE.PointLight(k === 'jarvis' ? '#7fd8ff' : '#fff1d6', k === 'jarvis' ? 60 : 45, 30, 1.6), p = R.at(.12, 0); luz.position.set(p[0], 6, p[1]); g.add(luz);
  return { g, ...r };
}
// lugares dos agentes dentro da sala
export function postosDe(k) { const R = base(k); return ({ jarvis: [[.33, 0], [.3, 3.4], [.3, -3.4]], kaio: [[.36, 2.6], [.36, -2.6]], metas: [[.24, 1.2], [.24, -1.2], [.36, 0]], relogios: [[.3, 2.2], [.3, -2.2]], estoque: [[.33, 1.6], [.33, -1.6]], garagem: [[.5, 3.2]] })[k].map(([t, l]) => { const p = R.at(t, l); return { x: p[0], z: p[1] }; }); }
