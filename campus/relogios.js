// Relógios e estoque do mundo pessoal (KRBC).
// Gavetas com as peças que o Kaio compra e vende: o que está em estoque, o que falta anunciar,
// fotografar e enviar. Dois gerentes veem a mesma lista filtrada: Jubileu (relógios, o agente que já existe no mundo pessoal) e Almox (roupas e peças).
// Por enquanto os dados ficam neste aparelho (localStorage). Persistir no Supabase fica para depois, com migração aprovada.

const KEY = 'krbc.relogios.v1';
export const GERENTES = {
  relogios: { id: 'jubileu', nome: 'Jubileu', emo: '⌚', papel: 'Gerente de relógios (o Jubileu da equipe)', tipos: ['relogio'] },
  estoque:  { id: 'almox',  nome: 'Almox',  emo: '📦', papel: 'Gerente de estoque · roupas e peças', tipos: ['roupa', 'peca'] },
};
const TIPOS = { relogio: 'Relógio', roupa: 'Roupa', peca: 'Peça' };
const VISTAS = [['gavetas', 'Gavetas'], ['estoque', 'Estoque'], ['anunciar', 'Anunciar'], ['fotografar', 'Fotografar'], ['enviar', 'Enviar'], ['nova', '+ Nova']];

let deps = null;     // { openSheet, esc, toast }
let gerente = null;  // null (tudo) | 'relogios' | 'estoque'
let vista = 'gavetas';
let confirmarRemover = null;

function carregar() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
function salvar(lista) { try { localStorage.setItem(KEY, JSON.stringify(lista)); } catch (e) { deps.toast('Não salvou neste aparelho'); } }
let itens = carregar();

// Ligue uma vez, no arranque: recebe as funções de tela do src.js.
export function iniciarRelogios(d) {
  deps = d;
  // Ações da própria aba. O listener fica no contêiner da folha, que sobrevive às trocas de conteúdo.
  document.getElementById('sc').addEventListener('click', onClick);
}

// Botões que entram na aba Equipe do mundo pessoal.
export function botoesRelogios() {
  return `<div class="row"><button class="btn" data-rel="abrir" data-g="relogios">⌚ Jubileu · relógios</button><button class="btn ghost" data-rel="abrir" data-g="estoque">📦 Almox · estoque</button></div>`;
}

export function abrirRelogios(g = null) {
  gerente = g; vista = 'gavetas'; confirmarRemover = null; desenhar();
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
    <label class="note" style="display:block;margin-top:8px">Tipo<select id="r_tipo" style="display:block;width:100%;margin-top:4px;padding:10px;border-radius:12px;border:1px solid var(--line);background:#1e293b;color:var(--ink);font:600 14px inherit;font-family:inherit"><option value="relogio">Relógio</option><option value="roupa">Roupa</option><option value="peca">Peça</option></select></label>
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
