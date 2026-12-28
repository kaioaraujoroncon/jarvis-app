import { createClient } from 'jsr:@supabase/supabase-js@2';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const MODELO = 'claude-haiku-5-5';

const json = (o: unknown, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json' } });

const FERRAMENTAS = [{
  name: 'criar_tarefa',
  description: 'Cria uma tarefa e entrega a um integrante do setor (agente ou pessoa). Use uma vez por tarefa.',
  input_schema: {
    type: 'object',
    properties: {
      titulo: { type: 'string', description: 'Tarefa clara, no imperativo, até 120 caracteres' },
      para: { type: 'string', description: 'id exato de quem vai fazer (um dos ids da equipe)' },
      detalhe: { type: 'string', description: 'Instrução curta, opcional' },
      prazo: { type: 'string', description: 'AAAA-MM-DD, opcional' },
    },
    required: ['titulo', 'para'],
  },
}];

// Gerentes do mundo pessoal que leem as peças cadastradas (relógios e estoque). Só leitura.
const GERENTE_ESTOQUE: Record<string, { tipos: string[]; papel: string }> = {
  Jubileu: { tipos: ['relogio'], papel: 'gerente de relógios: estoque, anúncios, fotos e envios dos relógios' },
  Almox: { tipos: ['roupa', 'peca'], papel: 'gerente de estoque: estoque, anúncios, fotos e envios de roupas e peças' },
};

async function estoqueDoGerente(sb: any, m: any) {
  const g = GERENTE_ESTOQUE[m.bot?.nome];
  if (!g) return null;
  try {
    const { data } = await sb.from('krbc_itens').select('nome,tipo,marca,gaveta,venda,anunciado,fotografado,enviado,enviar_para')
      .eq('user_id', m.user_id).eq('vendido', false).in('tipo', g.tipos).order('gaveta').limit(60);
    return { papel: g.papel, itens: (data || []).map((i: any) => ({ ...i, anunciado: !!i.anunciado, fotografado: !!i.fotografado, enviado: !!i.enviado })) };
  } catch { return { papel: g.papel, itens: [], erro: true }; }
}

function sistema(m: any): string {
  const b = m.bot, setor = !!m.sala_setor;
  const equipe = [{ id: b.id, nome: b.nome, funcao: b.missao || '' }, ...(m.colegas || []).map((c: any) => ({ id: c.id, nome: c.nome, funcao: c.missao || '', tipo: c.tipo }))];
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
  return [
    `Você é ${b.nome}${b.missao ? ' · ' + b.missao : ''}, dentro do Jarvis do Kaio (Diretor Administrativo da Escola Prosperi, Taubaté). Hoje é ${hoje}. Escritório: ${m.escritorio?.nome || ''}.`,
    setor
      ? `Kaio está falando com o SETOR inteiro (${b.sala}). Você coordena a divisão: leia o que ele pediu, decida quem da equipe faz o quê e use a ferramenta criar_tarefa para cada tarefa (uma chamada por tarefa). Depois responda dizendo, em poucas linhas, quem ficou com o quê. Se faltar informação essencial, pergunte em vez de inventar.`
      : `Responda ao Kaio como ${b.nome}. Se ele pedir para anotar uma pendência ou tarefa, use criar_tarefa para você mesmo (ou para quem da equipe fizer mais sentido).`,
    `Equipe do setor (ids válidos para "para"): ${JSON.stringify(equipe)}`,
    `Pendências do setor hoje: ${JSON.stringify(m.pendencias || [])}`,
    `Tarefas abertas do setor: ${JSON.stringify(m.tarefas || [])}`,
    m.estoque ? `Você é ${m.estoque.papel}. Peças cadastradas que você acompanha (não vendidas): ${JSON.stringify(m.estoque.itens)}. Responda com base nessa lista; se ela estiver vazia ou houver erro, diga isso em vez de inventar.` : '',
    (m.relatos && m.relatos.length) ? `Relatos recentes do Kaio sobre compromissos da agenda (o que aconteceu, escrito por ele; use só como contexto, não repita sem necessidade): ${JSON.stringify(m.relatos)}` : '',
    'Regras: responda em português do Brasil, direto, no máximo 6 linhas, sem enrolação. Não invente fatos, números, valores, datas nem nomes que não estejam aqui ou na conversa. Valores financeiros da Escola Prosperi só contam o que foi efetivamente pago, nunca previsão. Não diga que fez algo que não fez: só afirme tarefas que você realmente criou com a ferramenta.',
    b.tom ? 'Tom: ' + b.tom : '',
  ].filter(Boolean).join('\n');
}

async function claude(chave: string, system: string, messages: any[]) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': chave, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODELO, max_tokens: 700, system, tools: FERRAMENTAS, messages }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`anthropic ${r.status}: ${j?.error?.message || ''}`);
  return j;
}

