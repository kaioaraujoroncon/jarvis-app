// Relógios e estoque do mundo pessoal (KRBC).
// Gavetas com as peças que o Kaio compra e vende: o que está em estoque, o que falta anunciar,
// fotografar e enviar. Dois gerentes veem a mesma lista filtrada: Jubileu (relógios, o agente que já existe no mundo pessoal) e Almox (roupas e peças).
// Os dados ficam no aparelho (localStorage) e, quando USAR_BANCO estiver ligado, também na tabela krbc_itens do Supabase
// (migração em supabase/migrations/2026-12-28_krbc_relogios_estoque.sql). O banco só é usado depois de aplicada a migração.
const USAR_BANCO = false;

const KEY = 'krbc.relogios.v1';
export const GERENTES = {
  relogios: { id: 'jubileu', nome: 'Jubileu', emo: '⌚', papel: 'Gerente de relógios (o Jubileu da equipe)', tipos: ['relogio'] },
  estoque:  { id: 'almox',  nome: 'Almox',  emo: '📦', papel: 'Gerente de estoque · roupas e peças', tipos: ['roupa', 'peca'] },
};
const TIPOS = { relogio: 'Relógio', roupa: 'Roupa', peca: 'Peça' };
const VISTAS = [['tarefas', 'Tarefas'], ['gavetas', 'Gavetas'], ['estoque', 'Estoque'], ['anunciar', 'Anunciar'], ['fotografar', 'Fotografar'], ['enviar', 'Enviar'], ['nova', '+ Nova']];

let deps = null;     // { openSheet, esc, toast, getSb }
let banco = false;   // true quando USAR_BANCO e o cliente Supabase estão prontos
let gerente = null;  // null (tudo) | 'relogios' | 'estoque'
let vista = 'gavetas';
let confirmarRemover = null;

function carregar() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
function salvar(lista) {
  try { localStorage.setItem(KEY, JSON.stringify(lista)); } catch (e) { deps.toast('Não salvou neste aparelho'); }
  if (banco && lista.length) deps.getSb().from('krbc_itens').upsert(lista.map(paraLinha), { onConflict: 'id' }).then(r => { if (r.error) deps.toast('Banco: ' + r.error.message); });
}
function paraLinha(i) {
  const { id, tipo, nome, marca, gaveta, custo, venda, enviar_para, anunciado, fotografado, enviado, vendido, criado_em } = i;
  return { id, tipo, nome, marca: marca || '', gaveta: gaveta || '', custo, venda, enviar_para: enviar_para || '', anunciado: !!anunciado, fotografado: !!fotografado, enviado: !!enviado, vendido: !!vendido, criado_em: criado_em || new Date().toISOString() };
}
function deLinha(r) { return { ...r, custo: r.custo == null ? null : Number(r.custo), venda: r.venda == null ? null : Number(r.venda), criado_em: r.criado_em }; }
let itens = carregar();

// Lê do banco. Se o banco estiver vazio e houver peças neste aparelho, sobe essas peças (importação única).
async function carregarDoBanco() {
  const r = await deps.getSb().from('krbc_itens').select('*').order('criado_em');
  if (r.error) { deps.toast('Banco: ' + r.error.message); return; }
  if (r.data.length) { itens = r.data.map(deLinha); localStorage.setItem(KEY, JSON.stringify(itens)); desenhar(); }
  else if (itens.length) { salvar(itens); }
}

// Ligue uma vez, no arranque: recebe as funções de tela do src.js.
export function iniciarRelogios(d) {
  deps = d;
  // O cliente do Supabase é criado depois desta chamada no src.js: só lê o banco depois que o script terminou.
  if (USAR_BANCO) setTimeout(() => { banco = !!deps.getSb(); if (banco) carregarDoBanco(); }, 0);
  // Ações da própria aba. O listener fica no contêiner da folha, que sobrevive às trocas de conteúdo.
  document.getElementById('sc').addEventListener('click', onClick);
  // Gancho para as salas 3D: o botão dentro de cada sala chama estas funções.
  window.KRBC_ABRIR = Object.assign(window.KRBC_ABRIR || {}, { relogios: () => abrirRelogios('relogios'), estoque: () => abrirRelogios('estoque') });
}

// Botões que entram na aba Equipe do mundo pessoal.
export function botoesRelogios() {
  return `<div class="row"><button class="btn" data-rel="abrir" data-g="relogios">⌚ Jubileu · relógios</button><button class="btn ghost" data-rel="abrir" data-g="estoque">📦 Almox · estoque</button></div>`;
}

