// KRBC · personagens com esqueleto (rig): uma malha só por pessoa, 17 ossos, pele com pesos e andar calculado pela distância
// percorrida (o pé não escorrega). Só existe no mundo da KRBC: o boneco original fica guardado e volta intacto na Prosperi.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const PI = Math.PI, c0 = new THREE.Color();
const OSSOS = [['quadril', -1, 0, .96, 0], ['lombar', 0, 0, 1.1, 0], ['peito', 1, 0, 1.27, 0], ['pescoco', 2, 0, 1.5, -.01], ['cabeca', 3, 0, 1.585, 0]];
for (const [n, s] of [['E', -1], ['D', 1]]) { const b = OSSOS.length; OSSOS.push(['coxa' + n, 0, s * .095, .93, 0], ['canela' + n, b, s * .1, .51, .005], ['pe' + n, b + 1, s * .1, .085, -.01], ['braco' + n, 2, s * .195, 1.44, -.01], ['ante' + n, b + 3, s * .235, 1.165, -.012], ['mao' + n, b + 4, s * .255, .91, .005]); }
const I = Object.fromEntries(OSSOS.map((o, i) => [o[0], i]));

// une anéis numa superfície. anel: [y, x, z, raioX, raioZ, pesos, cor?]; pesos = osso ou [ossoA, ossoB, quantoB]
function casca(A, n, cor, { e = 1, fecha = true, frente = null } = {}) {
  const pos = [], idx = [], uv = [], si = [], sw = [], col = [];
  A = A.flatMap((a, i) => i && (a[6] || cor) !== (A[i - 1][6] || cor) ? [[...a.slice(0, 6), A[i - 1][6] || cor], a] : [a]);   // troca de cor seca, sem degradê
  A.forEach(([y, x, z, rx, rz, p, c]) => { const [a, b, k] = Array.isArray(p) ? p : [p, p, 0]; for (let j = 0; j <= n; j++) { const f = j / n * 2 * PI, s = Math.sin(f), q = Math.cos(f); pos.push(x + rx * Math.sign(s) * Math.abs(s) ** e, y, z + rz * Math.sign(q) * Math.abs(q) ** e); uv.push(0, 0); si.push(a, b, 0, 0); sw.push(1 - k, k, 0, 0); c0.set(frente && q > frente[1] ? frente[0] : c || cor); col.push(c0.r, c0.g, c0.b); } });
  for (let i = 0; i < A.length - 1; i++) for (let j = 0; j < n; j++) { const q = i * (n + 1) + j, r = q + n + 1; idx.push(q, q + 1, r, q + 1, r + 1, r); }
  if (fecha) for (const [k, inv] of [[0, 1], [A.length - 1, 0]]) { const [y, x, z, , , p, c] = A[k], [a, b, w] = Array.isArray(p) ? p : [p, p, 0], m = pos.length / 3; pos.push(x, y, z); uv.push(0, 0); si.push(a, b, 0, 0); sw.push(1 - w, w, 0, 0); c0.set(c || cor); col.push(c0.r, c0.g, c0.b); for (let j = 0; j < n; j++) { const q = k * (n + 1) + j; inv ? idx.push(m, q + 1, q) : idx.push(m, q, q + 1); } }
  const g = pronto(pos, uv, si, sw, col, idx), N = g.attributes.normal; for (let i = 0; i < A.length; i++) { const a = i * (n + 1), b = a + n, v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } return g;   // sem emenda
}
function pronto(pos, uv, si, sw, col, idx) { const g = new THREE.BufferGeometry(), F = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); F('position', pos, 3); F('uv', uv, 2); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); F('skinWeight', sw, 4); F('color', col, 3); g.setIndex(idx); g.computeVertexNormals(); return g; }
// peça rígida presa a um osso
function peca(g, osso, cor, x, y, z, rx = 0, ry = 0, rz = 0) { if (!g.index) { g.setIndex([...Array(g.attributes.position.count).keys()]); } g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1))); const n = g.attributes.position.count; c0.set(cor); const si = [], sw = [], col = []; for (let i = 0; i < n; i++) { si.push(osso, 0, 0, 0); sw.push(1, 0, 0, 0); col.push(c0.r, c0.g, c0.b); } g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g; }
const esf = (r, a = 10, b = 7, ...q) => new THREE.SphereGeometry(r, a, b, ...q), cx = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const escuro = (c, k = .7) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();

