create table public.shopping_items (
  id uuid primary key default gen_random_uuid(),
  item_name text not null check (char_length(trim(item_name)) > 0),
  quantity numeric(12,3) not null check (quantity > 0),
  unit text not null check (unit in ('কেজি','গ্রাম','মন','লিটার','পিস','সেট')),
  unit_price numeric(12,2) check (unit_price is null or unit_price >= 0),
  line_total numeric(14,2) generated always as (
    case when unit_price is null then null else round(quantity * unit_price, 2) end
  ) stored,
  purchased boolean not null default false,
  shopping_date date not null default current_date,
  created_by uuid not null default auth.uid() references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

create index shopping_items_date_idx on public.shopping_items (shopping_date, created_at);
alter table public.shopping_items enable row level security;
grant select, insert, update, delete on public.shopping_items to authenticated;

create policy "Foundation admins can view shopping items"
on public.shopping_items for select to authenticated
using ((select private.is_foundation_admin()));

create policy "Foundation admins can add shopping items"
on public.shopping_items for insert to authenticated
with check ((select private.is_foundation_admin()) and created_by = (select auth.uid()));

create policy "Foundation admins can update shopping items"
on public.shopping_items for update to authenticated
using ((select private.is_foundation_admin()))
with check ((select private.is_foundation_admin()));

create policy "Foundation admins can delete shopping items"
on public.shopping_items for delete to authenticated
using ((select private.is_foundation_admin()));