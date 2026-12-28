// KRBC · materiais: vidro prismático espelhado, vidro teal das gotas, pedra, grama, água e o céu que se reflete neles.
import * as THREE from 'three';
import { rnd } from './kit.js';

const tela = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
function tex(c, { cor = true, rep = 1, an = 8 } = {}) { const t = new THREE.CanvasTexture(c); if (cor) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = an; return t; }

// Céu e entorno só para reflexo (não aparece na cena): é ele que faz o vidro parecer vidro.
export function ambiente(renderer, noite) {
  const s = new THREE.Scene(), g = new THREE.SphereGeometry(100, 40, 24), p = g.attributes.position, col = [], c = new THREE.Color();
  const A = noite ? ['#0d1f4d', '#3b63b8', '#e8a56a', '#0d1a2c'] : ['#2f7fe0', '#9fd0f5', '#ffffff', '#7c8499'];
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 100; if (y > .12) c.set(A[1]).lerp(new THREE.Color(A[0]), Math.min(1, (y - .12) / .7)); else if (y > -.03) c.set(A[2]).lerp(new THREE.Color(A[1]), (y + .03) / .15); else c.set(A[3]).multiplyScalar(1 + y * .45); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const add = (w, h, d, x, y, z, cor, k = 1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(k) })); m.position.set(x, y, z); m.lookAt(0, y, 0); s.add(m); };
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + .2, h = 14 + (i * 7 % 5) * 9; add(9 + i % 3 * 5, h, 3, Math.cos(a) * 70, h / 2 - 4, Math.sin(a) * 70, noite ? ['#16254a', '#0c1631', '#24407a'][i % 3] : ['#26345c', '#e9eef5', '#1d6f74', '#8ea3c4'][i % 4]); }
  // manchas claras e escuras no chão refletido: praça, sombra, água (a câmera olha de cima, então o vidro reflete muito chão)
  for (let i = 0; i < 46; i++) { const a = i * 2.399, r = 16 + (i * 29 % 60), e = noite ? ['#1b2c58', '#2f4a86', '#0a1226', '#c79a63'] : ['#eef1f6', '#1c2544', '#b9c4da', '#2c8d8f', '#27305a', '#f7f7f4', '#5fa24a']; const m = new THREE.Mesh(new THREE.BoxGeometry(7 + i % 4 * 5, 1, 4 + i % 3 * 7), new THREE.MeshBasicMaterial({ color: e[i % e.length] })); m.position.set(Math.cos(a) * r, -22 - i % 3 * 6, Math.sin(a) * r); m.rotation.y = a; s.add(m); }
  for (let i = 0; i < 9; i++) { const a = i * 2.4, y = 38 + i % 4 * 11; add(30, 5 + i % 3 * 3, 1, Math.cos(a) * 80, y, Math.sin(a) * 80, noite ? '#7a86b8' : '#ffffff', noite ? .7 : 1.7); }   // nuvens
  add(16, 16, 1, 50, 70, 38, noite ? '#cfe0ff' : '#fff3d6', noite ? 4 : 10);
  const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(s, .012, .1, 200); pm.dispose(); s.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); return rt.texture;
}