function corpo(L, robo, terno) {
  const P = [], luz = [], pele = robo ? '#20242e' : L.skin || '#e0ac7e', cam = robo ? '#eef1f6' : L.shirt || '#2563eb', cal = robo ? '#eef1f6' : terno ? cam : L.pants || '#1f2937', junta = robo ? '#20242e' : null, det = robo || cam;
  // tronco: barra do paletó, cintura, peito, ombros
  P.push(casca([...(terno ? [[.82, 0, 0, .184, .134, 0], [.93, 0, 0, .176, .126, 0]] : [[robo ? .86 : .9, 0, 0, robo ? .13 : .174, robo ? .1 : .124, 0], [.94, 0, 0, .17, .121, 0]]), [1.03, 0, .004, .152, .108, [0, 1, .5], junta], [1.1, 0, .006, .15, .105, 1, junta], [1.17, 0, .008, .16, .112, [1, 2, .5]], [1.27, 0, .01, .18, .125, 2], [1.36, 0, .006, .19, .122, 2], [1.42, 0, -.002, .176, .104, 2], [1.462, 0, -.008, .13, .084, 2], [1.486, 0, -.01, .09, .072, 2], [1.505, 0, -.01, .07, .066, [2, 3, .4]]], 16, cam, { e: .86 }));
  P.push(casca([[1.47, 0, -.01, .062, .06, 2], [1.53, 0, -.006, .054, .056, 3], [1.6, 0, .004, .056, .06, [3, 4, .6]]], 10, pele));
  if (!robo) { // camisa em V, lapelas e gravata no terno; gola e barra na camiseta
    if (terno) { const v = new THREE.Shape([[-.05, .2], [.05, .2], [0, 0]].map(q => new THREE.Vector2(...q))), f = (s, cor, z) => { P.push(peca(new THREE.ShapeGeometry(s), 2, cor, 0, 1.275, z, -.12)); }; f(v, '#f6f7fa', .142); f(new THREE.Shape([[-.013, .19], [.013, .19], [.018, .03], [0, .005], [-.018, .03]].map(q => new THREE.Vector2(...q))), '#1f5fd6', .146); for (const s of [-1, 1]) f(new THREE.Shape([[s * .05, .2], [s * .078, .16], [s * .06, .12], [0, 0]].map(q => new THREE.Vector2(...q))), escuro(cam, 1.9), .1445); }
    else P.push(peca(new THREE.TorusGeometry(.066, .012, 5, 14), 2, escuro(cam), 0, 1.487, -.006, PI / 2 - .12));
  }
  for (const [n, s] of [['E', -1], ['D', 1]]) {
    const cx1 = I['coxa' + n], ca = I['canela' + n], pe = I['pe' + n], br = I['braco' + n], an = I['ante' + n], mao = I['mao' + n];
    P.push(casca([[.95, s * .075, 0, .075, .095, 0], [.88, s * .087, .002, .083, .1, [0, cx1, .7]], [.75, s * .098, .004, .078, .086, cx1], [.6, s * .1, .004, .064, .07, cx1], [.53, s * .1, .006, .057, .063, [cx1, ca, .3], junta], [.49, s * .1, .006, .056, .061, [cx1, ca, .7], junta], [.4, s * .1, -.004, .058, .064, ca], [.25, s * .1, -.006, .05, .054, ca], [.1, s * .1, -.006, .05, .055, ca]].reverse(), 10, cal));
    // sapato
    { const sp = robo ? '#2b3140' : L.sapato || '#111827'; P.push(casca([[0, s * .102, .045, .05, .135, pe, robo ? det : '#e8e8ea'], [.022, s * .102, .045, .051, .137, pe], [.055, s * .102, .035, .047, .118, pe], [.09, s * .1, .0, .043, .07, pe], [.125, s * .1, -.008, .04, .046, [pe, ca, .5]]], 12, sp, { e: .8 })); }
    P.push(casca([[1.462, s * .15, -.01, .03, .045, 2], [1.446, s * .178, -.01, .048, .056, [2, br, .4]], [1.42, s * .193, -.01, .058, .062, [2, br, .75]], [1.37, s * .205, -.01, .057, .06, br], [1.27, s * .222, -.012, .049, .053, br], [1.19, s * .232, -.012, .045, .048, [br, an, .3], junta], [1.14, s * .237, -.012, .043, .046, [br, an, .7], junta], [1.05, s * .244, -.007, .042, .045, an], [.945, s * .252, .002, .036, .039, an]].reverse(), 10, cam));
    if (L.curta && !robo) P.push(casca([[1.21, s * .23, -.012, .046, .05, br], [1.14, s * .237, -.012, .0435, .0465, [br, an, .7]], [1.05, s * .244, -.007, .0425, .0455, an], [.94, s * .252, .002, .037, .04, an]].reverse(), 10, pele));
    if (terno) P.push(casca([[.952, s * .2515, .002, .034, .037, an], [.93, s * .253, .003, .034, .037, an]].reverse(), 10, '#f6f7fa'));
    // mão: palma, dedos juntos e polegar
    P.push(casca([[.945, s * .252, .003, .024, .03, [an, mao, .5]], [.905, s * .256, .008, .022, .042, mao], [.86, s * .258, .014, .021, .044, mao], [.82, s * .255, .018, .018, .038, mao], [.785, s * .25, .02, .012, .026, mao]].reverse(), 9, pele)); P.push(peca(new THREE.CapsuleGeometry(.0125, .045, 2, 6), mao, pele, s * .243, .873, .056, -.5));
  }
  // cabeça
  const H = (y, rx, rz, z = 0, c) => [y, 0, z, rx, rz, 4, c];
  if (robo) {
    P.push(casca([H(1.575, .05, .06, .012), H(1.6, .082, .092, .012), H(1.65, .1, .113, .008), H(1.72, .11, .124, .002), H(1.79, .104, .118, -.002), H(1.84, .08, .094, -.006), H(1.875, .036, .046, -.008)], 18, '#f3f5f9'));
    { const g = esf(.118, 18, 8, PI * .5 - 1.02, 2.04, 1.1, .82); g.scale(1, .98, 1.12); P.push(peca(g, 4, '#0a0d14', 0, 1.715, .004)); }   // viseira
    for (const s of [-1, 1]) { P.push(peca(new THREE.CylinderGeometry(.034, .034, .02, 14), 4, robo, s * .11, 1.715, -.005, 0, 0, PI / 2)); luz.push(peca(new THREE.CapsuleGeometry(.0115, .02, 3, 8), 4, '#c9f3ff', s * .045, 1.725, .131, 0, s * .32, PI / 2)); }
    P.push(peca(new THREE.CapsuleGeometry(.03, .1, 3, 10), 2, robo, 0, 1.36, .105, PI / 2 * 0, 0, PI / 2)); luz.push(peca(new THREE.CircleGeometry(.026, 18), 2, '#d8f7ff', 0, 1.36, .1365)); luz.push(peca(new THREE.TorusGeometry(.036, .004, 5, 22), 2, robo, 0, 1.36, .134));
    for (const s of [-1, 1]) { const b = I[s < 0 ? 'bracoE' : 'bracoD'], k = I[s < 0 ? 'coxaE' : 'coxaD']; P.push(casca([[1.35, s * .209, -.01, .0605, .063, b], [1.29, s * .218, -.012, .0555, .059, b]].reverse(), 10, robo)); P.push(casca([[.72, s * .0985, .004, .0785, .087, k], [.67, s * .099, .004, .0735, .081, k]].reverse(), 10, robo)); }
  } else {
    P.push(casca([H(1.578, .034, .036, .034), H(1.592, .055, .064, .024), H(1.62, .072, .087, .013), H(1.66, .081, .1, .006), H(1.7, .085, .105, .002), H(1.75, .088, .108, -.002), H(1.8, .083, .102, -.005), H(1.845, .062, .078, -.009), H(1.868, .026, .034, -.011)], 18, pele));
    P.push(casca([[1.672, 0, .108, .017, .017, 4], [1.688, 0, .111, .013, .014, 4], [1.725, 0, .099, .008, .009, 4]], 8, pele)); for (const s of [-1, 1]) { P.push(peca(esf(.024, 8, 6).scale(.42, 1, .72), 4, pele, s * .088, 1.705, -.006, 0, s * -.25)); P.push(peca(esf(.0165, 10, 7).scale(1.15, .72, .6), 4, '#fbfbfb', s * .034, 1.718, .093)); P.push(peca(esf(.0085, 8, 6), 4, '#2a1a10', s * .034, 1.718, .1005)); P.push(peca(new THREE.CapsuleGeometry(.0048, .026, 2, 6), 4, escuro(L.hair || '#1c1917', .9), s * .035, 1.744, .1, 0, s * .28, PI / 2 + s * .08)); }
    P.push(peca(new THREE.CapsuleGeometry(.0055, .028, 2, 6), 4, escuro(pele, .68), 0, 1.642, .0935, 0, 0, PI / 2));
    const cab = L.hair || '#1c1917', co = L.corte || 'curto'; if (co !== 'careca') { const v = co === 'cacheado' ? 1.13 : 1.045, R = (y, rx, rz, z) => [y, 0, z, rx * v, rz * v, 4];
      P.push(casca([R(1.768, .0885, .106, -.012), R(1.8, .09, .1085, -.009), R(1.838, .078, .096, -.01), R(1.872, .05, .064, -.012), R(1.89, .018, .024, -.014)], 18, cab)); P.push(peca(esf(.093 * v, 16, 8, PI * .93, PI * 1.14, .9, 1.15).scale(1, 1.05, 1.16), 4, cab, 0, 1.755, -.006)); if (co === 'curto' || co === 'cacheado') P.push(peca(new THREE.CapsuleGeometry(.02, .1, 3, 8), 4, cab, .01, 1.834, .076, .2, 0, PI / 2 + .1));
      if (co === 'longo') P.push(casca([[1.44, 0, -.085, .075, .026, [3, 4, .5]], [1.55, 0, -.08, .088, .04, 4], [1.7, 0, -.06, .092, .055, 4], [1.8, 0, -.04, .07, .05, 4]], 12, cab)); if (co === 'rabo') P.push(peca(new THREE.CapsuleGeometry(.03, .2, 3, 8), 4, cab, 0, 1.68, -.145, .3)); if (co === 'coque') P.push(peca(esf(.052), 4, cab, 0, 1.87, -.07)); }
    if (L.acessorio === 'oculos') { for (const s of [-1, 1]) P.push(peca(new THREE.TorusGeometry(.023, .0035, 5, 16), 4, '#15171c', s * .036, 1.717, .112)); P.push(peca(cx(.02, .004, .004), 4, '#15171c', 0, 1.72, .115)); }
    if (L.acessorio === 'bone') { P.push(peca(esf(.1, 16, 7, 0, 2 * PI, 0, PI / 2).scale(1, .95, 1.18), 4, cam, 0, 1.785, -.006)); P.push(peca(new THREE.CylinderGeometry(.078, .078, .008, 16, 1, false, -PI / 2, PI), 4, cam, 0, 1.79, .085, .12)); }
    if (L.acessorio === 'cracha') P.push(peca(cx(.06, .08, .006), 2, '#f8fafc', .05, 1.24, .14));
  }
  const uma = l => { const g = mergeGeometries(l.map(x => { for (const k of Object.keys(x.attributes)) if (!['position', 'normal', 'uv', 'skinIndex', 'skinWeight', 'color'].includes(k)) x.deleteAttribute(k); return x; })); l.forEach(x => x.dispose()); return g; };
  return { g: uma(P), l: luz.length ? uma(luz) : null };
}

