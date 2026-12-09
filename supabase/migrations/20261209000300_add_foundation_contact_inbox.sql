create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid references auth.users(id) on delete set null,
  sender_name text not null check (char_length(trim(sender_name)) between 2 and 120),
  sender_phone text,
  sender_email text,
  category text not null check (category in ('general','complaint','suggestion','aid_request','volunteer')),
  subject text not null check (char_length(trim(subject)) between 2 and 180),
  message text not null check (char_length(trim(message)) between 5 and 5000),
  status text not null default 'new' check (status in ('new','in_progress','replied','resolved')),
  admin_reply text,
  replied_by uuid references auth.users(id) on delete set null,
  replied_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_sender_created_idx
  on public.contact_messages (sender_id, created_at desc);
create index if not exists contact_messages_status_created_idx
  on public.contact_messages (status, created_at desc);

alter table public.contact_messages enable row level security;
grant insert on public.contact_messages to anon, authenticated;
grant select, update on public.contact_messages to authenticated;

drop policy if exists "Visitors can submit contact messages" on public.contact_messages;
create policy "Visitors can submit contact messages"
  on public.contact_messages for insert
  to anon, authenticated
  with check (
    ((select auth.uid()) is null and sender_id is null)
    or sender_id = (select auth.uid())
  );

drop policy if exists "Senders can read their own contact messages" on public.contact_messages;
create policy "Senders can read their own contact messages"
  on public.contact_messages for select
  to authenticated
  using (sender_id = (select auth.uid()));

drop policy if exists "Foundation admins can read all contact messages" on public.contact_messages;
create policy "Foundation admins can read all contact messages"
  on public.contact_messages for select
  to authenticated
  using ((select private.is_foundation_admin()));

drop policy if exists "Foundation admins can reply and update contact messages" on public.contact_messages;
create policy "Foundation admins can reply and update contact messages"
  on public.contact_messages for update
  to authenticated
  using ((select private.is_foundation_admin()))
  with check ((select private.is_foundation_admin()));
