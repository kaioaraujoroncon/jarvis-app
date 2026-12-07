import { createClient } from 'jsr:@supabase/supabase-js@2';

const URL_ = Deno.env.get('SUPABASE_URL')!;
const ANON = Deno.env.get('SUPABASE_ANON_KEY')!;
const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: CORS });

const TZ = 'America/Sao_Paulo';
const diaSP = (d: Date) => d.toLocaleDateString('sv-SE', { timeZone: TZ });
const minSP = (d: Date) => { const p = d.toLocaleTimeString('sv-SE', { timeZone: TZ, hour12: false }).split(':'); return +p[0] * 60 + +p[1]; };
const hhmm = (m: number) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const somaDia = (iso: string, n: number) => diaSP(new Date(new Date(iso + 'T12:00:00-03:00').getTime() + n * 864e5));

function livres(ocupados: [number, number][], ini: number, fim: number): [number, number][] {
  const o = ocupados.filter(([a, b]) => b > ini && a < fim).sort((x, y) => x[0] - y[0]);
  const out: [number, number][] = []; let cur = ini;
  for (const [a, b] of o) { if (a > cur) out.push([cur, Math.min(a, fim)]); cur = Math.max(cur, b); }
  if (cur < fim) out.push([cur, fim]);
  return out.filter(([a, b]) => b - a >= 15);
}

function encaixar(slots: [number, number][], dur: number): number | null {
  for (const s of slots) { if (s[1] - s[0] >= dur) { const ini = s[0]; s[0] = ini + dur; return ini; } }
  return null;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const me = createClient(URL_, ANON, { global: { headers: { Authorization: req.headers.get('Authorization') || '' } } });
    const { data: u } = await me.auth.getUser();
    if (!u?.user) return json({ erro: 'sem sessão' }, 401);

    const agora = new Date(), hoje = diaSP(agora), amanha = somaDia(hoje, 1);
    const iniHoje = new Date(hoje + 'T00:00:00-03:00'), de = new Date(iniHoje.getTime() - 7 * 864e5), ateAmanha = new Date(iniHoje.getTime() + 2 * 864e5);

    const [atrQ, proxQ] = await Promise.all([
      me.from('agenda_eventos').select('id,calendario,titulo,inicio,fim,dia_inteiro,recorrente').gte('inicio', de.toISOString()).lt('inicio', iniHoje.toISOString()).eq('recorrente', false).order('inicio', { ascending: false }),
      me.from('agenda_eventos').select('id,titulo,inicio,fim,dia_inteiro').gte('inicio', iniHoje.toISOString()).lt('inicio', ateAmanha.toISOString()),
    ]);
    const lista = atrQ.data || [];
    if (!lista.length) return json({ plano: [], sem_espaco: [], resumo: 'Nada atrasado na agenda.' });
    const { data: regs } = await me.from('agenda_registros').select('evento_id,feito').in('evento_id', lista.map((e: any) => e.id));
    const feitos = new Set((regs || []).filter((r: any) => r.feito).map((r: any) => r.evento_id));
    const atrasados = lista.filter((e: any) => !feitos.has(e.id)).slice(0, 30);
    if (!atrasados.length) return json({ plano: [], sem_espaco: [], resumo: 'Nada atrasado na agenda.' });

    // IA: prioridade e decisão (hoje / amanhã / ignorar)
    const sb = createClient(URL_, SERVICE);
    const { data: chave } = await sb.rpc('anthropic_chave_interna');
    let ordem: any[] = [];
    if (chave) {
      const itens = atrasados.map((e: any) => ({ id: e.id, titulo: e.titulo, dia: diaSP(new Date(e.inicio)) }));
      const sistema = `Você ajuda o Kaio (Diretor Administrativo da Escola Prosperi) a reorganizar compromissos da agenda que ficaram sem check. Hoje é ${hoje}. Para cada item decida: "hoje" (urgente/importante, prazo, financeiro, jurídico, algo que bloqueia outras coisas), "amanha" (pode esperar um dia) ou "ignorar" (parece rotina automática ou que não precisa ser refeita). Ordene do mais importante ao menos. No máximo 8 itens como "hoje". Não invente fatos. Responda SOMENTE JSON: {"ordem":[{"id":"...","decisao":"hoje|amanha|ignorar","motivo":"até 12 palavras"}]} com todos os ids recebidos.`;
      try {
        const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': chave, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' }, body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 2000, system: sistema, messages: [{ role: 'user', content: JSON.stringify(itens) }] }) });
        const j = await r.json();
        const txt = (j.content || []).filter((c: any) => c.type === 'text').map((c: any) => c.text).join('');
        const m = txt.match(/\{[\s\S]*\}/);
        if (m) ordem = JSON.parse(m[0]).ordem || [];
      } catch { /* cai no plano padrão */ }
    }
    const validos = new Set(atrasados.map((e: any) => e.id));
    const seq: any[] = [];
    for (const o of ordem) if (validos.has(o.id) && !seq.find((x) => x.id === o.id)) seq.push(o);
    for (const e of atrasados) if (!seq.find((x) => x.id === e.id)) seq.push({ id: e.id, decisao: 'hoje', motivo: 'sem análise da IA' });

    // horários livres de hoje e amanhã
    const ocup = (dia: string) => (proxQ.data || []).filter((e: any) => !e.dia_inteiro && diaSP(new Date(e.inicio)) === dia).map((e: any) => [minSP(new Date(e.inicio)), e.fim ? minSP(new Date(e.fim)) : minSP(new Date(e.inicio)) + 30] as [number, number]);
    const inicioHoje = Math.max(8 * 60, Math.ceil((minSP(agora) + 10) / 15) * 15);
    const slotsHoje = livres(ocup(hoje), inicioHoje, 18 * 60 + 30);
    const slotsAmanha = livres(ocup(amanha), 8 * 60, 18 * 60 + 30);

    const plano: any[] = [], semEspaco: any[] = [], ignorados: any[] = [];
    for (const s of seq) {
      const e = atrasados.find((x: any) => x.id === s.id)!;
      const dur = e.dia_inteiro ? 30 : Math.min(90, Math.max(15, e.fim ? Math.round((new Date(e.fim).getTime() - new Date(e.inicio).getTime()) / 60000) : 30));
      const de_ = diaSP(new Date(e.inicio)).split('-').reverse().slice(0, 2).join('/') + ' ' + (e.dia_inteiro ? 'dia todo' : hhmm(minSP(new Date(e.inicio))));
      const base = { id: e.id, titulo: e.titulo, de: de_, dur, motivo: String(s.motivo || '').slice(0, 100) };
      if (s.decisao === 'ignorar') { ignorados.push({ ...base, acao: 'ignorar' }); continue; }
      let dia = s.decisao === 'amanha' ? amanha : hoje, ini: number | null = null;
      if (dia === hoje) ini = encaixar(slotsHoje, dur);
      if (ini === null) { dia = amanha; ini = encaixar(slotsAmanha, dur); }
      if (ini === null) { semEspaco.push(base); continue; }
      plano.push({ ...base, acao: 'mover', dia, hora: hhmm(ini) });
    }
    return json({ plano, ignorados, sem_espaco: semEspaco, resumo: `${plano.length} para encaixar, ${ignorados.length} sugeridos para ignorar${semEspaco.length ? ', ' + semEspaco.length + ' sem espaço' : ''}.` });
  } catch (e) { return json({ erro: String((e as Error).message || e) }, 500); }
});