// Fachada das torres: painéis de 1,2 x 1,5 m, cada um com inclinação própria (o reflexo "quebrado" do Helix).
function fachada({ tons, larg = .85, alt = 1.25, lit = .3, quentes = ['#ffe3ad', '#fff3d9', '#bfe3ff', '#8ec9ff'], traco = 'rgba(214,223,240,.75)', n = 16 }) {
  const S = 1024, q = S / n, sort = []; for (let i = 0; i < n * n; i++) { const cima = sort[i - n]; sort.push(cima && rnd() < .62 ? [cima[0], cima[1] + (rnd() - .5) * .15, cima[2] + (rnd() - .5) * .3, rnd()] : [rnd(), rnd(), rnd(), rnd()]); }   // tons correm na vertical, como nas lâminas do Helix
  const cor = tela(S, S, g => { for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const r = sort[j * n + i]; g.fillStyle = tons[Math.floor(r[0] * r[0] * tons.length)]; g.fillRect(i * q, j * q, q, q); g.fillStyle = `rgba(255,255,255,${r[1] * .13})`; g.fillRect(i * q, j * q, q * (.3 + r[2] * .4), q); }
    g.fillStyle = traco; for (let i = 0; i < n; i++) g.fillRect(i * q, 0, i % 4 ? 1.6 : 4, S); for (let j = 0; j < n; j++) g.fillRect(0, j * q, S, j % 2 ? 1.6 : 5); });
  const nor = tela(S, S, g => { for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const r = sort[j * n + i], nx = (r[1] - .5) * .34, ny = (r[2] - .5) * .2; g.fillStyle = `rgb(${128 + nx * 127 | 0},${128 + ny * 127 | 0},250)`; g.fillRect(i * q, j * q, q, q); } });
  const luz = tela(S, S, g => { g.fillStyle = '#000'; g.fillRect(0, 0, S, S); for (let j = 0; j < n; j++) { const fila = .4 + rnd() * 1.2; for (let i = 0; i < n; i++) { const r = sort[j * n + i]; if (r[3] < lit * fila) { g.globalAlpha = .45 + r[1] * .55; g.fillStyle = quentes[Math.floor(r[2] * quentes.length)]; g.fillRect(i * q + 5, j * q + 7, q - 9, q - 13); } } } g.globalAlpha = 1; });
  const rep = t => { t.repeat.set(1 / (n * larg), 1 / (n * alt)); return t; };
  return { map: rep(tex(cor)), normalMap: rep(tex(nor, { cor: false })), emissiveMap: rep(tex(luz)) };
}
// Vidro das gotas: tijolinho branco sobre teal, como na maquete de referência.
function fachadaGota() {
  const W = 1024, H = 512, L = 4, q = H / L;
  const cor = tela(W, H, g => { for (let j = 0; j < L; j++) for (let i = -1; i < 5; i++) { const x = (i + (j % 2) * .5) * W / 4; g.fillStyle = ['#2a9aa3', '#35b3b3', '#1f7f92', '#4cc7bf'][(i * 3 + j * 5 + 9) % 4]; g.fillRect(x, j * q, W / 4, q); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, j * q, W / 9, q); g.fillStyle = '#f2f7fa'; g.fillRect(x, j * q, 9, q); } g.fillStyle = '#f7fafc'; for (let j = 0; j < L; j++) g.fillRect(0, j * q, W, 15); });
  const luz = tela(W, H, g => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); for (let j = 0; j < L; j++) for (let i = -1; i < 5; i++) { if (rnd() < .45) continue; const x = (i + (j % 2) * .5) * W / 4, gr = g.createLinearGradient(0, j * q, 0, j * q + q); gr.addColorStop(0, '#ffd894'); gr.addColorStop(1, '#2b5560'); g.globalAlpha = .55 + rnd() * .4; g.fillStyle = gr; g.fillRect(x + 12, j * q + 18, W / 4 - 16, q - 22); } g.globalAlpha = 1; });
  const nor = tela(W, H, g => { g.fillStyle = 'rgb(128,128,255)'; g.fillRect(0, 0, W, H); for (let j = 0; j < L; j++) for (let i = -1; i < 5; i++) { g.fillStyle = `rgb(${128 + (rnd() - .5) * 26 | 0},${128 + (rnd() - .5) * 16 | 0},252)`; g.fillRect((i + (j % 2) * .5) * W / 4, j * q, W / 4, q); } });
  const rep = t => { t.repeat.set(1 / 12, 1 / 4.8); return t; };
  return { map: rep(tex(cor)), normalMap: rep(tex(nor, { cor: false })), emissiveMap: rep(tex(luz)) };
}
const ruido = (S, base, n, f) => tela(S, S, g => { g.fillStyle = base; g.fillRect(0, 0, S, S); for (let i = 0; i < n; i++) f(g, rnd() * S, rnd() * S, rnd()); });

