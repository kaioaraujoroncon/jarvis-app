// KRBC · o mundo pessoal vivo: monta o complexo, abre as salas, põe cada agente no seu lugar e cuida da quadra.
// O src.js só entrega as peças do jogo (câmera, bonecos, folha de painel) e chama os ganchos daqui.
import * as THREE from 'three';
import { SALAS, ROTULOS, PONTOS, QUADRA, HELIPONTO, LOTE, TOTEM, ocupado, livre, caminho, naSala } from './planta.js';
import { montarPredio } from './predio.js';
import { placa, imagem, OFF, LOGO } from './marca.js';
import { montarSala, postosDe } from './salas.js';
import { criaBoneco, anima, materiaisBoneco } from './boneco.js';
import { bandeiras } from './tecido.js';
import { criarClima } from './clima.js';

const ACOES = () => (window.KRBC_ABRIR = window.KRBC_ABRIR || {});   // outras telas registram aqui: KRBC_ABRIR.metas = () => ...

export function criarKRBC(d) {
  const { renderer, scene, world, camera, controls, flyTo, noite, mobile, labelsEl, clickables, sun, hemi } = d;
  const g = new THREE.Group(); g.visible = false; world.add(g);
  let K = null, clima = null, band = null, sala = null, T = 0, telas = 0, ativo = false; const abertas = {}, alvos = {};
  const solo = new THREE.Mesh(new THREE.CircleGeometry(91.6, 72).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#5fae45' })); solo.position.y = .012; solo.receiveShadow = true; solo.userData.ground = true; g.add(solo); clickables.push(solo);
  { const p = solo.geometry.attributes.position, u = solo.geometry.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), p.getZ(i)); }

  function montar() {
    if (K) return; K = montarPredio({ renderer, noite, mobile }); g.add(K.g); solo.material = K.mats.grama;
    for (const e of K.emblemas) { const p = placa(e.lado, { env: K.env }); p.position.set(e.x, e.y, e.z); p.rotation.y = e.ry; g.add(p); }   // logo nas torres
    { const [x, z] = TOTEM, o = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.95, .5), new THREE.MeshStandardMaterial({ color: OFF, roughness: .5, envMap: K.env, envMapIntensity: .4, emissive: OFF, emissiveIntensity: noite ? .35 : 0 })), im = imagem(LOGO.horizontal, 5.9, 5.9 * 112 / 399); b.castShadow = true; b.raycast = () => {}; b.position.y = 1.2; im.position.set(0, 1.2, .26); o.add(b, im); o.position.set(x, .1, z); g.add(o); }   // totem da praça
    band = bandeiras(K.env); g.add(band.g); materiaisBoneco(K.env); clima = criarClima({ ...d, mats: K.mats, grupo: g }); clima.camadas(g); if (leve) clima.leve(true);
    // alvos invisíveis de toque: um por sala, e a torre
    const inv = new THREE.MeshBasicMaterial({ visible: false }); for (const [k, s] of Object.entries(SALAS)) { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(s.g.pts.map(p => new THREE.Vector2(p[0], -p[1]))), { depth: s.alt + .7, bevelEnabled: false }).rotateX(-Math.PI / 2), inv); m.userData.krbcSala = k; g.add(m); clickables.push(m); alvos[k] = m; }
    const t = new THREE.Mesh(new THREE.CylinderGeometry(19, 19, 40, 12).translate(0, 20, 0), inv); t.userData.krbcTorre = true; g.add(t); clickables.push(t);
    if (d.mar) { d.mar.material.envMap = K.env; d.mar.material.roughness = .16; d.mar.material.metalness = .45; d.mar.material.needsUpdate = true; }
  }

  /* ---- luz do mundo pessoal (a da Prosperi volta como estava) ---- */
  const corMar = d.mar?.material.color.clone(); const orig = { s: sun.intensity, sc: sun.color.clone(), h: hemi.intensity };
  function luz(on) { if (on && noite) { d.mar?.material.color.set('#0a3157'); sun.intensity = 1.15; sun.color.set('#b7c7ff'); hemi.intensity = 1; } else { if (corMar) d.mar.material.color.copy(corMar); sun.intensity = orig.s; sun.color.copy(orig.sc); hemi.intensity = orig.h; } }

  /* ---- câmera ---- */
  const retrato = () => innerWidth < innerHeight;
  const vistaGeral = (t = 1.4) => retrato() ? flyTo(new THREE.Vector3(6, 138, 196), new THREE.Vector3(4, 0, 16), t) : flyTo(new THREE.Vector3(4, 88, 158), new THREE.Vector3(4, 9, 15), t);
  const vistaQuadra = () => { const [x, z] = QUADRA.c; flyTo(new THREE.Vector3(x - 7, retrato() ? 34 : 17, z + (retrato() ? 34 : 25)), new THREE.Vector3(x, 0, z), 1.2); };
  // escritório do Kaio: câmera mais baixa, com a parede de telas logo abaixo dos botões do topo
  function vistaKaio() { const { g: G } = SALAS.kaio, a = G.eixo(0), t = G.dir(0), q = retrato(), x = q ? 22 : 18.5, y = q ? 27 : 13, alto = q ? .3 : .5, h = Math.tan(camera.fov * Math.PI / 360), inc = Math.atan((y - 4.9) / (x + 8)) + Math.atan(h * alto), D = 24; flyTo(new THREE.Vector3(a[0] + t[0] * x, y, a[1] + t[1] * x), new THREE.Vector3(a[0] + t[0] * (x - Math.cos(inc) * D), y - Math.sin(inc) * D, a[1] + t[1] * (x - Math.cos(inc) * D)), 1.3); }
  function vistaSala(k) { if (k === 'kaio') return vistaKaio(); const s = SALAS[k], a = s.g.eixo(.2), t = s.g.dir(.2), e = s.R / 8.2, D = (retrato() ? 19 : 17.5) * e, H = (retrato() ? 29 : 17.5) * e, f = retrato() ? 1.5 : 3.6; flyTo(new THREE.Vector3(a[0] + t[0] * D, H, a[1] + t[1] * D), new THREE.Vector3(a[0] - t[0] * f * e, .6, a[1] - t[1] * f * e), 1.3); }

  /* ---- salas ---- */
  const barra = document.createElement('div'); barra.id = 'krbcBar'; barra.className = 'hud glass'; barra.style.display = 'none'; document.body.appendChild(barra);
  const chips = document.createElement('div'); chips.id = 'krbcChips'; chips.className = 'glass'; chips.style.display = 'none'; (document.getElementById('floors') || document.body).after(chips);
  const LUGARES = [['geral', '🏙️ Campus'], ['kaio', '👑 Kaio'], ['jarvis', '🤖 Jarvis'], ['metas', '🎯 Metas'], ['relogios', '⌚ Relógios'], ['estoque', '📦 Estoque'], ['garagem', '🏎️ Garagem'], ['quadra', '🎾 Quadra']];
  for (const [k, n] of LUGARES) { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = n; b.onclick = () => { d.fecharFolha(); if (k === 'geral') { sair(); d.soltar(); vistaGeral(1.2); } else if (k === 'quadra') { sair(); d.soltar(); const P = d.player(), p = noMundo(-15, 5); d.levanta(P); P.path = []; P.state = 'idle'; P.x = p.x; P.z = p.z; vistaQuadra(); } else entrar(k); marca(k); }; chips.appendChild(b); }
  const marca = k => chips.querySelectorAll('button').forEach(b => { const on = b.dataset.k === k; b.classList.toggle('on', on); if (on) chips.scrollTo?.({ left: b.offsetLeft - chips.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); });
  const acao = k => ACOES()[k] || d.acoes[k];
  function mostra(k) { if (!abertas[k]) { abertas[k] = montarSala(k, { mats: K.mats, env: K.env }); g.add(abertas[k].g); clima.camadas(abertas[k].g); } abertas[k].g.visible = true; K.salas[k].casca.visible = false; alvos[k].visible = false; }
  function esconde(k) { if (abertas[k]) abertas[k].g.visible = false; K.salas[k].casca.visible = true; alvos[k].visible = true; }
  function entrar(k) {
    if (!K || !SALAS[k]) return; if (sala === k) { vistaSala(k); return; } if (sala) esconde(sala);
    jogando = false; sala = k; mostra(k); d.soltar(); const s = SALAS[k], P = d.player(); d.levanta(P); P.path = []; P.state = 'idle'; P.x = s.dentro[0]; P.z = s.dentro[1]; P.m.g.rotation.y = Math.atan2(-s.nPorta[0], -s.nPorta[1]);
    barra.innerHTML = ''; const n = document.createElement('b'); n.textContent = `${s.emo} ${s.nome}`; barra.appendChild(n); const bt = (t, f, c) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.className = c || ''; b.onclick = f; barra.appendChild(b); };
    if (s.botao && acao(k)) bt(s.botao, () => acao(k)()); bt('Sair', () => { sair(); vistaGeral(1.2); marca('geral'); }, 'ghost'); barra.style.display = ''; marca(k); vistaSala(k); d.sombra(); telas = 0;
  }
  function sair() { if (!sala) return; const s = SALAS[sala], P = d.player(); esconde(sala); sala = null; P.path = []; P.state = 'idle'; P.x = s.fora[0]; P.z = s.fora[1]; barra.style.display = 'none'; d.sombra(); }
  window.addEventListener('krbc:metas', e => { window.KRBC_METAS = e.detail; abertas.metas?.atualiza?.(e.detail); telas = 0; });
  window.addEventListener('krbc:entrar', e => ativo && entrar(e.detail));

  /* ---- rótulos ---- */
  const rot = ROTULOS.map(([t, x, y, z, k]) => { const e = document.createElement('div'); e.className = 'room out' + (k ? ' ksala' : ''); e.textContent = t; if (k) { e.onclick = ev => { ev.stopPropagation(); entrar(k); }; } e.style.display = 'none'; labelsEl.appendChild(e); return { el: e, pos: new THREE.Vector3(x, y, z), k }; });
  // a torre tampa o rótulo? (cálculo simples contra um cilindro, no lugar de testar a malha inteira)
  function tampado(p) { const c = camera.position, dx = p.x - c.x, dz = p.z - c.z, A = dx * dx + dz * dz, b = c.x * dx + c.z * dz, q = b * b - A * (c.x * c.x + c.z * c.z - 16 * 16); if (q < 0) return false; const t = (-b - Math.sqrt(q)) / A; return t > 0 && t < .97 && c.y + (p.y - c.y) * t < 42; }

  /* ---- caminhos ---- */
  const emSala = p => { for (const k in SALAS) if (naSala(k, p.x, p.z, .1)) return k; return null; };
  const pt = (x, z) => ({ f: 0, o: true, x, z });
  function rota(a, b) { const ka = emSala(a), kb = emSala(b), fim = pt(b.x, b.z); if (ka && ka === kb) return [fim]; const out = []; let de = a; if (ka) { const s = SALAS[ka]; out.push(pt(...s.dentro), pt(...s.fora)); de = pt(...s.fora); } if (kb) { const s = SALAS[kb]; return [...out, ...caminho(de, pt(...s.fora)), pt(...s.dentro), fim]; } return [...out, ...caminho(de, b)]; }
  const altura = p => emSala(p) ? .22 : .1;
  const podeAndar = (x, z) => sala ? naSala(sala, x, z, .55) : livre(x, z);

  /* ---- personagens com esqueleto: vestem o boneco simples enquanto o mundo da KRBC está aberto ---- */
  const vestidos = new Map();
  function vestir(dt) {
    const L = d.agentes(), vivos = new Set(); for (const a of L) {
      if (!a.isPlayer && !a.pess) continue; vivos.add(a); let r = vestidos.get(a); if (r && r.m !== a.m) { r.b.solta(); vestidos.delete(a); r = null; } if (!a.m.g.visible) continue;
      if (!r) { const look = a.isPlayer || a.npc ? a.look || {} : d.lookDe(a), esporte = a === par; r = { m: a.m, b: criaBoneco({ ...look, curta: esporte, sapato: esporte ? '#f4f6fa' : look.sapato }, { terno: !!a.isPlayer }), x: a.x, z: a.z }; vestidos.set(a, r); a.m.g.add(r.b.raiz); a.m.body.visible = false; r.b.raiz.traverse(o => o.isMesh && o.layers.enable(2)); }
      if (a.racket && a.racket.parent !== r.b.O.maoD) { r.b.O.maoD.add(a.racket); a.racket.position.set(0, -.06, .02); a.racket.rotation.set(-.55, 0, 0); a.racket.scale.setScalar(1.15); }
      const vel = Math.hypot(a.x - r.x, a.z - r.z) / Math.max(dt, .001); r.x = a.x; r.z = a.z; const jogo = !!(a.casa?.tenis || a === par || a.isPlayer && jogando); anima(r.b, { v: vel > 14 ? 0 : vel, T, dt, tenis: jogo, bateu: jogo && a.m.arms[1].rotation.x <= -1.9, sentado: a.sit });
      if (a.sit) r.b.O.quadril.position.y += a.seat?.h || 0;
    }
    for (const [a, r] of vestidos) if (!vivos.has(a) || !L.includes(a)) { r.b.solta(); vestidos.delete(a); }
  }
  function despir() { for (const [a, r] of vestidos) { if (a.racket) { a.m.arms[1].add(a.racket); a.racket.position.set(0, -.62, .05); a.racket.rotation.set(.4, 0, 0); a.racket.scale.setScalar(1); } a.m.g.remove(r.b.raiz); a.m.body.visible = true; r.b.solta(); } vestidos.clear(); }

  /* ---- botão do clima ---- */
  const btClima = document.createElement('button'), painel = document.createElement('div'); btClima.id = 'krbcClima'; btClima.type = 'button'; btClima.className = 'hud glass'; btClima.setAttribute('aria-label', 'Clima e efeitos'); btClima.textContent = '☀️'; painel.id = 'krbcTempo'; painel.className = 'hud glass'; btClima.style.display = painel.style.display = 'none'; document.body.append(btClima, painel);
  const TEMPO = [['sol', '☀️', 'Sol'], ['chuva', '🌧️', 'Chuva'], ['nevoa', '🌫️', 'Névoa']]; let leve = false; try { leve = localStorage.getItem('krbc_leve') === '1'; } catch (e) { /* sem armazenamento */ }
  // o normal é sol. De vez em quando passa uma chuva sozinha: a cada 5 min de mundo aberto há 12% de chance, e ela dura cerca de 1 min
  let sorteio = 300, passa = 0;
  function mudaTempo(k) { clima.escolhe(k); btClima.textContent = TEMPO.find(t => t[0] === k)[1]; if (painel.style.display !== 'none') pintaTempo(); }
  function ceuVivo(dt) { if (passa > 0) { passa -= dt; if (passa <= 0) mudaTempo('sol'); return; } if (clima.alvo !== 'sol') return; sorteio -= dt; if (sorteio > 0) return; sorteio = 300; if (Math.random() < .12) { passa = 50 + Math.random() * 30; mudaTempo('chuva'); } }
  function pintaTempo() { painel.innerHTML = ''; for (const [k, e, n] of TEMPO) { const b = document.createElement('button'); b.type = 'button'; b.textContent = `${e} ${noite && k === 'sol' ? 'Limpo' : n}`; b.className = clima.alvo === k ? 'on' : ''; b.setAttribute('aria-pressed', clima.alvo === k); b.onclick = () => { passa = 0; sorteio = 300; mudaTempo(k); painel.style.display = 'none'; }; painel.appendChild(b); } const l = document.createElement('button'); l.type = 'button'; l.textContent = `⚡ Modo leve: ${leve ? 'ligado' : 'desligado'}`; l.className = 'leve'; l.setAttribute('aria-pressed', leve); l.onclick = () => { leve = !leve; clima.leve(leve); try { localStorage.setItem('krbc_leve', leve ? '1' : '0'); } catch (e) { /* sem armazenamento */ } pintaTempo(); }; painel.appendChild(l); }
  btClima.onclick = () => { if (painel.style.display === 'none') { pintaTempo(); painel.style.display = ''; } else painel.style.display = 'none'; };

  /* ---- agentes: cada um no seu posto ---- */
  const usados = {};
  function posto(b) {
    if (b.sala === 'tenis') return { tenis: true };
    const k = Object.keys(SALAS).find(k => SALAS[k].bots.includes(b.sala));
    if (k) { const L = postosDe(k), i = (usados[k] = (usados[k] || 0) + 1) - 1, p = L[i % L.length]; return { x: p.x + (i >= L.length ? 1.1 : 0), z: p.z, k }; }
    if (b.sala === 'operacoes') return { x: HELIPONTO[0] + 11.2, z: HELIPONTO[1] + 3 };
    if (b.sala === 'financeiro') return { x: 9, z: 20.8 };
    const i = usados.livre = (usados.livre || 0) + 1, a = 1 + i * .5; return { x: Math.cos(a) * 21.5, z: Math.sin(a) * 21.5 };
  }
  const zeraPostos = () => { for (const k in usados) delete usados[k]; };
  function vive(a) {   // chamado quando o agente está parado e o tempo acabou
    const fim = () => { a.state = 'idle'; a.timer = 14 + Math.random() * 26; }; const c = a.casa;
    if (a.passeando) { a.passeando = false; a.path = rota(a, c); } else if (sala && c.k === sala) { a.timer = 10; return; } else if (Math.random() < .3) { const p = PONTOS[Math.floor(Math.random() * PONTOS.length)]; a.passeando = true; a.path = rota(a, { x: p[0] + (Math.random() - .5) * 2, z: p[1] + (Math.random() - .5) * 2 }); } else { a.timer = 12 + Math.random() * 15; a.m.g.rotation.y += (Math.random() - .5) * 1.4; return; }
    a.then = fim; a.state = 'walk';
  }

  /* ---- quadra: Federer treina com um parceiro; o Kaio pode entrar no lugar dele ---- */
  let jogando = false, par = null, bola = null; const pl = [0, 0], tb = { t: 0, dir: 1, v0: 0, v1: 0 };
  const noMundo = (u, v) => { const c = Math.cos(QUADRA.ang), s = Math.sin(QUADRA.ang); return { x: QUADRA.c[0] + u * c - v * s, z: QUADRA.c[1] + u * s + v * c }; };
  const naQuadra = p => { const dx = p.x - QUADRA.c[0], dz = p.z - QUADRA.c[1], c = Math.cos(QUADRA.ang), s = Math.sin(QUADRA.ang); return { u: dx * c + dz * s, v: -dx * s + dz * c }; };
  const rotQ = rot.find(r => /Quadra/.test(r.el.textContent));
  function tenis(dt) {
    if (!par) { const p = noMundo(-11, 0); par = d.spawn({ npc: true, pess: true, o: true, f: 0, x: p.x, z: p.z, speed: 4.4, look: { shirt: '#ffffff', pants: '#1d4ed8', skin: '#e0ac69', hair: '#1c1917' } }); d.racket(par, '#e3423b'); bola = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), new THREE.MeshBasicMaterial({ color: '#e6ff4a', toneMapped: false })); g.add(bola); }
    const F = d.bots().find(b => b.casa?.tenis), P = d.player(); tb.t += dt / (jogando ? 1.8 : 1.45);
    if (tb.t >= 1) { if (jogando && tb.dir < 0) { const q = naQuadra(P); if (Math.abs(q.v - tb.v1) < 2.3 && q.u < -1 && q.u > -17) P.m.arms[1].rotation.x = -2; else { pl[1]++; d.toast('Ponto do Federer'); tb.v1 = 0; } } else if (jogando && Math.random() < .2) { pl[0]++; d.toast('Ponto seu!'); } if (rotQ) rotQ.el.textContent = jogando ? `Tênis · Você ${pl[0]} x ${pl[1]}` : 'Quadra de tênis'; tb.t = 0; tb.dir *= -1; tb.v0 = tb.v1; tb.v1 = (Math.random() - .5) * 7; }
    const u = tb.dir * (-11 + 22 * tb.t), v = tb.v0 + (tb.v1 - tb.v0) * tb.t, b = noMundo(u, v); bola.position.set(b.x, .5 + Math.sin(tb.t * Math.PI) * 2.3, b.z);
    const joga = (p, lado) => { if (!p || p.state === 'walk' && !p.naBola && p !== par) return; const alvo = tb.dir === lado ? tb.v1 : 0, q = naQuadra(p), w = noMundo(lado * 11.3, alvo); if (Math.abs(alvo - q.v) > .25 || Math.abs(q.u - lado * 11.3) > .4) { p.state = 'walk'; p.naBola = true; p.path = [pt(w.x, w.z)]; } else { p.state = 'idle'; p.path = []; } p.m.g.rotation.y = (lado > 0 ? -Math.PI / 2 : Math.PI / 2) - QUADRA.ang; p.m.arms[1].rotation.x = tb.t > .84 && tb.dir === lado ? -2 : -.45; };
    joga(F, 1); if (jogando) { const w = noMundo(-14, -7.4); if (Math.hypot(par.x - w.x, par.z - w.z) > .4) { par.state = 'walk'; par.path = [pt(w.x, w.z)]; } else { par.state = 'idle'; par.path = []; } } else joga(par, -1);
    if (jogando) { const q = naQuadra(P); if (Math.abs(q.u) > 19 || Math.abs(q.v) > 10) paraTenis(); }
  }
  function paraTenis() { jogando = false; if (rotQ) rotQ.el.textContent = 'Quadra de tênis'; }
  const jogaTenis = () => { jogando = true; pl[0] = pl[1] = 0; const p = noMundo(-10.5, 0), P = d.player(); P.path = []; P.state = 'idle'; P.x = p.x; P.z = p.z; d.seguir(); d.toast('Ande até a bolinha para rebater'); };

  return {
    g, rota, altura, podeAndar, ocupado, entrar, sair, vistaGeral, LOTE,
    get sala() { return sala; }, get jogando() { return jogando; },
    preparaBots(l) { zeraPostos(); l.forEach(b => { b.casa = posto(b); b.pess = true; b.free = true; b.o = true; b.f = 0; const p = b.casa.tenis ? noMundo(11.3, 0) : b.casa; b.x = p.x; b.z = p.z; if (b.casa.tenis) { b.speed = 4.4; d.racket(b, '#a6cf4a'); } b.m.g.rotation.y = Math.random() * 6; b.timer = 8 + Math.random() * 20; }); },
    vive,
    visivel(a) { return a.npc || !a.casa || !a.casa.k || sala === a.casa.k || !emSala(a); },   // dentro de prédio fechado não precisa desenhar
    abrirMundo() { montar(); ativo = true; g.visible = true; luz(true); clima.abre(); clima.escolhe('sol', true); passa = 0; sorteio = 300; btClima.textContent = '☀️'; chips.style.display = ''; btClima.style.display = ''; marca('geral'); const P = d.player(); P.x = 12; P.z = 24; vistaGeral(); },
    fecharMundo() { if (sala) sair(); paraTenis(); ativo = false; g.visible = false; clima?.fecha(); luz(false); despir(); chips.style.display = 'none'; btClima.style.display = painel.style.display = 'none'; rot.forEach(r => r.el.style.display = 'none'); },
    toque(ud) { if (ud.krbcSala) { entrar(ud.krbcSala); return true; } if (ud.krbcTorre) { d.abrirEquipe(); return true; } return false; },
    acaoPerto(P) {
      if (jogando) return { t: 'Parar de jogar', fn: paraTenis };
      if (sala) { const s = SALAS[sala]; if (Math.hypot(P.x - s.dentro[0], P.z - s.dentro[1]) < 1.6 && P.manual) return { t: 'Sair da sala', fn: () => { sair(); marca('geral'); d.seguir(); } }; return null; }
      for (const [k, s] of Object.entries(SALAS)) if (Math.hypot(P.x - s.fora[0], P.z - s.fora[1]) < 3.2) return { t: 'Entrar · ' + s.nome, fn: () => entrar(k) };
      const q = naQuadra(P); if (Math.abs(q.u) < 17 && Math.abs(q.v) < 9) return { t: 'Jogar tênis', fn: jogaTenis }; return null;
    },
    passo(dt, place) { if (!ativo || !K) return; T += dt; K.passo(T); vestir(dt); band.passo(T, dt, { vento: 1 + clima.chuva * .5, molhado: clima.chuva }); if (sala) abertas[sala].passo?.(T); if (sala === 'kaio' && T > telas) { telas = T + 20; abertas.kaio.atualiza(d.dados?.()); } tenis(dt); ceuVivo(dt); clima.passo(T, dt, sala); const longe = camera.position.y > 16; rot.forEach(r => place(r.el, r.pos, !sala && (r.k || longe && !(retrato() && camera.position.y > 60)) && !tampado(r.pos))); },
    dbg: { info: () => renderer.info.render, abertas, SALAS, vestidos, get clima() { return clima; } },
  };
}
