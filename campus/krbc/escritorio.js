// KRBC · escritório do Kaio: mármore preto, mesa em arco sobre um palco de luz, parede de telas com o dia de verdade,
// vitrine de relógios, canto do tênis, estar com a maquete em holograma e um carro na plataforma giratória.
import * as THREE from 'three';
import { Molde, mtx, tampa, folga, tubo, caixa, cil } from './kit.js';
import { tela, tex } from './materiais.js';
import { placa } from './marca.js';
import { texto, parapeito, relogio, painel } from './salas.js';

const PI = Math.PI, B = '#ffffff', OURO = '#e3b341', AZUL = '#1f5fd6', NEON = '#3d9bff', GELO = '#bfe4ff', PRATA = '#d5dce6', VERM = '#d5202b', NAVY = '#12275a', PRETO = '#14161c';
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// anel ou arco com espessura, deitado no chão, de a0 a a1 (0 aponta para a cauda da sala)
function arco(r0, r1, h, a0, a1, n = 40) { const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); return new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: n }).rotateX(-PI / 2); }
// pedaço de parede cilíndrica vista por dentro; d0 e d1 são ângulos a partir do fundo da sala
function curvo(r, h, d0, d1, n = 24) { const g = new THREE.CylinderGeometry(r, r, h, n, 1, true, 1.5 * PI + d0, d1 - d0), u = g.attributes.uv, N = g.attributes.normal, I = g.index; for (let i = 0; i < u.count; i++) { u.setX(i, 1 - u.getX(i)); N.setXYZ(i, -N.getX(i), 0, -N.getZ(i)); } for (let i = 0; i < I.count; i += 3) { const a = I.getX(i); I.setX(i, I.getX(i + 1)); I.setX(i + 1, a); } return g; }

// mármore preto com veios dourados e brancos
function marmore() {
  let s = 77; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return tex(tela(1024, 1024, (g, W) => { g.fillStyle = '#11131a'; g.fillRect(0, 0, W, W); for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * W, q = 80 + r() * 200, k = g.createRadialGradient(x, y, 0, x, y, q); k.addColorStop(0, `rgba(${r() < .5 ? '52,62,92' : '4,5,9'},.32)`); k.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = k; g.fillRect(0, 0, W, W); }
    const veio = (cor, esp, n) => { for (let i = 0; i < n; i++) { let x = r() * W, y = r() * W, a = .5 + r() * .7; g.strokeStyle = cor; for (let j = 0; j < 46; j++) { g.lineWidth = esp * (.4 + r()); g.beginPath(); g.moveTo(x, y); a += (r() - .5) * .75; x += Math.cos(a) * 20; y += Math.sin(a) * 20; g.lineTo(x, y); g.stroke(); } } };
    veio('rgba(214,224,245,.26)', 1.6, 16); veio('rgba(236,184,72,.62)', 2.6, 8); veio('rgba(255,221,150,.5)', 1.1, 12);
    g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 256, 0); g.lineTo(i * 256, W); g.moveTo(0, i * 256); g.lineTo(W, i * 256); g.stroke(); } }), { rep: 1 / 9 });
}
// clarão azul no chão, no lugar de mais lâmpadas (cada lâmpada a mais pesa em todos os materiais)
function clarao(R, M0, r, cor, x, z, op = .55) { const t = tex(tela(128, 128, g => { const k = g.createRadialGradient(64, 64, 8, 64, 64, 64); k.addColorStop(0, cor); k.addColorStop(.55, cor.replace(/,[\d.]+\)$/, ',.28)')); k.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = k; g.fillRect(0, 0, 128, 128); }), { an: 1 }), m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); m.applyMatrix4(M0.clone().multiply(mtx(x, .03, z))); m.raycast = () => {}; R.extras.add(m); }

