-- VAULTIX initial schema (applied to Supabase project VAULTIX: xgykggzhazowomduuynk)
create extension if not exists pgcrypto with schema extensions;

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);

create table public.site_settings (
  id uuid primary key default gen_random_uuid(),
  singleton boolean not null default true unique check (singleton),
  app_name text not null check (char_length(app_name) between 1 and 80),
  tagline text not null check (char_length(tagline) between 1 and 160),
  description text not null default '',
  version text not null check (char_length(version) between 1 and 32),
  release_date date,
  hero_image_url text not null check (hero_image_url ~* '^https?://'),
  developer_name text not null,
  developer_url text not null check (developer_url ~* '^https?://'),
  updated_at timestamptz not null default now()
);

create table public.downloads (
  id uuid primary key default gen_random_uuid(),
  version text not null check (char_length(version) between 1 and 32),
  download_url text check (download_url is null or download_url ~* '^https?://'),
  platform text not null default 'Android' check (char_length(platform) between 1 and 40),
  file_size text,
  status text not null default 'coming_soon' check (status in ('coming_soon', 'available', 'maintenance')),
  updated_at timestamptz not null default now(),
  constraint downloads_platform_key unique (platform),
  constraint downloads_available_needs_url check (status <> 'available' or download_url is not null)
);

create table public.changelogs (
  id uuid primary key default gen_random_uuid(),
  version text not null check (char_length(version) between 1 and 32),
  title text not null check (char_length(title) between 1 and 160),
  category text not null check (category in ('NEW FEATURE', 'IMPROVEMENT', 'BUG FIX', 'SECURITY')),
  description text not null default '',
  release_date date not null default current_date,
  created_at timestamptz not null default now()
);
create index changelogs_release_date_idx on public.changelogs (release_date desc, created_at desc);

create table public.features (
  id uuid primary key default gen_random_uuid(),
  title text not null unique check (char_length(title) between 1 and 80),
  description text not null default '',
  icon text not null default 'sparkles' check (icon ~ '^[a-z0-9-]+$'),
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
create index features_order_idx on public.features (display_order) where is_active;

create trigger site_settings_set_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();
create trigger downloads_set_updated_at before update on public.downloads
  for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.downloads enable row level security;
alter table public.changelogs enable row level security;
alter table public.features enable row level security;

create policy "admin_users read own" on public.admin_users
  for select to authenticated using (user_id = (select auth.uid()));

create policy "site_settings public read" on public.site_settings for select to anon, authenticated using (true);
create policy "downloads public read" on public.downloads for select to anon, authenticated using (true);
create policy "changelogs public read" on public.changelogs for select to anon, authenticated using (true);
create policy "features public read active" on public.features for select to anon, authenticated using (is_active);

create policy "site_settings admin update" on public.site_settings for update to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));
create policy "downloads admin all" on public.downloads for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));
create policy "changelogs admin all" on public.changelogs for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));
create policy "features admin all" on public.features for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

-- Seed (idempotent)
insert into public.site_settings (app_name, tagline, description, version, release_date, hero_image_url, developer_name, developer_url)
values ('VAULTIX', 'Your Privacy. Your Control.',
  'Secure your digital world. Simpan informasi penting dalam satu tempat yang aman, privat, dan tetap berada dalam kendali kamu.',
  '1.0.0', null, 'https://files.catbox.moe/56fjg1.png', 'Fitrah Akbar Maulana', 'https://arvo.web.id')
on conflict (singleton) do nothing;

insert into public.downloads (version, download_url, platform, file_size, status)
values ('1.0.0', null, 'Android', null, 'coming_soon')
on conflict (platform) do nothing;

insert into public.features (title, description, icon, display_order) values
  ('Encrypted Vault', 'Melindungi informasi pribadi dengan sistem enkripsi.', 'lock-keyhole', 1),
  ('Offline Storage', 'Data dapat disimpan secara lokal tanpa ketergantungan pada koneksi internet.', 'hard-drive', 2),
  ('Privacy First', 'Mengutamakan privasi dan kendali pengguna terhadap data pribadi.', 'eye-off', 3),
  ('Minimalist Experience', 'Antarmuka yang bersih, modern, dan mudah digunakan.', 'sparkles', 4),
  ('Secure Access', 'Menyediakan mekanisme akses yang dirancang untuk menjaga keamanan vault.', 'key-round', 5)
on conflict (title) do nothing;