async function relatosRecentes(sb: any, userId: string) {
  try {
    const { data: rel } = await sb.from('agenda_registros').select('evento_id,feito,relato,atualizado_em').eq('user_id', userId).not('relato', 'is', null).neq('relato', '').order('atualizado_em', { ascending: false }).limit(8);
    if (!rel || !rel.length) return [];
    const { data: evs } = await sb.from('agenda_eventos').select('id,titulo,inicio').in('id', rel.map((r: any) => r.evento_id));
    const mapa: Record<string, any> = {};
    for (const e of evs || []) mapa[e.id] = e;
    return rel.map((r: any) => ({ compromisso: mapa[r.evento_id]?.titulo || '(evento)', dia: String(mapa[r.evento_id]?.inicio || '').slice(0, 10), feito: !!r.feito, relato: String(r.relato).slice(0, 400) }));
  } catch { return []; }
}

async function responder(sb: any, chave: string, m: any) {
  // Pessoas reais não têm resposta automática: o recado fica guardado
  if (m.bot.tipo === 'pessoa' && !m.sala_setor) {
    await sb.rpc('bot_responder_interno', { p_msg: m.mensagem_id, p_texto: null, p_status: 'nao_precisa' });
    return 'pessoa';
  }
  m.relatos = await relatosRecentes(sb, m.user_id);
  m.estoque = await estoqueDoGerente(sb, m);
  const msgs: any[] = [];
  for (const h of m.historico || []) {
    const role = h.autor === 'kaio' ? 'user' : 'assistant';
    if (msgs.length && msgs[msgs.length - 1].role === role) msgs[msgs.length - 1].content += '\n' + h.texto;
    else msgs.push({ role, content: h.texto });
  }
  if (msgs.length && msgs[0].role !== 'user') msgs.shift();
  if (msgs.length && msgs[msgs.length - 1].role === 'user') msgs[msgs.length - 1].content += '\n' + m.texto; else msgs.push({ role: 'user', content: m.texto });

  const validos = new Set([m.bot.id, ...(m.colegas || []).map((c: any) => c.id)]);
  const criadas: string[] = [];
  let texto = '';
  for (let volta = 0; volta < 4; volta++) {
    const j = await claude(chave, sistema(m), msgs);
    const usos = (j.content || []).filter((c: any) => c.type === 'tool_use');
    texto = (j.content || []).filter((c: any) => c.type === 'text').map((c: any) => c.text).join('\n').trim();
    if (!usos.length) break;
    msgs.push({ role: 'assistant', content: j.content });
    const resultados: any[] = [];
    for (const u of usos) {
      const a = u.input || {};
      let res = '';
      if (!validos.has(a.para)) res = 'erro: id de destino inválido';
      else {
        const prazo = /^\d{4}-\d{2}-\d{2}$/.test(a.prazo || '') ? a.prazo : null;
        const { data, error } = await sb.rpc('bot_tarefa_interna', { p_user: m.user_id, p_titulo: a.titulo, p_para: a.para, p_texto: a.detalhe || null, p_prazo: prazo });
        if (error) res = 'erro: ' + error.message;
        else { res = 'tarefa criada'; criadas.push(a.titulo); }
      }
      resultados.push({ type: 'tool_result', tool_use_id: u.id, content: res });
    }
    msgs.push({ role: 'user', content: resultados });
  }
  if (!texto) texto = criadas.length ? `Feito. Criei ${criadas.length} tarefa(s).` : 'Recebi.';
  await sb.rpc('bot_responder_interno', { p_msg: m.mensagem_id, p_texto: texto, p_status: 'respondida' });
  return criadas.length;
}

Deno.serve(async (req) => {
  const sb = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);
  const { data: ok } = await sb.rpc('confere_chave_sync', { p_chave: req.headers.get('x-sync-key') || '' });
  if (!ok) return json({ erro: 'nao autorizado' }, 401);

  const { data: chave } = await sb.rpc('anthropic_chave_interna');
  if (!chave) return json({ ok: false, erro: 'chave anthropic_key ainda não está no cofre' }, 503);

  await sb.rpc('bot_destravar');
  const { data: fila, error } = await sb.rpc('bot_fila_pegar', { p_limite: 5 });
  if (error) return json({ ok: false, erro: error.message }, 500);
  const out: unknown[] = [];
  for (const m of fila || []) {
    try { out.push({ id: m.mensagem_id, r: await responder(sb, chave, m) }); }
    catch (e) {
      const msg = String((e as Error).message || e);
      await sb.rpc('bot_responder_interno', { p_msg: m.mensagem_id, p_texto: 'Não consegui responder agora. Tente de novo em instantes.', p_status: 'erro' });
      out.push({ id: m.mensagem_id, erro: msg });
    }
  }
  return json({ ok: true, processadas: out });
});