/* ---- o que aparece nas telas ---- */
function fundo(g, W, H) { const k = g.createLinearGradient(0, 0, W, H); k.addColorStop(0, '#071330'); k.addColorStop(1, '#0b2a66'); g.fillStyle = k; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(110,180,255,.09)'; g.lineWidth = 2; for (let x = 0; x < W; x += 56) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 56) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } }
const corta = (g, t, w) => { t = String(t || ''); if (g.measureText(t).width <= w) return t; while (t.length > 1 && g.measureText(t + '…').width > w) t = t.slice(0, -1); return t.trimEnd() + '…'; };
function linha(g, t, x, y, px, cor, w, p = 700) { texto(g, '', 0, 0, px, cor, 'left', p); texto(g, corta(g, t, w), x, y, px, cor, 'left', p); }
function telaDia(g, W, H, D) {
  fundo(g, W, H); const ag = new Date(), ev = D?.eventos; texto(g, 'MEU DIA', 56, 74, 66, B, 'left'); const dt = ag.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' }); texto(g, dt, W - 56, 76, 42, '#8fc4ff', 'right', 700); g.fillStyle = OURO; g.fillRect(56, 122, 170, 7);
  if (!ev || !ev.length) { texto(g, ev ? 'Agenda livre hoje' : 'Conectando à sua agenda', W / 2, H * .58, 64, '#dcecff'); if (ev) texto(g, 'Bom dia para um tênis', W / 2, H * .75, 42, '#ffd76a', 'center', 700); return; }
  const prox = ev.findIndex(e => !e.feito && !e.dia && new Date(e.fim || e.inicio) >= ag), ini = Math.max(0, Math.min(prox < 0 ? ev.length : prox, ev.length - 4)), L = ev.slice(ini, ini + 4), a = (H - 165) / 4;
  L.forEach((e, i) => { const y = 148 + i * a, on = ini + i === prox; g.fillStyle = on ? 'rgba(61,155,255,.42)' : 'rgba(255,255,255,.06)'; g.beginPath(); g.roundRect(48, y, W - 96, a - 14, 18); g.fill(); g.fillStyle = e.feito ? '#37d07f' : on ? OURO : NEON; g.fillRect(48, y + 12, 9, a - 38); const h = e.dia ? 'dia' : new Date(e.inicio).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); texto(g, h, 84, y + a / 2 - 6, 50, on ? '#ffe39a' : '#a8d4ff', 'left'); linha(g, e.titulo, 262, y + a / 2 - 6, 48, e.feito ? '#8fb3da' : B, W - 400); if (e.feito) texto(g, '✓', W - 88, y + a / 2 - 6, 50, '#37d07f', 'center'); });
}
function telaMetas(g, W, H, D) {
  fundo(g, W, H); const M = (D?.metas || []).slice(0, 3), Q = (D?.tarefas || []).slice(0, 3); texto(g, new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), 56, 118, 150, B, 'left');
  if (D?.nivel) { texto(g, `NÍVEL ${D.nivel}`, W - 56, 72, 52, '#ffd76a', 'right'); texto(g, `${D.xp} XP`, W - 56, 128, 40, '#a8d4ff', 'right', 700); const w = 330; g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(W - 56 - w, 160, w, 14); g.fillStyle = OURO; g.fillRect(W - 56 - w, 160, w * (D.xp % 100) / 100, 14); }
  g.fillStyle = 'rgba(140,190,255,.35)'; g.fillRect(56, 204, W - 112, 3); const tit = M.length ? 'METAS 2027' : 'TAREFAS ABERTAS'; texto(g, tit, 56, 250, 42, '#8fc4ff', 'left'); if (!M.length && D?.tarefas) texto(g, String(D.tarefas.length), W - 56, 250, 50, '#ffd76a', 'right');
  if (M.length) M.forEach((m, i) => { const y = 312 + i * 88, p = Math.max(0, Math.min(1, +m.progresso || 0)); linha(g, m.nome, 56, y, 42, B, W - 260); texto(g, `${Math.round(p * 100)}%`, W - 56, y, 44, '#ffd76a', 'right'); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(56, y + 30, W - 112, 14); g.fillStyle = [NEON, VERM, OURO][i]; g.fillRect(56, y + 30, (W - 112) * p, 14); });
  else if (Q.length) Q.forEach((t, i) => { const y = 326 + i * 82; g.strokeStyle = NEON; g.lineWidth = 6; g.strokeRect(58, y - 20, 38, 38); linha(g, t, 124, y, 46, B, W - 190); });
  else texto(g, D?.tarefas ? 'Tudo em dia' : 'Conectando', W / 2, H * .72, 60, '#dcecff');
}

