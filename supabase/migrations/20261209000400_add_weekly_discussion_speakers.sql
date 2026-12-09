create table if not exists public.weekly_discussion_speakers (
  id uuid primary key default gen_random_uuid(),
  speaker_name text not null check (char_length(trim(speaker_name)) between 2 and 120),
  discussion_topic text not null check (char_length(trim(discussion_topic)) between 2 and 240),
  session_date date,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists weekly_discussion_speakers_active_order_idx
  on public.weekly_discussion_speakers (is_active, session_date, display_order, created_at);

alter table public.weekly_discussion_speakers enable row level security;
grant select on public.weekly_discussion_speakers to anon, authenticated;
grant insert, update, delete on public.weekly_discussion_speakers to authenticated;

drop policy if exists "Anyone can view active weekly discussion speakers" on public.weekly_discussion_speakers;
create policy "Anyone can view active weekly discussion speakers"
  on public.weekly_discussion_speakers for select
  to anon, authenticated
  using (is_active = true or (select private.is_foundation_admin()));

drop policy if exists "Foundation admins can manage weekly discussion speakers" on public.weekly_discussion_speakers;
create policy "Foundation admins can manage weekly discussion speakers"
  on public.weekly_discussion_speakers for all
  to authenticated
  using ((select private.is_foundation_admin()))
  with check ((select private.is_foundation_admin()));