let MP = null, MR = null, ML = null;
export function materiaisBoneco(env) { MP = MP || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .72, envMap: env, envMapIntensity: .5 }); MR = MR || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .3, metalness: .25, envMap: env, envMapIntensity: .8 }); ML = ML || new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return [MP, MR]; }

export function criaBoneco(look = {}, { terno = false } = {}) {
  const { g, l } = corpo(look, look.bot, terno), raiz = new THREE.Group(), B = OSSOS.map(([n]) => { const b = new THREE.Bone(); b.name = n; return b; });
  OSSOS.forEach(([, p, x, y, z], i) => { if (p < 0) B[i].position.set(x, y, z); else { const q = OSSOS[p]; B[i].position.set(x - q[2], y - q[3], z - q[4]); B[p].add(B[i]); } });
  const esq = new THREE.Skeleton(B, OSSOS.map(([, , x, y, z]) => new THREE.Matrix4().makeTranslation(-x, -y, -z))), m = new THREE.SkinnedMesh(g, look.bot ? MR : MP); raiz.add(B[0], m); raiz.updateMatrixWorld(true); m.bind(esq, new THREE.Matrix4()); m.castShadow = m.receiveShadow = true; m.raycast = () => {}; m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 1.6);
  if (l) { const q = new THREE.SkinnedMesh(l, ML); raiz.add(q); q.bind(esq, new THREE.Matrix4()); q.boundingSphere = m.boundingSphere; q.raycast = () => {}; }
  const O = {}; OSSOS.forEach(([n], i) => { O[n] = B[i]; });
  return { raiz, O, y0: .96, v: 0, fase: Math.random() * 6, golpe: 1, sorte: Math.random() * 100, olha: 0, solta() { g.dispose(); l?.dispose(); esq.dispose(); } };
}

