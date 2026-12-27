create table if not exists public.wardrobe_snapshots (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 1 check (revision > 0),
  state jsonb not null check (jsonb_typeof(state) = 'object'),
  updated_at timestamptz not null default now()
);
alter table public.wardrobe_snapshots enable row level security;
revoke all on public.wardrobe_snapshots from anon;
grant select,insert,update,delete on public.wardrobe_snapshots to authenticated;
create policy "read own wardrobe" on public.wardrobe_snapshots for select to authenticated using ((select auth.uid())=user_id);
create policy "insert own wardrobe" on public.wardrobe_snapshots for insert to authenticated with check ((select auth.uid())=user_id);
create policy "update own wardrobe" on public.wardrobe_snapshots for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy "delete own wardrobe" on public.wardrobe_snapshots for delete to authenticated using ((select auth.uid())=user_id);
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('wardrobe-photos','wardrobe-photos',false,3145728,array['image/jpeg'])
on conflict (id) do nothing;
create policy "read own photos" on storage.objects for select to authenticated using (bucket_id='wardrobe-photos' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "insert own photos" on storage.objects for insert to authenticated with check (bucket_id='wardrobe-photos' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "update own photos" on storage.objects for update to authenticated using (bucket_id='wardrobe-photos' and (storage.foldername(name))[1]=(select auth.uid())::text) with check (bucket_id='wardrobe-photos' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "delete own photos" on storage.objects for delete to authenticated using (bucket_id='wardrobe-photos' and (storage.foldername(name))[1]=(select auth.uid())::text);