export function kaio(R) {
  const { m, F, kit, s } = R, H = F(0, 0), W = kit(H), mat = new THREE.MeshStandardMaterial({ map: marmore(), envMap: R.env, roughness: .4, metalness: .35, envMapIntensity: .75 }), chao = new THREE.Mesh(tampa(folga(R.P, -.5), .215, 1), mat); chao.receiveShadow = true; chao.raycast = () => {}; R.extras.add(chao);
  m.add('branco', tampa(R.P, .19), '#e8ecf2'); const orla = (d, y, r, c, k) => { const q = folga(R.P, d); m.add(k, tubo([...q, q[0]].map(p => V3(p[0], y, p[1])), r, 4, q.length), c); }; orla(-.55, .25, .055, NEON, 'luzSala'); orla(-.8, .225, .03, OURO, 'metal');

  /* fundo: parede em arco com duas telas grandes e a logo no meio */
  const rp = s.R - 1.05; W.g(curvo(rp + .12, 4.1, -1.27, 1.27, 40), '#0c0f18', 'metal', 0, 2.05, 0); W.g(arco(rp - .35, rp + .2, .5, PI - 1.27, PI + 1.27), PRETO, 'metal', 0, 0, 0); W.g(arco(rp - .38, rp - .33, .06, PI - 1.27, PI + 1.27), NEON, 'luzSala', 0, .46, 0);
  W.g(arco(rp - .06, rp + .2, .1, PI - 1.27, PI + 1.27), OURO, 'metal', 0, 4.08, 0); W.g(arco(rp - .1, rp - .05, .05, PI - 1.27, PI + 1.27), GELO, 'luzSala', 0, 4.02, 0);
  const telas = [[.37, 1.21, telaDia], [-1.21, -.37, telaMetas]].map(([a, b, f]) => { const c = tela(1400, 590, (g, w, h) => f(g, w, h, null)), t = tex(c, { an: 8 }), q = new THREE.Mesh(curvo(rp, 2.9, a, b), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); q.applyMatrix4(H.clone().multiply(mtx(0, 2.3, 0))); q.raycast = () => {}; R.extras.add(q); for (const y of [.8, 3.79]) W.g(curvo(rp - .02, .05, a, b), OURO, 'metal', 0, y, 0); return { c, t, f }; });
  for (let i = -3; i <= 3; i++) if (i) { const a = PI + i * .1; W.cx(.09, 3.5, .05, Math.cos(a) * (rp - .05), 2.25, Math.sin(a) * (rp - .05), OURO, 'metal', -a); }
  const lg = placa(3, { env: R.env, prof: .14 }); lg.applyMatrix4(H.clone().multiply(mtx(-rp + .12, 2.62, 0, PI / 2))); R.extras.add(lg);
  for (const [q, e, c, k] of [[2.4, .09, OURO, 'metal'], [2.27, .05, GELO, 'luzSala'], [2.56, .03, NEON, 'luzSala']]) W.g(new THREE.TorusGeometry(q, e, 8, 72), c, k, -rp + .3, 2.62, 0, PI / 2);   // anel de luz em volta da logo

  /* palco redondo com degraus de luz */
  const P0 = H.clone().multiply(mtx(-1.6, 0, 0)), P = kit(P0); clarao(R, P0, 7.4, 'rgba(40,120,255,.9)', 0, 0, .75);
  P.ci(4.75, 4.75, .14, 0, .08, 0, PRETO, 'metal', 64); P.g(new THREE.TorusGeometry(4.77, .035, 4, 72).rotateX(PI / 2), NEON, 'luzSala', 0, .05, 0); P.ci(4.3, 4.3, .16, 0, .22, 0, '#1b1f2a', 'metal', 64); P.g(new THREE.TorusGeometry(4.32, .035, 4, 72).rotateX(PI / 2), GELO, 'luzSala', 0, .18, 0);
  P.ci(4.1, 4.1, .02, 0, .3, 0, '#0f2350', 'tinta', 64); for (const [a, b, c] of [[3.7, 3.78, OURO], [2.05, 2.1, OURO], [3.5, 3.53, PRATA]]) P.g(arco(a, b, .012, 0, 2 * PI, 48), c, 'metal', 0, .31, 0); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; P.cx(i % 3 ? .5 : 1.2, .012, .05, Math.cos(a) * (i % 3 ? 3.3 : 2.95), .315, Math.sin(a) * (i % 3 ? 3.3 : 2.95), OURO, 'metal', -a); }

  /* mesa em arco: laca preta, fio de ouro, luz por baixo */
  const Z = -.7, y0 = .31, am = 1.28; const me = (r0, r1, h, a, c, k, y) => P.g(arco(r0, r1, h, -a, a, 36), c, k, Z, y0 + y, 0);
  me(1.95, 3.2, .1, am, '#0d0f15', 'metal', .94); me(1.93, 3.23, .035, am + .008, OURO, 'metal', .9); me(2.75, 2.95, .84, am - .06, '#f2f5f9', 'branco', .06); me(2.94, 2.97, .05, am - .06, NEON, 'luzSala', .82); me(2.94, 2.98, .05, am - .06, NEON, 'luzSala', .05);
  for (let i = -11; i <= 11; i++) { const a = i * .105; P.cx(.05, .68, .05, Z + Math.cos(a) * 2.98, y0 + .46, Math.sin(a) * 2.98, OURO, 'metal', -a); } for (const e of [-1, 1]) { const a = e * (am - .14); P.cx(1.05, .88, .3, Z + Math.cos(a) * 2.55, y0 + .46, Math.sin(a) * 2.55, PRETO, 'metal', -a); }
  // em cima da mesa: três telas finas, teclado, reator, relógio e luminária
  for (const [a, w, i] of [[-.5, 1.25, 0], [0, 1.5, 1], [.5, 1.25, 2]]) { const x = Z + Math.cos(a) * 2.8, z = Math.sin(a) * 2.8; P.cx(.05, .8, w, x, y0 + 1.6, z, '#0b0e16', 'metal', -a); P.cx(.055, .03, w, x, y0 + 1.19, z, OURO, 'metal', -a); P.cx(.1, .22, .1, x, y0 + 1.1, z, PRATA, 'metal', -a); P.cx(.36, .03, .4, x, y0 + 1.05, z, PRATA, 'metal', -a); const c = Math.cos(a), n = Math.sin(a); painel(R, P0, w - .06, .74, x - c * .032, y0 + 1.61, z - n * .032, (g, q, h) => telinha(g, q, h, i), { ry: -PI / 2 - a, px: 384 }); P.cx(.012, .42, .42, x + c * .03, y0 + 1.62, z + n * .03, OURO, 'metal', -a); P.cx(.014, .34, .34, x + c * .032, y0 + 1.62, z + n * .032, '#0b0e16', 'metal', -a); }
  P.cx(.3, .025, .9, Z + 2.2, y0 + 1.06, 0, '#e8edf5', 'branco'); P.cx(.2, .03, .12, Z + 2.18, y0 + 1.06, .68, B, 'branco'); relogio(P, Z + 1.35, y0 + 1.05, 2.15, AZUL, OURO, 1.5); relogio(P, Z + .98, y0 + 1.05, 2.4, '#0b0f18', PRATA, 1.5);
  P.ci(.26, .3, .12, Z + 1.3, y0 + 1.1, -2.2, OURO, 'metal', 24); P.ci(.2, .2, .13, Z + 1.3, y0 + 1.105, -2.2, '#d9fbff', 'luzSala', 24); P.g(new THREE.TorusGeometry(.33, .03, 6, 28), PRATA, 'metal', Z + 1.3, y0 + 1.55, -2.2, PI / 2 - .3); P.g(new THREE.CircleGeometry(.2, 24), '#c9f6ff', 'luzSala', Z + 1.31, y0 + 1.55, -2.2, PI / 2 - .3);
  // poltrona de comando
  { const q = kit(P0.clone().multiply(mtx(Z + .75, y0, 0)), 1.12); q.ci(.42, .46, .06, 0, .06, 0, OURO, 'metal', 24); q.ci(.06, .06, .42, 0, .28, 0, PRATA, 'metal', 10); q.cx(.86, .18, .86, 0, .56, 0, PRETO, 'tinta'); q.cx(.2, 1.15, .82, -.42, 1.16, 0, PRETO, 'tinta', 0, 0, .12); q.cx(.22, .34, .56, -.5, 1.86, 0, NAVY, 'tinta', 0, 0, .12); q.cx(.03, 1.2, .06, -.3, 1.16, .3, OURO, 'metal', 0, 0, .12); q.cx(.03, 1.2, .06, -.3, 1.16, -.3, OURO, 'metal', 0, 0, .12); for (const e of [-1, 1]) { q.cx(.62, .07, .13, 0, .9, e * .5, PRETO, 'tinta'); q.cx(.08, .32, .06, .1, .72, e * .5, OURO, 'metal'); } }
  for (const e of [-1, 1]) poltrona(kit(P0.clone().multiply(mtx(3.35, .3, e * 1.25, 0)), 1), AZUL);

  /* lateral das vitrines de relógios (lado de dentro do prédio) */
  const cores = ['#0f3fa8', '#0b0f18', '#f2f4f7', '#1f7a4c', '#8f1420', '#caa08a'], aros = [OURO, PRATA, '#e8edf4'];
  [.13, .25, .37].forEach((t, i) => { const q = kit(F(t, -(s.g.larg(t) - 1.35)).multiply(mtx(0, 0, 0, .4))); q.cx(2.7, 3.1, .3, 0, 1.55, -.15, PRETO, 'metal'); q.cx(2.5, 2.1, .06, 0, 1.95, .02, '#1b46a0', 'tinta'); q.cx(2.62, .05, .08, 0, 3.02, .03, GELO, 'luzSala'); q.cx(2.62, .04, .08, 0, .88, .03, NEON, 'luzSala'); for (const e of [-1, 1]) q.cx(.06, 3.1, .1, e * 1.34, 1.55, .03, OURO, 'metal');
    for (let j = 0; j < 2; j++) for (let w = 0; w < 3; w++) { const x = -.78 + w * .78, y = 1.42 + j * 1.02, n = i * 5 + j * 3 + w; q.ci(.27, .27, .1, x, y, .12, aros[n % 3], 'metal', 24, PI / 2); q.ci(.215, .215, .12, x, y, .12, cores[n % 6], 'tinta', 24, PI / 2); for (const e of [-1, 1]) q.cx(.2, .26, .06, x, y + e * .34, .09, n % 3 ? aros[n % 3] : '#3a2417', n % 3 ? 'metal' : 'tinta'); const cl = n % 6 === 2 ? '#111' : B; q.cx(.025, .16, .02, x, y + .06, .185, cl, 'tinta'); q.cx(.13, .025, .02, x + .05, y, .185, cl, 'tinta'); }
    q.cx(2.6, .62, .6, 0, .33, .3, '#10131b', 'metal'); q.cx(2.64, .04, .64, 0, .66, .3, OURO, 'metal'); q.cx(2.56, .03, .56, 0, .69, .3, '#1a2c5c', 'tinta'); });

  /* canto do tênis, perto da porta */
  { const t = .1, q = kit(F(t, s.g.larg(t) - 1.5).multiply(mtx(0, 0, 0, PI - .42))); q.cx(4, 3.1, .3, 0, 1.55, -.15, '#f4f7fb', 'branco'); q.cx(3.8, 2.2, .05, 0, 1.92, .02, '#1a55c4', 'tinta'); q.cx(4.02, .06, .1, 0, 3.1, .03, OURO, 'metal'); q.cx(3.8, .05, .08, 0, 2.98, .05, GELO, 'luzSala'); for (const y of [1.1, 2.75]) q.cx(3.6, .03, .02, 0, y, .05, B, 'branco'); for (const x of [-1.8, 0, 1.8]) q.cx(.03, 1.65, .02, x, 1.925, .05, B, 'branco');
    for (const e of [-1, 1]) for (const [dx, c] of [[-.95, e > 0 ? VERM : PRETO], [.95, e > 0 ? OURO : '#e9eef6']]) { const M = mtx(dx, 2, .12 + (e > 0 ? .06 : 0), 0, 0, e * .62), r = (g, cr, k, x, y) => q.g(g.applyMatrix4(mtx(x, y, 0)).applyMatrix4(M), cr, k, 0, 0, 0); r(new THREE.TorusGeometry(.4, .035, 6, 28).scale(.84, 1.08, 1), c, 'metal', 0, .42); r(cil(.035, .045, .82, 8), c === PRETO ? '#3a4150' : PRETO, 'tinta', 0, -.42); for (let i = -3; i <= 3; i++) { r(caixa(.01, .74, .01), B, 'branco', i * .09, .42); r(caixa(.58, .01, .01), B, 'branco', 0, .42 + i * .11); } }
    q.cx(3.8, .8, .8, 0, .4, .45, PRETO, 'metal'); q.cx(3.86, .05, .86, 0, .82, .45, OURO, 'metal'); q.cx(3.78, .03, .78, 0, .85, .45, '#1a2c5c', 'tinta'); for (const [x, e, c] of [[-1.4, .85, PRATA], [-.6, 1.05, OURO], [.35, 1.25, OURO], [1.3, .9, PRATA]]) taca(q, x, .86, .45, e, c); for (let i = 0; i < 3; i++) q.g(new THREE.SphereGeometry(.1, 10, 8), '#d8f03c', 'tinta', -.15 + i * .02, .94, .3 + i * .2); }

  /* estar: sofá em curva, mesa com a maquete da KRBC em holograma */
  const E0 = F(.42, -.9), E = kit(E0); clarao(R, E0, 4.4, 'rgba(60,140,255,.8)', 0, 0, .5); E.ci(3.1, 3.1, .03, 0, .03, 0, '#eef2f8', 'tinta', 56); E.g(arco(2.92, 3, .01, 0, 2 * PI, 48), OURO, 'metal', 0, .045, 0);
  const sf = (r0, r1, h, a0, a1, c, y, k = 'tinta') => E.g(arco(r0, r1, h, a0, a1, 26), c, k, 0, y, 0); for (const [a0, a1] of [[-1.15, 1.15]]) { sf(1.75, 2.75, .34, a0, a1, NAVY, .12); sf(2.45, 2.8, .82, a0 - .04, a1 + .04, '#17357d', .12); sf(1.72, 2.82, .05, a0 - .02, a1 + .02, OURO, .06, 'metal'); for (let i = -3; i <= 3; i++) { const a = i * .33; E.cx(.17, .42, .46, Math.cos(a) * 2.3, .7, Math.sin(a) * 2.3, i % 2 ? OURO : '#f4f7fb', 'tinta', -a, 0, .2); } }
  E.ci(1, 1, .07, 0, .5, 0, PRETO, 'metal', 40); E.ci(1.03, 1.03, .03, 0, .47, 0, OURO, 'metal', 40); E.ci(.3, .55, .44, 0, .24, 0, OURO, 'metal', 28); E.g(new THREE.RingGeometry(.72, .78, 40).rotateX(-PI / 2), NEON, 'luzSala', 0, .545, 0);
  const maq = new THREE.Group(), M3 = new Molde(); for (let i = 0; i < 3; i++) { const a = i / 3 * 2 * PI + .4, h = [1.5, 1.15, .85][i]; for (let j = 0; j < 9; j++) M3.add('luzSala', new THREE.TorusGeometry(.2, .009, 4, 20).rotateX(PI / 2), j % 3 ? '#58b4ff' : '#d9f2ff', mtx(Math.cos(a) * .3, h * j / 8, Math.sin(a) * .3)); M3.add('holo', cil(.2, .2, h, 20), '#1a5fc0', mtx(Math.cos(a) * .3, h / 2, Math.sin(a) * .3)); } for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI; M3.add('holo', new THREE.SphereGeometry(.13, 10, 6).scale(1.5, .5, .8), '#2f9bd8', mtx(Math.cos(a) * .72, .06, Math.sin(a) * .72, -a)); } M3.fim(R.mats, maq, { sombra: false }); maq.position.copy(V3(0, .57, 0).applyMatrix4(E0)); R.extras.add(maq);

  /* carro na plataforma giratória */
  const C0 = F(.71, 0), C = kit(C0); clarao(R, C0, 4.4, 'rgba(70,150,255,.9)', 0, 0, .7); C.ci(3.05, 3.15, .2, 0, .1, 0, PRETO, 'metal', 56); C.g(new THREE.TorusGeometry(3.12, .045, 5, 72).rotateX(PI / 2), NEON, 'luzSala', 0, .1, 0); C.ci(2.9, 2.9, .03, 0, .21, 0, '#dfe5ee', 'metal', 56); C.g(arco(2.72, 2.8, .012, 0, 2 * PI, 48), OURO, 'metal', 0, .225, 0);
  const giro = new THREE.Group(), M4 = new Molde(); esportivo(M4, mtx(0, 0, 0, 0, 0, 0, 1.1), '#1b5be0'); M4.fim(R.mats, giro); giro.position.copy(V3(0, .24, 0).applyMatrix4(C0)); R.extras.add(giro);

  /* verde: vasos dourados */
  for (const [t, l, e] of [[.0, 8 - .3, 1.5], [.0, -7.7, 1.5], [.5, s.g.larg(.5) - 1.1, 1.5], [.5, -(s.g.larg(.5) - .95), 1.35], [.9, 0, 1.5]]) palma(kit(F(t, l), e));
  parapeito(R);
  const pinta = D => { for (const q of telas) { q.f(q.c.getContext('2d'), q.c.width, q.c.height, D); q.t.needsUpdate = true; } }; pinta(null);
  return { atualiza: pinta, passo: T => { giro.rotation.y = .9 + T * .22; maq.rotation.y = -T * .35; } };
}
function poltrona(q, c) { q.ci(.3, .34, .05, 0, .05, 0, OURO, 'metal', 20); q.ci(.05, .05, .3, 0, .2, 0, OURO, 'metal', 8); q.g(new THREE.CylinderGeometry(.5, .42, .2, 24), c, 'tinta', 0, .43, 0); q.g(arco(.4, .54, .55, -1.5, 1.5, 18), c, 'tinta', 0, .42, 0); q.g(arco(.39, .55, .03, -1.5, 1.5, 18), OURO, 'metal', 0, .965, 0); }
function taca(q, x, y, z, e, c) { q.cx(.26 * e, .14 * e, .26 * e, x, y + .07 * e, z, PRETO, 'metal'); q.ci(.03 * e, .08 * e, .2 * e, x, y + .24 * e, z, c, 'metal', 12); q.ci(.2 * e, .07 * e, .34 * e, x, y + .5 * e, z, c, 'metal', 18); for (const s of [-1, 1]) q.g(new THREE.TorusGeometry(.1 * e, .018 * e, 5, 14), c, 'metal', x + s * .2 * e, y + .52 * e, z); }
function palma(q) { q.ci(.36, .26, .6, 0, .3, 0, OURO, 'metal', 24); q.ci(.32, .32, .03, 0, .6, 0, '#2b1d12', 'tinta', 16); for (let i = 0; i < 13; i++) { const a = i * 2.4, h = .5 + (i % 4) * .22, inc = .35 + (i % 3) * .28; q.g(new THREE.SphereGeometry(.62, 6, 5).scale(.2, 1, .05).translate(0, .6, 0), i % 3 ? '#2f8f3f' : '#58b848', 'folha', Math.cos(a) * .05, .45 + h * .3, Math.sin(a) * .05, a, inc); } }
function telinha(g, W, H, i) { const k = g.createLinearGradient(0, 0, 0, H); k.addColorStop(0, '#06183a'); k.addColorStop(1, '#0f3f8c'); g.fillStyle = k; g.fillRect(0, 0, W, H); g.strokeStyle = '#6fd0ff'; g.lineWidth = 5; if (i === 1) { texto(g, 'KRBC', W / 2, H / 2, 84, '#f2efe8'); return; } g.beginPath(); for (let x = 20; x < W - 20; x += 8) g.lineTo(x, H * .5 - Math.sin(x * .03 + i) * 28 - x * .12); g.stroke(); for (let j = 0; j < 8; j++) { g.fillStyle = j % 3 ? NEON : OURO; const h = 18 + (j * 31 % 52); g.fillRect(30 + j * 42, H - 18 - h, 24, h); } }

