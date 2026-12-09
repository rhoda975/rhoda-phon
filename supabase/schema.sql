-- Run this in Supabase: SQL Editor -> New query -> paste -> Run

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id bigint generated always as identity primary key,
  name text not null default 'Anonymous',
  message text not null,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;
alter table public.comments enable row level security;

-- visitors can send a message (but not read others)
create policy "anyone can send messages" on public.messages for insert with check (true);
-- visitors can read and post comments
create policy "anyone can read comments" on public.comments for select using (true);
create policy "anyone can post comments" on public.comments for insert with check (true);

-- avatar uploads (public bucket, 5 MB limit)
insert into storage.buckets (id, name, public, file_size_limit)
values ('avatars', 'avatars', true, 5242880)
on conflict (id) do nothing;

create policy "anyone can upload avatars" on storage.objects for insert with check (bucket_id = 'avatars');
create policy "anyone can view avatars" on storage.objects for select using (bucket_id = 'avatars');
