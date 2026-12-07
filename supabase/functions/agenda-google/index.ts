// Cópia de backup da função agenda-google (v5) implantada no Supabase.
// Única diferença do código implantado: os endereços dos dois calendários vêm de
// variáveis de ambiente aqui (no servidor estão escritos direto no array CALENDARIOS).
import { createClient } from 'jsr:@supabase/supabase-js@2';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const CALENDARIOS = [Deno.env.get('CAL_PESSOAL')!, Deno.env.get('CAL_PROSPERI')!];
const API = 'https://www.googleapis.com/calendar/v3';
const WEBHOOK = SUPABASE_URL + '/functions/v1/agenda-google';

const json = (o: unknown, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json' } });

async function accessToken(seg: Record<string, string>): Promise<string> {
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: seg.client_id,
      client_secret: seg.client_secret,
      refresh_token: seg.refresh_token,
      grant_type: 'refresh_token',
    }),
  });
  const j = await r.json();
  if (!j.access_token) throw new Error('token google: ' + (j.error || r.status));
  return j.access_token;
}

async function gapi(tok: string, path: string, init: RequestInit = {}) {
  const r = await fetch(API + path, {
    ...init,
    headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' },
  });
  const txt = await r.text();
  let body: any = null;
  try { body = txt ? JSON.parse(txt) : null; } catch { body = { raw: txt }; }
  return { ok: r.ok, status: r.status, body };
}

const MARCA = /\n*— Jarvis ·[\s\S]*$/;

const localISO = (d: Date) => d.toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' }).replace(' ', 'T');

function corpoCriar(v: any, gid: string) {
  const base: any = { id: gid, summary: v.titulo, description: v.descricao || undefined };
  if (v.hora && /^\d{2}:\d{2}$/.test(v.hora)) {
    const ini = new Date(`${v.dia}T${v.hora}:00-03:00`);
    const fim = new Date(ini.getTime() + (Number(v.min) || 60) * 60000);
    base.start = { dateTime: `${v.dia}T${v.hora}:00-03:00`, timeZone: 'America/Sao_Paulo' };
    base.end = { dateTime: localISO(fim) + '-03:00', timeZone: 'America/Sao_Paulo' };
  } else {
    const prox = new Date(new Date(`${v.dia}T12:00:00-03:00`).getTime() + 864e5);
    base.start = { date: v.dia };
    base.end = { date: localISO(prox).slice(0, 10) };
  }
  return base;
}

async function enviar(sb: any, tok: string) {
  const { data: fila } = await sb.from('agenda_saidas').select('*').lt('tentativas', 6).order('id').limit(50);
  let ok = 0, falhas = 0;
  for (const s of fila || []) {
    const partes = String(s.evento_id).split('|');
    const cal = partes[0];
    const gid = partes.slice(1).join('|');
    const url = `/calendars/${encodeURIComponent(cal)}/events/${encodeURIComponent(gid)}`;
    let r: { ok: boolean; status: number; body: any };
    if (s.acao === 'criar') {
      let v: any = {};
      try { v = JSON.parse(s.valor || '{}'); } catch { /* inválido */ }
      if (!v.titulo || !v.dia) r = { ok: true, status: 200, body: null };
      else {
        r = await gapi(tok, `/calendars/${encodeURIComponent(cal)}/events`, { method: 'POST', body: JSON.stringify(corpoCriar(v, gid)) });
        if (r.status === 409) r = { ok: true, status: 200, body: null }; // já criado numa tentativa anterior
      }
    } else if (s.acao === 'mover') {
      let v: any = {};
      try { v = JSON.parse(s.valor || '{}'); } catch { /* inválido */ }
      if (!v.inicio && !v.dia) r = { ok: true, status: 200, body: null };
      else {
        const corpo = v.dia_inteiro
          ? { start: { date: v.dia }, end: { date: v.dia_fim } }
          : { start: { dateTime: v.inicio, timeZone: 'America/Sao_Paulo' }, end: { dateTime: v.fim, timeZone: 'America/Sao_Paulo' } };
        r = await gapi(tok, url + '?sendUpdates=none', { method: 'PATCH', body: JSON.stringify(corpo) });
      }
    } else if (s.acao === 'descricao') {
      // lê a descrição atual, troca só o bloco do Jarvis e grava
      const atual = await gapi(tok, url);
      if (!atual.ok) r = atual;
      else {
        const base = String(atual.body?.description || '').replace(MARCA, '').replace(/\s+$/, '');
        const quando = new Date(s.criado_em).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
        const bloco = s.valor ? `\n\n— Jarvis · ${quando} —\n${s.valor}` : '';
        r = await gapi(tok, url, { method: 'PATCH', body: JSON.stringify({ description: (base + bloco).replace(/^\n+/, '') }) });
      }
    } else {
      const corpo = s.acao === 'cor' ? { colorId: s.valor ? s.valor : null } : { summary: s.valor };
      r = await gapi(tok, url, { method: 'PATCH', body: JSON.stringify(corpo) });
    }
    if (r.ok || r.status === 404 || r.status === 410) {
      await sb.from('agenda_saidas').delete().eq('id', s.id);
      ok++;
    } else {
      await sb.from('agenda_saidas').update({ tentativas: s.tentativas + 1 }).eq('id', s.id);
      falhas++;
    }
  }
  return { ok, falhas };
}

