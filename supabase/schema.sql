-- 掲示板のテーブルと権限。Supabase の SQL Editor に貼り付けて Run する。
create table if not exists public.keijiban_posts (
  id         bigint generated always as identity primary key,
  name       text not null default '名無しさん' check (char_length(name) between 1 and 30),
  title      text not null default '' check (char_length(title) <= 60),
  body       text not null check (char_length(body) between 1 and 1000),
  avatar     text not null default '' check (
               avatar = ''
               or avatar ~ '^preset:[a-z]{2,12}$'
               or (avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$' and char_length(avatar) <= 40000)),
  created_at timestamptz not null default now()
);

-- 誰でも読める・書ける。更新と削除はできない（管理画面からのみ）。
alter table public.keijiban_posts enable row level security;
drop policy if exists "keijiban_posts_read"   on public.keijiban_posts;
drop policy if exists "keijiban_posts_insert" on public.keijiban_posts;
create policy "keijiban_posts_read"   on public.keijiban_posts for select to anon, authenticated using (true);
create policy "keijiban_posts_insert" on public.keijiban_posts for insert to anon, authenticated with check (true);
grant select, insert on public.keijiban_posts to anon, authenticated;