const mix = (a, b, k) => a + (b - a) * k, suave = (o, k, v, q) => { o[k] += (v - o[k]) * q; };
/* anima: v = velocidade real (m/s), T = tempo, dt. Estados: parado, andando, correndo, jogando tênis, golpe e sentado. */
export function anima(b, { v, T, dt, tenis = false, bateu = false, sentado = false }) {
  const O = b.O, q = Math.min(1, dt * 12); b.v += (v - b.v) * Math.min(1, dt * 8); const s = b.v, an = Math.min(1, s / .7), co = Math.max(0, Math.min(1, (s - 2.6) / 2)), passo = mix(1.42, 2.7, co);
  b.fase += dt * s / passo * 2 * PI; if (bateu && b.golpe >= 1) b.golpe = 0; b.golpe = Math.min(1, b.golpe + dt / .5); const t = T + b.sorte, resp = Math.sin(t * 1.7), alvo = {};
  const A = mix(.4, .82, co) * an, F = b.fase, base = tenis && an < .3 ? .32 : 0; let desce = 0, chao = [];
  for (const [n, d] of [['E', 0], ['D', PI]]) {
    const f = F + d, sw = Math.max(0, -Math.sin(f + .25)); let cx = -A * Math.cos(f) - .06 * co - base, jo = (.07 + mix(.95, 1.75, co) * sw ** 1.4 + .13 * Math.max(0, Math.sin(f * 1)) * an) * an + base * 2; if (sentado) { cx = -1.5; jo = 1.45; }
    alvo['coxa' + n] = cx; alvo['canela' + n] = jo; alvo['pe' + n] = sentado ? 0 : -(cx + jo) * (1 - sw * .75) - .22 * Math.max(0, Math.cos(f)) * an * (1 - co) + .35 * sw * an; chao.push(.42 * Math.cos(cx) + .425 * Math.cos(cx + jo));
    const bal = mix(.42, .75, co) * an * Math.cos(f), cot = -mix(.16, .3, an) - co * 1.15; alvo['braco' + n] = bal + .03 * resp * (1 - an); alvo['ante' + n] = cot - .12 * Math.max(0, -Math.cos(f)) * an; O['braco' + n].rotation.z += ((n === 'E' ? -1 : 1) * (.07 + .05 * co) - O['braco' + n].rotation.z) * q;
  }
  desce = sentado ? -.44 : Math.max(...chao) - .845; if (co > .3) desce += Math.abs(Math.sin(F)) * .05 * co;
  let giroP = .16 * an * Math.cos(F) * (1 + co * .5), inc = .03 + .16 * co + base * .55, giroC = 0;
  if (tenis) { alvo.bracoD = -.55; alvo.anteD = -.75; alvo.bracoE = -.5; alvo.anteE = -.95; }
  if (b.golpe < 1) { const g = b.golpe, k = g < .3 ? g / .3 : 1, h = g < .3 ? 0 : Math.min(1, (g - .3) / .35), e = h * h * (3 - 2 * h); giroP = mix(-.75 * k, .7, e); alvo.bracoD = mix(.5 * k, -1.75, e); alvo.anteD = mix(-.5, -.7, e); O.bracoD.rotation.z = mix(.9 * k, -.35, e); }
  if (an < .2 && !tenis && !sentado) { if ((t * .13) % 1 < .012) b.olha = (Math.random() - .5) * 1.1; giroC = b.olha; } // olha em volta
  const r = b.golpe < 1 ? 1 : q; for (const n in alvo) suave(O[n].rotation, 'x', alvo[n], r);
  suave(O.quadril.position, 'y', b.y0 + desce + (an < .2 ? resp * .003 : 0), Math.min(1, dt * 20)); O.quadril.position.x = Math.sin(F) * -.018 * an + (1 - an) * Math.sin(t * .4) * .012; O.quadril.rotation.z = Math.sin(F) * .035 * an; O.quadril.rotation.y = -giroP * .45;
  suave(O.lombar.rotation, 'x', inc * .5, q); suave(O.peito.rotation, 'x', inc * .5 + resp * .012 * (1 - an), q); suave(O.peito.rotation, 'y', giroP * 1.3, r); O.peito.rotation.z = -Math.sin(F) * .03 * an; suave(O.cabeca.rotation, 'y', giroC - giroP * .8, Math.min(1, dt * 4)); suave(O.cabeca.rotation, 'x', -inc * .7, q);
}