export function materiais(env, noite) {
  const P = (o) => new THREE.MeshStandardMaterial({ envMap: env, ...o }), N = noite;
  const grama = tex(ruido(512, '#4fa836', 9000, (g, x, y, r) => { g.fillStyle = r < .5 ? `rgba(40,120,30,${.12 + r * .3})` : `rgba(140,205,80,${(r - .4) * .4})`; g.fillRect(x, y, 2 + r * 2, 3 + r * 5); }), { rep: 1 / 9 });
  const pedra = tex(tela(512, 512, g => { for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const v = 226 + rnd() * 20 | 0; g.fillStyle = `rgb(${v},${v},${v - 3})`; g.fillRect(i * 64, j * 64, 64, 64); } g.fillStyle = 'rgba(120,125,135,.35)'; for (let i = 0; i < 8; i++) { g.fillRect(i * 64, 0, 1.5, 512); g.fillRect(0, i * 64, 512, 1.5); } }), { rep: 1 / 10 });
  const asfalto = tex(ruido(256, '#3b4048', 5000, (g, x, y, r) => { g.fillStyle = `rgba(${r < .5 ? '20,22,26' : '110,115,125'},.25)`; g.fillRect(x, y, 1.5, 1.5); }), { rep: 1 / 5 });
  // relevo das placas da praça e do asfalto (mapa de normais) e brilho irregular da pedra (mapa de aspereza)
  const pedraN = tex(tela(512, 512, g => { g.fillStyle = 'rgb(128,128,255)'; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { g.fillStyle = `rgb(${128 + (rnd() - .5) * 9 | 0},${128 + (rnd() - .5) * 9 | 0},254)`; g.fillRect(i * 64, j * 64, 64, 64); } for (let i = 0; i < 8; i++) { g.fillStyle = 'rgb(82,128,240)'; g.fillRect(i * 64, 0, 2, 512); g.fillStyle = 'rgb(174,128,240)'; g.fillRect(i * 64 + 2, 0, 2, 512); g.fillStyle = 'rgb(128,82,240)'; g.fillRect(0, i * 64, 512, 2); g.fillStyle = 'rgb(128,174,240)'; g.fillRect(0, i * 64 + 2, 512, 2); } }), { cor: false, rep: 1 / 10 });
  const pedraR = tex(tela(256, 256, g => { for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const v = 150 + rnd() * 90 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(i * 32, j * 32, 32, 32); } }), { cor: false, rep: 1 / 10 });
  const asfN = tex(ruido(256, 'rgb(128,128,255)', 5000, (g, x, y, r) => { g.fillStyle = `rgb(${100 + r * 56 | 0},${156 - r * 56 | 0},245)`; g.fillRect(x, y, 2, 2); }), { cor: false, rep: 1 / 5 });
  const onda = tex(tela(256, 256, g => { const d = g.createImageData(256, 256); for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const k = 6.2832 / 256, a = Math.cos(k * (x * 3 + y * 2)) + .6 * Math.cos(k * (x * 7 - y * 5)) + .4 * Math.cos(k * (y * 11 + x * 4)), b = Math.cos(k * (y * 4 - x)) + .6 * Math.cos(k * (y * 6 + x * 6)) + .4 * Math.cos(k * (x * 10 - y * 3)), i = (y * 256 + x) * 4; d.data[i] = 128 + a * 12; d.data[i + 1] = 128 + b * 12; d.data[i + 2] = 250; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }), { cor: false, rep: 1 / 7 });
  const cinza = fachada({ tons: ['#8088a2', '#6b7391', '#9aa2ba', '#5c6484', '#b4bbcc', '#5b8f9a', '#e6e9f0'], lit: .17 });
  const escura = fachada({ tons: ['#454a66', '#3a3f5c', '#524c70', '#30354f', '#666d8c', '#3f6b77', '#a0a7bd'], lit: .15, traco: 'rgba(196,205,228,.8)' });
  const teal = fachadaGota(), W = '#ffffff';
  return {
    onda,
    torre: P({ ...cinza, normalScale: new THREE.Vector2(1, 1), metalness: .92, roughness: .13, envMapIntensity: N ? 2 : 1.35, emissive: W, emissiveIntensity: N ? .85 : .05, side: THREE.DoubleSide }),
    torreEsc: P({ ...escura, metalness: .94, roughness: .1, envMapIntensity: N ? 2 : 1.3, emissive: W, emissiveIntensity: N ? .85 : .04, side: THREE.DoubleSide }),
    gota: P({ ...teal, metalness: .7, roughness: .14, envMapIntensity: 1.2, emissive: W, emissiveIntensity: N ? .7 : .06 }),
    branco: P({ vertexColors: true, roughness: .38, metalness: .04, envMapIntensity: N ? .7 : .55, emissive: N ? '#8fb2ff' : '#ffffff', emissiveIntensity: N ? .06 : .16 }),
    tinta: P({ vertexColors: true, roughness: .8, metalness: 0, envMapIntensity: .45 }),
    metal: P({ vertexColors: true, roughness: .22, metalness: .95, envMapIntensity: 1.2 }),
    pintura: new THREE.MeshPhysicalMaterial({ envMap: env, vertexColors: true, roughness: .38, metalness: .55, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.1 }),   // tinta de carro com verniz
    pedra: P({ map: pedra, normalMap: pedraN, normalScale: new THREE.Vector2(.7, .7), roughnessMap: pedraR, color: '#e4e2dc', roughness: .68, metalness: .05, envMapIntensity: .5 }),
    asfalto: P({ map: asfalto, normalMap: asfN, normalScale: new THREE.Vector2(.6, .6), roughness: .85, envMapIntensity: .3 }),
    grama: P({ map: grama, roughness: 1, envMapIntensity: .25 }),
    folha: P({ vertexColors: true, roughness: .85, envMapIntensity: .35 }),
    agua: P({ color: N ? '#0f4f86' : '#1697b8', metalness: .55, roughness: .06, normalMap: onda, normalScale: new THREE.Vector2(.5, .5), envMapIntensity: 1.2 }),
    aguaEscura: P({ color: '#0a1522', metalness: .85, roughness: .05, envMapIntensity: 1.1 }),
    claraboia: P({ vertexColors: true, metalness: .55, roughness: .08, envMapIntensity: 1.3, emissive: '#3fd9cf', emissiveIntensity: N ? .75 : .12, side: THREE.DoubleSide }),
    vidroClaro: P({ color: '#cfeeff', metalness: .3, roughness: .05, transparent: true, opacity: .26, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.4 }),
    luz: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, color: N ? '#ffffff' : '#d8dde4' }),
    luzSala: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
    holo: new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }),
  };
}
export { tela, tex };
