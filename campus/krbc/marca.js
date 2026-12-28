// KRBC · a logo no mundo 3D.
import * as THREE from 'three';
export const PRETO = '#0e0e10', OFF = '#f2efe8';
// TROCAR A LOGO: é só aqui. Estes arquivos (SVG ou PNG com fundo transparente, em campus/) aparecem nas torres, na sala do
// Kaio, nas bandeiras, no totem da praça e na abertura do mundo. Qualquer proporção serve: o desenho é encaixado sem esticar.
export const LOGO = {
  simbolo: 'krbc_simbolo_claro.svg',        // só o símbolo, claro, para fundo escuro: torres, sala do Kaio e bandeiras
  vertical: 'krbc_vertical_claro.svg',      // símbolo e nome, claro: abertura do mundo
  horizontal: 'krbc_horizontal_escuro.svg', // símbolo e nome lado a lado, escuro, para fundo claro: totem da praça
};
const q = Math.PI / 2;
export function encaixa(g, img, x, y, w, h) { const iw = img.naturalWidth || w, ih = img.naturalHeight || h, k = Math.min(w / iw, h / ih); g.drawImage(img, x + (w - iw * k) / 2, y + (h - ih * k) / 2, iw * k, ih * k); }
// placa quadrada de cantos redondos preta com a logo clara
export function placa(lado, { env = null, prof = .18 } = {}) {
  const o = new THREE.Group(), r = lado * .06, m = lado / 2, s = new THREE.Shape(); s.moveTo(-m + r, -m); s.lineTo(m - r, -m); s.absarc(m - r, -m + r, r, -q, 0); s.lineTo(m, m - r); s.absarc(m - r, m - r, r, 0, q); s.lineTo(-m + r, m); s.absarc(-m + r, m - r, r, q, Math.PI); s.lineTo(-m, -m + r); s.absarc(-m + r, -m + r, r, Math.PI, 3 * q);
  const f = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: false, curveSegments: 6 }), new THREE.MeshStandardMaterial({ color: PRETO, roughness: .45, envMap: env, envMapIntensity: .25 })), l = imagem(LOGO.simbolo, lado * .7, lado * .7, 768);
  l.position.z = prof + .03; f.castShadow = true; for (const x of [f, l]) { x.raycast = () => {}; o.add(x); } return o;
}
// desenho plano (SVG) sobre uma tela 3D, para a versão com o nome da empresa
export function imagem(arq, w, h, px = 1024) {
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * h / w); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const i = new Image(); i.onload = () => { encaixa(c.getContext('2d'), i, 0, 0, c.width, c.height); t.needsUpdate = true; }; i.src = arq;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.raycast = () => {}; return m;
}
