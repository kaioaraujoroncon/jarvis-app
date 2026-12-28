// KRBC · a logo no mundo 3D.
import * as THREE from 'three';
// TROCAR A LOGO: é só aqui. Vale nas torres, na sala do Kaio, nas bandeiras, na placa da praça e na abertura do mundo.
// Aceita SVG ou PNG com fundo transparente, em campus/. Qualquer proporção serve: o desenho é encaixado sem esticar.
// Kaio escolheu a versão de fundo branco, só com as letras, sem o nome da empresa (28/12/2026).
export const LOGO = { arq: 'krbc_simbolo_escuro.svg', fundo: '#ffffff' };
const q = Math.PI / 2;
export function encaixa(g, img, x, y, w, h) { const iw = img.naturalWidth || w, ih = img.naturalHeight || h, k = Math.min(w / iw, h / ih); g.drawImage(img, x + (w - iw * k) / 2, y + (h - ih * k) / 2, iw * k, ih * k); }
// placa quadrada de cantos redondos, com luz própria suave para a logo ler bem à noite
export function placa(lado, { env = null, prof = .18 } = {}) {
  const o = new THREE.Group(), r = lado * .06, m = lado / 2, s = new THREE.Shape(); s.moveTo(-m + r, -m); s.lineTo(m - r, -m); s.absarc(m - r, -m + r, r, -q, 0); s.lineTo(m, m - r); s.absarc(m - r, m - r, r, 0, q); s.lineTo(-m + r, m); s.absarc(-m + r, m - r, r, q, Math.PI); s.lineTo(-m, -m + r); s.absarc(-m + r, -m + r, r, Math.PI, 3 * q);
  const f = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: false, curveSegments: 6 }), new THREE.MeshStandardMaterial({ color: LOGO.fundo, roughness: .45, envMap: env, envMapIntensity: .25, emissive: LOGO.fundo, emissiveIntensity: .3 })), l = imagem(LOGO.arq, lado * .7, lado * .7, 768);
  l.position.z = prof + .03; f.castShadow = true; for (const x of [f, l]) { x.raycast = () => {}; o.add(x); } return o;
}
// desenho plano (SVG) sobre uma tela 3D
export function imagem(arq, w, h, px = 1024) {
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * h / w); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const i = new Image(); i.onload = () => { encaixa(c.getContext('2d'), i, 0, 0, c.width, c.height); t.needsUpdate = true; }; i.src = arq;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.raycast = () => {}; return m;
}
