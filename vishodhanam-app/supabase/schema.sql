-- ==========================================================
-- VISHODHANAM SMARTBIN - SUPABASE DATABASE & STORAGE SCHEMA
-- Run this SQL inside Supabase Dashboard -> SQL Editor
-- ==========================================================

-- 1. SmartBin Fleet Registry
create table if not exists public.smart_bins (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  template_id text default 'TMPL3JmIEYXg_',
  location text not null,
  city text default 'Nagpur',
  blynk_token text,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- Seed initial SmartBin1 record (token kept in server .env BLYNK_AUTH_TOKEN by default)
insert into public.smart_bins (name, template_id, location, city, is_active)
select 'SmartBin 1', 'TMPL3JmIEYXg_', 'Surendra Nagar Pilot Hub', 'Nagpur', true
where not exists (select 1 from public.smart_bins where name = 'SmartBin 1');

-- 2. Historical Telemetry Snapshots (from Blynk REST API v0-v6)
create table if not exists public.bin_logs (
  id uuid primary key default gen_random_uuid(),
  bin_name text not null default 'SmartBin 1',
  paper_pct integer default 0,
  plastic_pct integer default 0,
  metal_pct integer default 0,
  other_pct integer default 0,
  ram_pct integer default 0,
  last_detected text,
  is_alert boolean default false,
  is_online boolean default false,
  created_at timestamptz default now()
);

-- 3. Website Leads (Quote Modal, Pilot Demo & Contact Us)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  source text not null default 'quote', -- 'quote' | 'contact'
  name text not null,
  organization text,
  phone text not null,
  email text not null,
  sector text,
  units text,
  message text,
  status text not null default 'new', -- 'new' | 'contacted' | 'demo_scheduled' | 'closed'
  created_at timestamptz default now()
);

-- 4. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now()
);

-- 5. Recorded Videos & Hardware Camera Clips
create table if not exists public.recorded_videos (
  id uuid primary key default gen_random_uuid(),
  bin_name text not null default 'SmartBin 1',
  title text not null,
  description text,
  category text not null default 'AI Sorting Clip', -- 'AI Sorting Clip' | 'Field Deployment' | 'Hardware Demo' | 'DOOH Ad' | 'Maintenance Clip'
  video_url text not null,
  thumbnail_url text,
  duration text,
  source_type text default 'upload', -- 'upload' | 'url' | 'camera_clip'
  is_public boolean default true,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table public.smart_bins enable row level security;
alter table public.bin_logs enable row level security;
alter table public.leads enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.recorded_videos enable row level security;

-- Public Read Policy ONLY for public recorded videos
drop policy if exists "Public can view public videos" on public.recorded_videos;
create policy "Public can view public videos"
  on public.recorded_videos
  for select
  using (is_public = true);

-- Public Insert Policies for Website Lead & Newsletter forms
drop policy if exists "Anyone can submit leads" on public.leads;
create policy "Anyone can submit leads"
  on public.leads
  for insert
  with check (true);

drop policy if exists "Anyone can subscribe newsletter" on public.newsletter_subscribers;
create policy "Anyone can subscribe newsletter"
  on public.newsletter_subscribers
  for insert
  with check (true);

-- Authenticated Admin Policies (for Supabase Auth logged-in admins)
drop policy if exists "Authenticated admin full access bins" on public.smart_bins;
create policy "Authenticated admin full access bins"
  on public.smart_bins
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin full access logs" on public.bin_logs;
create policy "Authenticated admin full access logs"
  on public.bin_logs
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin full access leads" on public.leads;
create policy "Authenticated admin full access leads"
  on public.leads
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin full access newsletter" on public.newsletter_subscribers;
create policy "Authenticated admin full access newsletter"
  on public.newsletter_subscribers
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin full access videos" on public.recorded_videos;
create policy "Authenticated admin full access videos"
  on public.recorded_videos
  for all
  to authenticated
  using (true)
  with check (true);

-- Storage Bucket for Recorded Videos & Thumbnails
insert into storage.buckets (id, name, public)
values ('vishodhanam-media', 'vishodhanam-media', true)
on conflict (id) do nothing;

drop policy if exists "Public can read vishodhanam media" on storage.objects;
create policy "Public can read vishodhanam media"
  on storage.objects
  for select
  using (bucket_id = 'vishodhanam-media');

drop policy if exists "Authenticated users can upload vishodhanam media" on storage.objects;
create policy "Authenticated users can upload vishodhanam media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'vishodhanam-media');

drop policy if exists "Authenticated users can delete vishodhanam media" on storage.objects;
create policy "Authenticated users can delete vishodhanam media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'vishodhanam-media');

-- Explicit Schema & Table Grants (required for service_role, authenticated, and anon)
grant usage on schema public to anon, authenticated, service_role;
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
grant select on public.recorded_videos to anon;
grant insert on public.leads, public.newsletter_subscribers to anon;
grant select, insert, update, delete on public.smart_bins, public.bin_logs, public.leads, public.newsletter_subscribers, public.recorded_videos to authenticated;

