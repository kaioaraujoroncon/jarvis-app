/* Jarvis · Sala de metas 2027 (aba "Metas" do app). Metas, problemas e soluções com prazo e progresso.
   Dados no Supabase (tabela public.metas, com RLS por dono). Usa a mesma sessão do app (storageKey 'jarvis.sb').
   Sem segredos: a chave é a publicável, a mesma que o app já usa. */
(function () {
  'use strict';
  var SBURL = 'https://qydpjcudcnirhybwlnhs.supabase.co';
  var SBKEY = 'sb_publishable_41C_vG_CaaYvwiNhyGb88A_yQgSwqC1';
  var AREAS = ['Pessoal', 'KRBC', 'Escola Prosperi'];
  var TIPOS = { meta: 'Meta', problema: 'Problema', solucao: 'Solução' };
  var cli = null, root = null, estilo = false;
  var estado = { lista: [], filtro: 'ativas', sessao: null, msg: '', ocupado: false, novo: false, confirmar: null };

  function cliente() {
    if (!cli && window.supabase) {
      try { cli = window.supabase.createClient(SBURL, SBKEY, { auth: { persistSession: true, storageKey: 'jarvis.sb' } }); } catch (e) { cli = null; }
    }
    return cli;
  }
  function p2(n) { return ('0' + n).slice(-2); }
  function hojeISO() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function diasAte(iso) {
    var a = iso.split('-'), b = hojeISO().split('-');
    return Math.round((Date.UTC(+a[0], +a[1] - 1, +a[2]) - Date.UTC(+b[0], +b[1] - 1, +b[2])) / 86400000);
  }
  function dataBR(iso) { var a = iso.split('-'); return a[2] + '/' + a[1] + '/' + a[0]; }
  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function botao(txt, cls, fn) { var b = el('button', cls, txt); b.type = 'button'; b.onclick = fn; return b; }

  function estilos() {
    if (estilo) return; estilo = true;
    var s = document.createElement('style');
    s.textContent = [
      '#v-metas{padding:6px 0 96px;color:#E8EDF5}',
      '.mt-topo{position:relative;border:1px solid rgba(96,165,250,.35);border-radius:16px;padding:16px 16px 14px;margin:0 0 12px;',
      'background:radial-gradient(circle at 80% 0%,rgba(212,167,44,.22),transparent 55%),radial-gradient(circle at 10% 100%,rgba(34,197,94,.18),transparent 60%),linear-gradient(160deg,#0f2440,#0a1220);',
      'box-shadow:0 0 28px rgba(59,130,246,.22) inset,0 0 18px rgba(59,130,246,.15)}',
      '.mt-topo h2{margin:0;font-size:20px;letter-spacing:.04em;color:#F4F7FB}',
      '.mt-topo p{margin:4px 0 0;font-size:13px;color:#A9B8CC}',
      '.mt-cont{display:inline-block;margin-top:10px;padding:5px 10px;border-radius:999px;font-weight:700;font-size:12.5px;',
      'color:#0a1220;background:linear-gradient(90deg,#D4A72C,#F5D77A,#C0C7D1)}',
      '.mt-linha{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}',
      '.mt-seg{flex:1;min-width:0;height:36px;border-radius:10px;border:1px solid #2B3648;background:#101826;color:#A9B8CC;font-weight:600;font-size:13px;font-family:inherit}',
      '.mt-seg.on{color:#0a1220;background:linear-gradient(90deg,#22C55E,#60A5FA);border-color:transparent}',
      '.mt-novo{width:100%;height:42px;border-radius:12px;border:1px solid rgba(212,167,44,.45);background:rgba(212,167,44,.12);color:#F5D77A;font-weight:700;font-size:14px;font-family:inherit;margin:0 0 10px}',
      '.mt-form{display:grid;gap:8px;border:1px solid #2B3648;border-radius:14px;padding:12px;margin:0 0 12px;background:#0d1522}',
      '.mt-form input,.mt-form select,.mt-form textarea{width:100%;box-sizing:border-box;background:#0a1220;color:#E8EDF5;border:1px solid #2B3648;border-radius:10px;padding:9px 10px;font-size:15px;font-family:inherit}',
      '.mt-form input[type=date]{color-scheme:dark}',
      '.mt-form .mt-dupla{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
      '.mt-salvar{height:42px;border:0;border-radius:12px;background:linear-gradient(90deg,#2563EB,#22C55E);color:#fff;font-weight:700;font-size:15px;font-family:inherit}',
      '.mt-card{border:1px solid #223047;border-left:4px solid #60A5FA;border-radius:14px;padding:12px;margin:0 0 10px;background:#0d1522}',
      '.mt-card.tipo-problema{border-left-color:#F87171}',
      '.mt-card.tipo-solucao{border-left-color:#22C55E}',
      '.mt-card.feita{opacity:.6;border-left-color:#D4A72C}',
      '.mt-meta{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:12px;color:#A9B8CC}',
      '.mt-chip{padding:2px 8px;border-radius:999px;border:1px solid #2B3648;color:#C9D6E8;font-weight:600}',
      '.mt-prazo.vencida{color:#F87171;font-weight:700}.mt-prazo.perto{color:#F5D77A;font-weight:700}',
      '.mt-titulo{margin:6px 0 4px;font-size:16px;font-weight:700;color:#F4F7FB;word-break:break-word}',
      '.mt-nota{margin:0 0 6px;font-size:13px;color:#8F9DB3;white-space:pre-wrap}',
      '.mt-barra{height:8px;border-radius:999px;background:#1B2536;overflow:hidden;margin:6px 0 8px}',
      '.mt-barra i{display:block;height:100%;background:linear-gradient(90deg,#2563EB,#22C55E,#D4A72C)}',
      '.mt-acoes{display:flex;gap:6px;flex-wrap:wrap}',
      '.mt-acoes button{height:32px;padding:0 10px;border-radius:9px;border:1px solid #2B3648;background:#101826;color:#D8E2F0;font-weight:600;font-size:13px;font-family:inherit}',
      '.mt-acoes button.ok{border-color:rgba(34,197,94,.5);color:#86EFAC}',
      '.mt-acoes button.perigo{border-color:rgba(248,113,113,.5);color:#FCA5A5}',
      '.mt-vazio,.mt-msg{font-size:13.5px;color:#8F9DB3;text-align:center;padding:14px 8px}',
      '.mt-msg.erro{color:#FCA5A5}'
    ].join('');
    document.head.appendChild(s);
  }

  function carregar() {
    var c = cliente(); if (!c) { estado.msg = 'Não consegui abrir o banco neste aparelho.'; return Promise.resolve(); }
    return c.auth.getSession().then(function (x) {
      estado.sessao = (x.data && x.data.session) || null;
      if (!estado.sessao) return null;
      return c.from('metas').select('*').order('prazo', { ascending: true }).then(function (r) {
        if (r.error) throw r.error;
        estado.lista = r.data || []; estado.msg = '';
        publicar();
      });
    }).catch(function (e) { estado.msg = 'Erro ao carregar: ' + (e && e.message ? e.message : 'tente de novo.'); });
  }

  function entrar() {
    var c = cliente(); if (!c) return;
    var email = window.prompt('Digite seu e-mail para entrar (o mesmo do app):');
    if (!email) return;
    estado.ocupado = true; estado.msg = 'Enviando código…'; render();
    c.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false } }).then(function (r) {
      if (r.error) throw r.error;
      var cod = window.prompt('Digite o código que chegou no seu e-mail');
      if (!cod) return null;
      return c.auth.verifyOtp({ email: email.trim(), token: cod.replace(/\s/g, ''), type: 'email' });
    }).then(function () { return carregar(); })
      .catch(function (e) { estado.msg = 'Não entrou: ' + (e && e.message ? e.message : 'tente de novo.'); })
      .then(function () { estado.ocupado = false; render(); });
  }

  function gravar(patch, id) {
    var c = cliente(); if (!c) return;
    estado.ocupado = true; render();
    patch.atualizado_em = new Date().toISOString();
    c.from('metas').update(patch).eq('id', id).then(function (r) {
      if (r.error) throw r.error;
      return carregar();
    }).catch(function (e) { estado.msg = 'Não salvou: ' + (e && e.message ? e.message : 'tente de novo.'); })
      .then(function () { estado.ocupado = false; render(); });
  }

  function criar(dados) {
    var c = cliente(); if (!c) return;
    estado.ocupado = true; render();
    c.from('metas').insert(dados).then(function (r) {
      if (r.error) throw r.error;
      estado.novo = false;
      return carregar();
    }).catch(function (e) { estado.msg = 'Não salvou: ' + (e && e.message ? e.message : 'tente de novo.'); })
      .then(function () { estado.ocupado = false; render(); });
  }

  function apagar(id) {
    var c = cliente(); if (!c) return;
    estado.ocupado = true; render();
    c.from('metas').delete().eq('id', id).then(function (r) {
      if (r.error) throw r.error;
      estado.confirmar = null;
      return carregar();
    }).catch(function (e) { estado.msg = 'Não apagou: ' + (e && e.message ? e.message : 'tente de novo.'); })
      .then(function () { estado.ocupado = false; render(); });
  }

  function mudarProgresso(m, delta) {
    var p = Math.max(0, Math.min(100, (m.progresso || 0) + delta));
    var patch = { progresso: p, concluida: p >= 100 };
    gravar(patch, m.id);
  }

  function formulario() {
    var f = el('div', 'mt-form');
    var tipo = el('select'); Object.keys(TIPOS).forEach(function (k) { var o = el('option', null, TIPOS[k]); o.value = k; tipo.appendChild(o); });
    var area = el('select'); AREAS.forEach(function (a) { var o = el('option', null, a); o.value = a; area.appendChild(o); });
    var titulo = el('input'); titulo.placeholder = 'Ex.: Juntar R$ 50 mil para a casa';
    titulo.maxLength = 160;
    var prazo = el('input'); prazo.type = 'date'; prazo.value = '2027-12-31';
    var nota = el('textarea'); nota.rows = 2; nota.placeholder = 'Detalhe ou passo seguinte (opcional)';
    var linha = el('div', 'mt-dupla'); linha.appendChild(tipo); linha.appendChild(area);
    var salvar = botao('Salvar', 'mt-salvar', function () {
      if (!titulo.value.trim()) { estado.msg = 'Escreva o título.'; render(); return; }
      if (!prazo.value) { estado.msg = 'Escolha o prazo.'; render(); return; }
      criar({ titulo: titulo.value.trim(), tipo: tipo.value, area: area.value, prazo: prazo.value, nota: nota.value.trim() || null, progresso: 0, concluida: false });
    });
    salvar.disabled = estado.ocupado;
    f.appendChild(titulo); f.appendChild(linha); f.appendChild(prazo); f.appendChild(nota); f.appendChild(salvar);
    return f;
  }

  function cartao(m) {
    var card = el('div', 'mt-card tipo-' + m.tipo + (m.concluida ? ' feita' : ''));
    var meta = el('div', 'mt-meta');
    meta.appendChild(el('span', 'mt-chip', TIPOS[m.tipo] || m.tipo));
    meta.appendChild(el('span', 'mt-chip', m.area));
    var d = diasAte(m.prazo);
    var txtPrazo = m.concluida ? 'Feita' : (d < 0 ? 'Venceu ' + dataBR(m.prazo) : (d === 0 ? 'Vence hoje' : 'Prazo ' + dataBR(m.prazo) + ' · ' + d + ' dias'));
    var cls = 'mt-prazo' + (!m.concluida && d < 0 ? ' vencida' : (!m.concluida && d <= 14 ? ' perto' : ''));
    meta.appendChild(el('span', cls, txtPrazo));
    card.appendChild(meta);
    card.appendChild(el('div', 'mt-titulo', m.titulo));
    if (m.nota) card.appendChild(el('div', 'mt-nota', m.nota));
    var barra = el('div', 'mt-barra'); var barraI = el('i'); barraI.style.width = (m.progresso || 0) + '%'; barra.appendChild(barraI);
    card.appendChild(barra);
    var acoes = el('div', 'mt-acoes');
    acoes.appendChild(el('span', null, (m.progresso || 0) + '%'));
    acoes.appendChild(botao('−10', '', function () { mudarProgresso(m, -10); }));
    acoes.appendChild(botao('+10', '', function () { mudarProgresso(m, 10); }));
    if (m.concluida) acoes.appendChild(botao('Reabrir', 'ok', function () { gravar({ concluida: false, progresso: 90 }, m.id); }));
    else acoes.appendChild(botao('Concluir', 'ok', function () { gravar({ concluida: true, progresso: 100 }, m.id); }));
    if (estado.confirmar === m.id) acoes.appendChild(botao('Confirmar exclusão', 'perigo', function () { apagar(m.id); }));
    else acoes.appendChild(botao('Excluir', 'perigo', function () { estado.confirmar = m.id; render(); }));
    card.appendChild(acoes);
    return card;
  }

  function render() {
    if (!root) return;
    estilos();
    root.innerHTML = '';
    var dias = diasAte('2027-01-01');
    var topo = el('div', 'mt-topo');
    topo.appendChild(el('h2', null, 'Sala de metas 2027'));
    topo.appendChild(el('p', null, 'Metas, problemas e soluções com data e progresso.'));
    topo.appendChild(el('span', 'mt-cont', dias > 0 ? 'Faltam ' + dias + ' dias para 2027' : 'Já estamos em 2027'));
    root.appendChild(topo);

    if (!estado.sessao) {
      root.appendChild(el('div', 'mt-msg', 'Para salvar as metas no banco, entre com o seu e-mail uma vez neste aparelho.'));
      root.appendChild(botao('Entrar com e-mail', 'mt-novo', entrar));
      if (estado.msg) root.appendChild(el('div', 'mt-msg erro', estado.msg));
      return;
    }

    var ativas = estado.lista.filter(function (m) { return !m.concluida; }).length;
    var feitas = estado.lista.length - ativas;
    var btnNovo = botao(estado.novo ? 'Fechar' : '+ Nova meta, problema ou solução', 'mt-novo', function () { estado.novo = !estado.novo; render(); });
    root.appendChild(btnNovo);
    if (estado.novo) root.appendChild(formulario());

    var linha = el('div', 'mt-linha');
    [['ativas', 'Ativas (' + ativas + ')'], ['feitas', 'Feitas (' + feitas + ')'], ['todas', 'Todas']].forEach(function (x) {
      var b = botao(x[1], 'mt-seg' + (estado.filtro === x[0] ? ' on' : ''), function () { estado.filtro = x[0]; render(); });
      linha.appendChild(b);
    });
    root.appendChild(linha);

    var lista = estado.lista.filter(function (m) {
      if (estado.filtro === 'ativas') return !m.concluida;
      if (estado.filtro === 'feitas') return m.concluida;
      return true;
    });
    if (estado.msg) root.appendChild(el('div', 'mt-msg' + (/Erro|Não/.test(estado.msg) ? ' erro' : ''), estado.msg));
    if (!lista.length) root.appendChild(el('div', 'mt-vazio', estado.lista.length ? 'Nada nesta lista.' : 'Nenhuma meta ainda. Toque em "+ Nova meta" para começar.'));
    lista.forEach(function (m) { root.appendChild(cartao(m)); });
    if (estado.ocupado) root.appendChild(el('div', 'mt-msg', 'Salvando…'));
  }

  // Para a sala 3D da KRBC: a última lista fica em window.KRBC_METAS e cada mudança dispara 'krbc:metas'.
  function publicar() {
    window.KRBC_METAS = estado.lista.map(function (m) {
      return { nome: m.titulo, progresso: m.concluida ? 1 : (m.progresso || 0) / 100, prazo: m.prazo, tipo: m.tipo, area: m.area };
    });
    try { window.dispatchEvent(new CustomEvent('krbc:metas', { detail: window.KRBC_METAS })); } catch (e) {}
  }

  // Sem a aba do app na página (ex.: campus 3D), abre a sala em uma camada cheia da tela.
  function camadaCheia() {
    var c = document.getElementById('mt-camada');
    if (!c) {
      c = document.createElement('div'); c.id = 'mt-camada';
      c.setAttribute('style', 'position:fixed;inset:0;z-index:300;overflow:auto;background:#0E0F13;padding:calc(12px + env(safe-area-inset-top)) 12px 24px;box-sizing:border-box');
      var x = botao('Fechar', 'mt-novo', function () { c.hidden = true; });
      x.setAttribute('style', 'width:auto;padding:0 14px;margin:0 0 10px');
      var miolo = el('div'); miolo.id = 'v-metas';
      c.appendChild(x); c.appendChild(miolo);
      document.body.appendChild(c);
    }
    c.hidden = false;
    return c.querySelector('#v-metas');
  }

  function abrir() {
    var emApp = document.getElementById('v-metas');
    root = emApp || camadaCheia();
    if (!root) return;
    render();
    carregar().then(render);
  }

  // A aba Metas só aparece fora da Escola Prosperi: as metas são da pessoa, e a Prosperi não muda.
  function escritorioSalvo() {
    var v = null; try { v = localStorage.getItem('jarvis.escritorio'); } catch (e) {}
    if (v == null) return null;
    try { var j = JSON.parse(v); if (typeof j === 'string') return j; } catch (e) {}
    return v;
  }
  function ajustarBarra() {
    var btn = document.querySelector('#nav [data-v="metas"]');
    if (!btn) return;
    btn.style.display = 'none';
    var c = cliente(); if (!c) return;
    c.auth.getSession().then(function (x) {
      if (!(x.data && x.data.session)) return null;
      return c.from('escritorios').select('id,tipo').order('ordem', { ascending: true }).then(function (r) {
        if (r.error || !r.data || !r.data.length) return;
        var salvo = escritorioSalvo();
        var e = r.data.filter(function (i) { return i.id === salvo; })[0] || r.data[0];
        if (e.tipo !== 'escola') btn.style.display = '';
      });
    }).catch(function () {});
  }

  window.JarvisMetas = { abrir: abrir };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ajustarBarra); else ajustarBarra();
  window.KRBC_ABRIR = window.KRBC_ABRIR || {};
  window.KRBC_ABRIR.metas = function () { abrir(); };
})();