/* ---- cupê esportivo: carroceria lisa feita por seções, comprida e baixa ---- */
export function esportivo(m, M0, cor) {
  const itp = (P, x) => { let i = 0; while (i < P.length - 2 && x > P[i + 1][0]) i++; const [a, b] = P[i], [c, d] = P[i + 1], t = Math.max(0, Math.min(1, (x - a) / (c - a))), k = t * t * (3 - 2 * t); return b + (d - b) * k; };
  const casco = (x0, x1, topo, meia, base, n, k, ez, ey) => { const pos = [], idx = [], uv = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, h = itp(topo, x), w = itp(meia, x), b = itp(base, x); for (let j = 0; j <= k; j++) { const f = PI * j / k, c = Math.cos(f), s = Math.sin(f); pos.push(x, b + (h - b) * Math.pow(Math.max(0, s), ey), w * Math.sign(c) * Math.pow(Math.abs(c), ez)); uv.push(0, 0); if (i < n && j < k) { const q = i * (k + 1) + j; idx.push(q, q + k + 1, q + 1, q + 1, q + k + 1, q + k + 2); } } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
  const add = (k, g, c, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) => m.add(k, g, c, M0.clone().multiply(mtx(x, y, z, ry, rx, rz)));
  add('pintura', casco(-2.3, 2.38, [[-2.3, .5], [-2.18, .86], [-1.4, .98], [-.6, .86], [.5, .84], [1.4, .86], [2, .66], [2.38, .36]], [[-2.3, .8], [-1.95, .98], [-1.3, 1.03], [-.2, .92], [.8, .93], [1.42, 1.04], [2, .93], [2.38, .55]], [[-2.3, .3], [2.38, .24]], 46, 18, .42, .55), cor);
  add('metal', casco(-1.75, 1.12, [[-1.75, .86], [-.95, 1.18], [-.3, 1.27], [.2, 1.22], [1.12, .8]], [[-1.75, .5], [-.7, .74], [.1, .76], [1.12, .68]], [[-1.75, .8], [1.12, .76]], 26, 14, .6, .7), '#070b14');   // cabine de vidro
  add('pintura', casco(-1.05, .12, [[-1.05, 1.165], [-.3, 1.29], [.12, 1.25]], [[-1.05, .42], [-.3, .55], [.12, .52]], [[-1.05, 1.1], [.12, 1.17]], 12, 10, .6, .5), cor);   // teto
  add('metal', caixa(4.1, .05, 1.96), '#0b0e14', 0, .27, 0); add('metal', caixa(.34, .035, 1.8), '#0b0e14', -2.1, 1.12, 0, 0, 0, .1); for (const z of [-.6, .6]) add('metal', caixa(.12, .22, .05), '#0b0e14', -2.08, 1, z);
  for (const x of [-1.42, 1.42]) for (const e of [-1, 1]) { add('tinta', cil(.39, .39, .3, 26).rotateX(PI / 2), '#0a0c10', x, .39, e * .87); add('metal', cil(.29, .29, .32, 22).rotateX(PI / 2), '#20242e', x, .39, e * .87); for (let i = 0; i < 5; i++) add('metal', caixa(.05, .54, .02), OURO, x, .39, e * 1.035, 0, 0, i * PI / 5); add('metal', new THREE.TorusGeometry(.285, .018, 5, 26), OURO, x, .39, e * 1.03); }
  for (const e of [-1, 1]) { add('luzSala', caixa(.3, .03, .2), '#eaf6ff', 2, .665, e * .58, e * .35, 0, -.5); add('metal', caixa(.12, .1, .26), cor, .7, .87, e * .84); } add('luzSala', caixa(.03, .045, 1.5), '#ff2f2a', -2.28, .76, 0); add('metal', caixa(.05, .16, .9), '#0b0e14', 2.33, .33, 0);
}
