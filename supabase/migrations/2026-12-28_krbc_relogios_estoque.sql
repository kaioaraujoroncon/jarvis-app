-- KRBC · relógios e estoque (gavetas, anunciar, fotografar, enviar).
-- RASCUNHO: não aplicado no banco. Aplicar só depois de aprovação do Kaio.
-- Regra: cada pessoa só vê e altera as próprias peças (mesmo padrão de itens/respostas em schema.sql).

create table if not exists public.krbc_itens (
  id           text primary key,                       -- mesmo id gerado no aparelho, para importar sem trocar nada
  user_id      uuid not null default auth.uid() references auth.users(id) on delete cascade,
  tipo         text not null default 'relogio' check (tipo in ('relogio', 'roupa', 'peca')),
  nome         text not null,
  marca        text not null default '',
  gaveta       text not null default '',
  custo        numeric(12, 2),
  venda        numeric(12, 2),
  enviar_para  text not null default '',
  anunciado    boolean not null default false,
  fotografado  boolean not null default false,
  enviado      boolean not null default false,
  vendido      boolean not null default false,
  criado_em    timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index if not exists krbc_itens_dono_idx on public.krbc_itens (user_id, vendido, gaveta);

alter table public.krbc_itens enable row level security;
drop policy if exists krbc_itens_dono on public.krbc_itens;
create policy krbc_itens_dono on public.krbc_itens for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Anotar a última alteração automaticamente.
create or replace function public.krbc_itens_toque() returns trigger language plpgsql as $$
begin new.atualizado_em = now(); return new; end $$;
drop trigger if exists krbc_itens_toque on public.krbc_itens;
create trigger krbc_itens_toque before update on public.krbc_itens
  for each row execute function public.krbc_itens_toque();