export function abrirRelogios(g = null) {
  gerente = g; vista = g ? 'tarefas' : 'gavetas'; confirmarRemover = null; desenhar();
}

function base() { return gerente ? itens.filter(i => GERENTES[gerente].tipos.includes(i.tipo)) : itens; }
const vivos = l => l.filter(i => !i.vendido);

function desenhar() {
  const { esc } = deps;
  const todos = vivos(base());
  const cont = {
    estoque: todos.length,
    anunciar: todos.filter(i => !i.anunciado).length,
    fotografar: todos.filter(i => !i.fotografado).length,
    enviar: todos.filter(i => i.enviar_para && !i.enviado).length,
  };
  const titulo = gerente ? `${GERENTES[gerente].emo} ${GERENTES[gerente].nome}` : '⌚ Relógios e estoque';
  const sub = gerente ? GERENTES[gerente].papel : 'KRBC · gavetas, anúncios, fotos e envios';
  const abas = VISTAS.map(([k, n]) => `<button class="btn${vista === k ? '' : ' ghost'}" data-rel="vista" data-v="${k}">${n}${cont[k] !== undefined ? ' · ' + cont[k] : ''}</button>`).join('');
  deps.openSheet(`<h2>${esc(titulo)}</h2><div class="sub">${esc(sub)}</div><div class="row">${abas}</div>${corpo(todos)}`);
}

function corpo(todos) {
  if (vista === 'nova') return formNova();
  const { esc } = deps;
  if (vista === 'tarefas') return tarefasDoGerente(todos);
  let lista = todos;
  if (vista === 'anunciar') lista = todos.filter(i => !i.anunciado);
  if (vista === 'fotografar') lista = todos.filter(i => !i.fotografado);
  if (vista === 'enviar') lista = todos.filter(i => i.enviar_para && !i.enviado);
  if (!lista.length) return `<div class="note">${vista === 'gavetas' || vista === 'estoque' ? 'Nenhuma peça ainda. Toque em + Nova.' : 'Nada aqui. Bom trabalho.'}</div>`;
  if (vista === 'gavetas') {
    const grupos = {};
    lista.forEach(i => { const g = (i.gaveta || 'Sem gaveta').trim() || 'Sem gaveta'; (grupos[g] = grupos[g] || []).push(i); });
    return Object.keys(grupos).sort((a, b) => a.localeCompare(b, 'pt-BR')).map(g =>
      `<div class="sub" style="margin:14px 0 0;font-weight:800;color:var(--ink)">🗄️ ${esc(g)} · ${grupos[g].length}</div>` + grupos[g].map(linha).join('')).join('');
  }
  return lista.map(linha).join('');
}

// Tarefas do gerente: uma por pendência. "Feito" marca a etapa no próprio item.
function tarefasDoGerente(todos) {
  const { esc } = deps;
  const t = [];
  todos.forEach(i => {
    if (!i.anunciado) t.push([i, 'anunciado', 'Anunciar ' + i.nome, 'wa']);
    if (!i.fotografado) t.push([i, 'foto', 'Fotografar ' + i.nome, 'wa']);
    if (i.enviar_para && !i.enviado) t.push([i, 'enviado', 'Enviar ' + i.nome + ' para ' + i.enviar_para, 'la']);
  });
  if (!t.length) return `<div class="note">Nada pendente. ${gerente ? GERENTES[gerente].nome + ' não tem tarefas abertas.' : ''}</div>`;
  return t.map(([i, a, txt, st]) => `<div class="task"><span class="d" style="background:var(--${st === 'la' ? 'la' : 'wa'})"></span><div class="n">${esc(txt)}<small>${esc(TIPOS[i.tipo] || i.tipo)} · gaveta ${esc(i.gaveta || '—')}</small></div><button class="btn" data-rel="acao" data-a="${a}" data-id="${i.id}">Feito</button></div>`).join('');
}

