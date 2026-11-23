-- Local foundation. Apply to a remote project only after explicit authorization.
begin;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

create table private.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  enabled boolean not null default true
);
alter table private.admins enable row level security;
revoke all on private.admins from public, anon, authenticated;

-- Authorization lives in a protected table, never in editable user_metadata.
create function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select (select auth.uid()) is not null
    and coalesce((select auth.jwt())->>'aal', '') = 'aal2'
    and exists (select 1 from private.admins a where a.user_id = (select auth.uid()) and a.enabled);
$$;
revoke all on function private.is_admin() from public, anon, authenticated;
grant execute on function private.is_admin() to authenticated;

create table public.products (
  id text primary key check (id ~ '^[a-z0-9][a-z0-9-]{0,99}$'),
  line text not null check (line in ('arabe_100','arabic_25','brand_25','scooter','kit')),
  name text not null check (char_length(name) <= 160),
  code text, family text, brand text,
  gender text check (gender in ('feminino','masculino','unissex')),
  size_ml integer check (size_ml > 0),
  price_cents integer check (price_cents >= 0),
  old_price_cents integer check (old_price_cents >= 0),
  installments integer check (installments between 1 and 24),
  accords text[] not null default '{}',
  notes_top text[] not null default '{}',
  notes_heart text[] not null default '{}',
  notes_base text[] not null default '{}',
  specs jsonb check (specs is null or jsonb_typeof(specs) = 'object'),
  image_path text,
  status text not null default 'oculto' check (status in ('ativo','esgotado','oculto')),
  featured boolean not null default false,
  sort integer not null default 0 check (sort >= 0),
  revision integer not null default 1,
  updated_at timestamptz not null default now(),
  check (line <> 'brand_25' or (brand is null and code is not null))
);
create index products_public_order on public.products(sort,id) where status <> 'oculto';
alter table public.products enable row level security;
revoke all on public.products from public, anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
create policy products_read on public.products for select to anon, authenticated using (status <> 'oculto');
create policy products_admin on public.products for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));

create table public.settings (
  singleton boolean primary key default true check (singleton),
  whatsapp text not null check (whatsapp ~ '^[0-9]{10,15}$'),
  address text, hours text, hero_title text, hero_text text, notice text,
  faq jsonb not null default '[]' check (jsonb_typeof(faq) = 'array'),
  installments_default jsonb not null check (jsonb_typeof(installments_default) = 'object'),
  revision integer not null default 1,
  updated_at timestamptz not null default now()
);
alter table public.settings enable row level security;
revoke all on public.settings from public, anon, authenticated;
grant select on public.settings to anon, authenticated;
grant insert, update on public.settings to authenticated;
create policy settings_read on public.settings for select to anon, authenticated using (true);
create policy settings_admin on public.settings for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));

create table private.product_internal (
  product_id text primary key references public.products(id) on delete cascade,
  cost_cents integer check (cost_cents >= 0),
  supplier text
);
create table private.asset_sources (
  id uuid primary key default gen_random_uuid(),
  product_id text references public.products(id) on delete set null,
  path text not null unique,
  width integer not null check (width > 0),
  height integer not null check (height > 0),
  source text not null,
  ai_generated boolean not null default false,
  publication_status text not null check (publication_status in ('study','preview','approved')),
  rights_evidence text,
  check (publication_status <> 'approved' or rights_evidence is not null)
);
create table private.audit_log (
  id bigint generated always as identity primary key,
  actor uuid,
  entity text not null,
  action text not null,
  entity_id text not null,
  happened_at timestamptz not null default now(),
  before_data jsonb,
  after_data jsonb
);
alter table private.product_internal enable row level security;
alter table private.asset_sources enable row level security;
alter table private.audit_log enable row level security;
revoke all on private.product_internal, private.asset_sources, private.audit_log from public, anon, authenticated;

create function private.catalog_audit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if TG_OP = 'UPDATE' then
    new.revision := old.revision + 1;
    new.updated_at := now();
  end if;
  insert into private.audit_log(actor, entity, action, entity_id, before_data, after_data)
  values (auth.uid(), TG_TABLE_NAME, TG_OP,
    case when TG_OP = 'DELETE' then to_jsonb(old)->>'id' else coalesce(to_jsonb(new)->>'id','settings') end,
    case when TG_OP <> 'INSERT' then to_jsonb(old) end,
    case when TG_OP <> 'DELETE' then to_jsonb(new) end);
  if TG_OP = 'DELETE' then return old; end if;
  return new;
end;
$$;
revoke all on function private.catalog_audit() from public, anon, authenticated;
create trigger products_audit before insert or update or delete on public.products for each row execute function private.catalog_audit();
create trigger settings_audit before insert or update on public.settings for each row execute function private.catalog_audit();
commit;