async function puxar(sb: any, tok: string, cal: string) {
  const agora = Date.now();
  const de = new Date(agora - 7 * 864e5).toISOString();
  const ate = new Date(agora + 60 * 864e5).toISOString();
  const eventos: any[] = [];
  let page: string | undefined;
  do {
    const qs = new URLSearchParams({ timeMin: de, timeMax: ate, singleEvents: 'true', maxResults: '250' });
    if (page) qs.set('pageToken', page);
    const r = await gapi(tok, `/calendars/${encodeURIComponent(cal)}/events?${qs}`);
    if (!r.ok) throw new Error(`eventos ${cal}: ${r.status}`);
    for (const e of r.body.items || []) {
      if (e.status === 'cancelled') continue;
      const diaInteiro = !!e.start?.date;
      eventos.push({
        id: e.id,
        titulo: e.summary || '(sem título)',
        descricao: e.description || '',
        inicio: diaInteiro ? e.start.date + 'T00:00:00-03:00' : e.start.dateTime,
        fim: diaInteiro ? (e.end?.date ? e.end.date + 'T00:00:00-03:00' : null) : (e.end?.dateTime || null),
        dia_inteiro: diaInteiro,
        recorrente: !!e.recurringEventId,
        link: e.htmlLink || '',
        local: e.location || '',
        cor: e.colorId || '',
      });
    }
    page = r.body.nextPageToken;
  } while (page);
  const { error } = await sb.rpc('importar_eventos', { p_calendario: cal, p_de: de, p_ate: ate, p_eventos: eventos });
  if (error) throw new Error('importar ' + cal + ': ' + error.message);
  return eventos.length;
}

async function credenciais(sb: any) {
  const { data: seg } = await sb.rpc('google_segredos_interno');
  if (!seg || !seg.client_id || !seg.client_secret || !seg.refresh_token) return null;
  return seg;
}

async function sincronizar(sb: any) {
  const seg = await credenciais(sb);
  if (!seg) throw new Error('credenciais do Google ainda não estão no cofre');
  const tok = await accessToken(seg);
  const envio = await enviar(sb, tok);
  const recebidos: Record<string, number> = {};
  for (const c of CALENDARIOS) recebidos[c] = await puxar(sb, tok, c);
  return { envio, recebidos };
}

async function avisos(sb: any) {
  const seg = await credenciais(sb);
  if (!seg) throw new Error('credenciais do Google ainda não estão no cofre');
  const tok = await accessToken(seg);
  const res: Record<string, unknown> = {};
  for (const cal of CALENDARIOS) {
    const id = crypto.randomUUID();
    const token = crypto.randomUUID() + crypto.randomUUID();
    const exp = Date.now() + 6 * 864e5;
    const r = await gapi(tok, `/calendars/${encodeURIComponent(cal)}/events/watch`, {
      method: 'POST',
      body: JSON.stringify({ id, type: 'web_hook', address: WEBHOOK, token, expiration: exp }),
    });
    if (!r.ok) { res[cal] = { ok: false, status: r.status, erro: r.body?.error?.message || r.body }; continue; }
    await sb.from('agenda_canais').insert({ id, calendario: cal, resource_id: r.body.resourceId, token, expira: new Date(Number(r.body.expiration || exp)).toISOString() });
    const { data: velhos } = await sb.from('agenda_canais').select('id,resource_id').eq('calendario', cal).neq('id', id);
    for (const v of velhos || []) {
      await fetch('https://www.googleapis.com/calendar/v3/channels/stop', {
        method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: v.id, resourceId: v.resource_id }),
      });
      await sb.from('agenda_canais').delete().eq('id', v.id);
    }
    res[cal] = { ok: true, expira: r.body.expiration };
  }
  return res;
}

Deno.serve(async (req) => {
  const sb = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

  const canal = req.headers.get('x-goog-channel-id');
  if (canal) {
    const { data: c } = await sb.from('agenda_canais').select('token').eq('id', canal).maybeSingle();
    if (!c || c.token !== req.headers.get('x-goog-channel-token')) return json({ erro: 'canal desconhecido' }, 401);
    if (req.headers.get('x-goog-resource-state') === 'sync') return json({ ok: true });
    // @ts-ignore
    const p = sincronizar(sb).catch((e) => console.error('aviso', String(e?.message || e)));
    // @ts-ignore
    if (typeof EdgeRuntime !== 'undefined') EdgeRuntime.waitUntil(p); else await p;
    return json({ ok: true });
  }

  const chave = req.headers.get('x-sync-key') || '';
  const { data: ok } = await sb.rpc('confere_chave_sync', { p_chave: chave });
  if (!ok) return json({ erro: 'nao autorizado' }, 401);

  try {
    if (new URL(req.url).searchParams.get('acao') === 'avisos') return json({ ok: true, avisos: await avisos(sb) });
    const r = await sincronizar(sb);
    return json({ ok: true, ...r });
  } catch (e) {
    const m = String((e as Error).message || e);
    return json({ ok: false, erro: m }, m.includes('cofre') ? 503 : 500);
  }
});