function linha(i) {
  const { esc } = deps;
  const pendencias = [!i.anunciado && 'falta anunciar', !i.fotografado && 'falta foto', i.enviar_para && !i.enviado && 'enviar para ' + i.enviar_para].filter(Boolean);
  const cor = pendencias.length ? 'var(--wa)' : 'var(--ok)';
  const dados = [TIPOS[i.tipo] || i.tipo, i.marca, i.gaveta && 'gaveta ' + i.gaveta, i.venda && 'R$ ' + i.venda].filter(Boolean).join(' · ');
  const btn = (a, on, rot) => `<button class="btn${on ? '' : ' ghost'}" data-rel="acao" data-a="${a}" data-id="${i.id}">${rot}</button>`;
  const remover = confirmarRemover === i.id ? `<button class="btn" data-rel="acao" data-a="remover" data-id="${i.id}">Toque de novo para apagar</button>` : `<button class="btn ghost" data-rel="acao" data-a="remover" data-id="${i.id}">Apagar</button>`;
  return `<div class="task"><span class="d" style="background:${cor}"></span><div class="n">${esc(i.nome)}<small>${esc(dados)}${pendencias.length ? ' · ' + esc(pendencias.join(', ')) : ' · em dia'}</small>
    <div class="row" style="margin-top:6px">${btn('anunciado', i.anunciado, i.anunciado ? '✓ Anunciado' : 'Anunciar')}${btn('foto', i.fotografado, i.fotografado ? '✓ Foto' : 'Fotografar')}${btn('enviado', i.enviado, i.enviado ? '✓ Enviado' : 'Enviado')}${btn('vendido', false, 'Vendido')}${remover}</div></div></div>`;
}

function formNova() {
  const campo = (id, rotulo, extra = '') => `<label class="note" style="display:block;margin-top:8px">${rotulo}<input id="${id}" ${extra} style="display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:10px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.06);color:var(--ink);font:600 14px inherit;font-family:inherit"></label>`;
  return `${campo('r_nome', 'Nome da peça')}
    <label class="note" style="display:block;margin-top:8px">Tipo<select id="r_tipo" style="display:block;width:100%;margin-top:4px;padding:10px;border-radius:12px;border:1px solid var(--line);background:#1e293b;color:var(--ink);font:600 14px inherit;font-family:inherit">${Object.keys(TIPOS).filter(t => !gerente || GERENTES[gerente].tipos.includes(t)).map(t => `<option value="${t}">${TIPOS[t]}</option>`).join('')}</select></label>
    ${campo('r_marca', 'Marca / modelo')}${campo('r_gaveta', 'Gaveta (ex.: G1, Gaveta azul)')}${campo('r_custo', 'Quanto paguei (R$)', 'inputmode="decimal"')}${campo('r_venda', 'Preço de venda (R$)', 'inputmode="decimal"')}${campo('r_enviar', 'Enviar para (opcional)')}
    <div class="row"><button class="btn" data-rel="salvar">Guardar na gaveta</button><button class="btn ghost" data-rel="vista" data-v="gavetas">Voltar</button></div>
    <div class="note">Os dados ficam neste aparelho por enquanto.</div>`;
}

function onClick(e) {
  const t = e.target.closest('[data-rel]');
  if (!t) return;
  const acao = t.dataset.rel;
  if (acao === 'abrir') return abrirRelogios(t.dataset.g);
  if (acao === 'vista') { vista = t.dataset.v; confirmarRemover = null; return desenhar(); }
  if (acao === 'salvar') return salvarNova();
  if (acao === 'acao') return agir(t.dataset.a, t.dataset.id);
}

function agir(a, id) {
  const i = itens.find(x => x.id === id);
  if (!i) return;
  if (a === 'anunciado') i.anunciado = !i.anunciado;
  if (a === 'foto') i.fotografado = !i.fotografado;
  if (a === 'enviado') i.enviado = !i.enviado;
  if (a === 'vendido') { i.vendido = true; deps.toast('Vendido: ' + i.nome); }
  if (a === 'remover') {
    if (confirmarRemover !== id) { confirmarRemover = id; return desenhar(); }
    itens = itens.filter(x => x.id !== id); confirmarRemover = null;
    if (banco) deps.getSb().from('krbc_itens').delete().eq('id', id).then(r => { if (r.error) deps.toast('Banco: ' + r.error.message); });
  }
  salvar(itens); desenhar();
}

function salvarNova() {
  const v = id => (document.getElementById(id)?.value || '').trim();
  const nome = v('r_nome');
  if (!nome) { deps.toast('Dê um nome à peça'); return; }
  const num = s => { const n = parseFloat(s.replace(',', '.')); return Number.isFinite(n) ? n : null; };
  itens.push({
    id: 'i' + Date.now().toString(36), tipo: v('r_tipo') || 'relogio', nome, marca: v('r_marca'), gaveta: v('r_gaveta'),
    custo: num(v('r_custo')), venda: num(v('r_venda')), enviar_para: v('r_enviar'),
    anunciado: false, fotografado: false, enviado: false, vendido: false, criado_em: new Date().toISOString(),
  });
  salvar(itens);
  deps.toast('Guardado na gaveta');
  vista = 'gavetas'; desenhar();
}
