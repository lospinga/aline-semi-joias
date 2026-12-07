create type public.app_role as enum ('admin', 'user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = auth.uid());
create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create table public.products (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  label text not null,
  category text not null,
  image text not null default '',
  price numeric(10,2),
  sample_price numeric(10,2) not null default 0,
  stock integer,
  code text,
  demo boolean not null default true,
  visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant all on public.products to service_role;
alter table public.products enable row level security;
create policy "Anyone reads visible products" on public.products for select to anon, authenticated using (visible);
create policy "Admins read all products" on public.products for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "Admins insert products" on public.products for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins update products" on public.products for update to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins delete products" on public.products for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

do $$ begin
  if exists (select 1 from pg_policies where roles && array['public','anon']::name[] and concat(qual,' ',with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\(') then
    raise exception 'has_role policy applies to anon';
  end if;
end $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

insert into public.products (id, name, label, category, image, sample_price, sort_order) values
 ('previa-colar','Colares · prévia 01','Colar','Colares','/__l5e/assets-v1/COLAR',189.90,1),
 ('previa-conjunto','Conjuntos · prévia 02','Conjunto','Conjuntos','/__l5e/assets-v1/CONJ',249.90,2),
 ('previa-brincos','Brincos · prévia 03','Brincos','Brincos','/__l5e/assets-v1/BRIN',129.90,3),
 ('previa-carteira','Carteiras · prévia 04','Carteira','Carteiras','/__l5e/assets-v1/CART',219.90,4);