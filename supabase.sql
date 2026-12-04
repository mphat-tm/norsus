create table resources(
 id uuid primary key default gen_random_uuid(),
 edition text not null check (edition in ('java','bedrock')),
 type text not null,
 title text not null,
 summary text default '',
 description text default '',
 author text not null,
 version text default '',
 mc_version text default '',
 thumbnail text default '',
 download_url text not null,
 downloads int not null default 0,
 created_at timestamptz default now());
alter table resources enable row level security;
create policy "public read" on resources for select using (true);
insert into storage.buckets(id,name,public) values('media','media',true) on conflict do nothing;
create policy "public media" on storage.objects for select using (bucket_id='media');
