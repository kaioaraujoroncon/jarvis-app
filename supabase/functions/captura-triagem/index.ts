import { createClient } from 'jsr:@supabase/supabase-js@2';

const URL_ = Deno.env.get('SUPABASE_URL')!;
const ANON = Deno.env.get('SUPABASE_ANON_KEY')!;
const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: CORS });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const auth = req.headers.get('Authorization') || '';
    const me = createClient(URL_, ANON, { global: { headers: { Authorization: auth } } });
    const { data: u } = await me.auth.getUser();
    if (!u?.user) return json({ erro: 'sem sessão' }, 401);
    const { texto } = await req.json();
    const t = String(texto || '').trim().slice(0, 600);
    if (!t) return json({ erro: 'texto vazio' }, 400);

    const { data: bots } = await me.from('bots').select('id,nome,missao,tipo,escritorio_id').limit(80);
    const equipe = (bots || []).map((b: any) => ({ id: b.id, nome: b.nome, funcao: b.missao || '', tipo: b.tipo || 'bot' }));

    const sb = createClient(URL_, SERVICE);
    const { data: chave } = await sb.rpc('anthropic_chave_interna');
    if (!chave) return json({ erro: 'chave ausente' }, 503);

    const hoje = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
    const sistema = `Você ajuda o Kaio (Diretor Administrativo da Escola Prosperi, Taubaté) a triar anotações soltas. Hoje é ${hoje}. Equipe disponível: ${JSON.stringify(equipe)}.
Classifique a anotação em UM tipo:
- "evento": tem dia/hora ou é um compromisso (reunião, visita, ligação marcada).
- "check": coisa simples para ele mesmo resolver e dar check (comprar, pagar, ligar, assinar).
- "briefing": situação mais complexa que precisa de contexto e de alguém/setor tocar (problema, projeto, decisão).
Se fizer sentido, sugira um responsável ("para") usando um id EXATO da equipe; senão null. Não invente fatos, datas ou valores que não estejam no texto.
Responda SOMENTE com JSON: {"tipo":"evento|check|briefing","titulo":"curto, imperativo, até 100 caracteres","para":"id ou null","resumo":"1-2 frases: o que está acontecendo e o próximo passo","quando":"AAAA-MM-DD ou null","hora":"HH:MM ou null","motivo":"por que essa classificação, em poucas palavras"}`;

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': chave, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 500, system: sistema, messages: [{ role: 'user', content: t }] }),
    });
    const j = await r.json();
    if (!r.ok) return json({ erro: 'ia ' + r.status }, 502);
    const txt = (j.content || []).filter((c: any) => c.type === 'text').map((c: any) => c.text).join('');
    const m = txt.match(/\{[\s\S]*\}/);
    if (!m) return json({ erro: 'sem resposta' }, 502);
    const s = JSON.parse(m[0]);
    const ids = new Set(equipe.map((e: any) => e.id));
    const rd = (x: any, re: RegExp) => (typeof x === 'string' && re.test(x) ? x : null);
    return json({
      tipo: ['evento', 'check', 'briefing'].includes(s.tipo) ? s.tipo : 'check',
      titulo: String(s.titulo || t).slice(0, 120),
      para: ids.has(s.para) ? s.para : null,
      para_nome: (equipe.find((e: any) => e.id === s.para) || {}).nome || null,
      resumo: String(s.resumo || '').slice(0, 300),
      quando: rd(s.quando, /^\d{4}-\d{2}-\d{2}$/),
      hora: rd(s.hora, /^\d{2}:\d{2}$/),
      motivo: String(s.motivo || '').slice(0, 120),
    });
  } catch (e) { return json({ erro: String((e as Error).message || e) }, 500); }
});
