-- Sala de metas 2027 (Jarvis). Já aplicada no projeto "jarvis" como metas_2027_sala_de_metas.
-- Metas, problemas e soluções com prazo e progresso. RLS: cada pessoa vê só as próprias metas.
create table if not exists public.metas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  titulo text not null,
  tipo text not null default 'meta' check (tipo in ('meta','problema','solucao')),
  area text not null default 'Pessoal',
  prazo date not null,
  progresso integer not null default 0 check (progresso between 0 and 100),
  concluida boolean not null default false,
  nota text,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

alter table public.metas enable row level security;

create policy metas_dono_select on public.metas for select using (user_id = (select auth.uid()));
create policy metas_dono_insert on public.metas for insert with check (user_id = (select auth.uid()));
create policy metas_dono_update on public.metas for update using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy metas_dono_delete on public.metas for delete using (user_id = (select auth.uid()));

create index if not exists metas_prazo_idx on public.metas (user_id, concluida, prazo);
