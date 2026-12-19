-- TukkaTrivia Supabase Postgres Schema
-- Run this in your Supabase SQL Editor to set up tables, RLS policies, and indexes.

create extension if not exists "pgcrypto";

-- Enums
do $$ begin
  create type user_role as enum ('admin', 'staff', 'player');
exception when duplicate_object then null; end $$;

do $$ begin
  create type event_status as enum ('draft', 'published', 'cancelled', 'past');
exception when duplicate_object then null; end $$;

do $$ begin
  create type registration_type as enum ('individual', 'team');
exception when duplicate_object then null; end $$;

do $$ begin
  create type registration_status as enum ('pending', 'confirmed', 'waitlisted', 'cancelled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type inquiry_status as enum ('new', 'contacted', 'in_talks', 'partnered', 'declined');
exception when duplicate_object then null; end $$;

-- Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  role user_role not null default 'player',
  created_at timestamptz not null default now()
);

-- Venues
create table if not exists public.venues (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  area text not null,
  address text not null,
  map_embed_url text,
  map_link text,
  capacity integer not null default 60 check (capacity > 0),
  instagram text,
  contact text,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

-- Events
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  theme text not null,
  category text not null,
  description text not null,
  venue_id uuid references public.venues(id) on delete set null,
  start_time timestamptz not null, -- stored UTC, rendered in Asia/Karachi
  duration_minutes integer not null default 150,
  price_pkr integer not null check (price_pkr >= 0),
  price_label text not null default 'per person',
  capacity integer not null check (capacity > 0),
  team_size_min integer not null default 1 check (team_size_min >= 1),
  team_size_max integer not null default 6 check (team_size_max >= team_size_min),
  image_url text not null,
  faqs jsonb not null default '[]'::jsonb,
  cancellation_policy text not null default 'Full refund or credit toward another night if cancelled via WhatsApp at least 24 hours before start time.',
  status event_status not null default 'draft',
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_events_status_start on public.events(status, start_time);
create index if not exists idx_events_slug on public.events(slug);

-- Registrations
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  full_name text not null,
  email text not null,
  whatsapp text not null,
  registration_type registration_type not null,
  team_name text,
  participant_count integer not null check (participant_count >= 1),
  status registration_status not null default 'pending',
  admin_notes text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_registrations_event on public.registrations(event_id);
create index if not exists idx_registrations_status on public.registrations(status);

-- Teams
create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  captain_name text,
  created_at timestamptz not null default now()
);

-- Leaderboard / scores
create table if not exists public.leaderboard_scores (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references public.events(id) on delete set null,
  event_label text not null,
  team_name text not null,
  score integer not null check (score >= 0),
  month text not null, -- e.g. '2026-12'
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_leaderboard_month on public.leaderboard_scores(month);

-- Cafe partnership inquiries
create table if not exists public.partnership_inquiries (
  id uuid primary key default gen_random_uuid(),
  cafe_name text not null,
  contact_person text not null,
  email text not null,
  whatsapp text not null,
  location text not null,
  instagram text,
  capacity text,
  message text,
  status inquiry_status not null default 'new',
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- Private event inquiries
create table if not exists public.private_event_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  organization text,
  email text not null,
  whatsapp text not null,
  event_type text not null,
  headcount text not null,
  preferred_date text,
  location text,
  message text,
  status inquiry_status not null default 'new',
  notes text not null default '',
  created_at timestamptz not null default now()
);

-- Helper: check if current authenticated user is admin or staff
create or replace function public.is_staff_or_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('admin', 'staff')
  );
$$;

-- Enable Row-Level Security on every table
alter table public.profiles enable row level security;
alter table public.venues enable row level security;
alter table public.events enable row level security;
alter table public.registrations enable row level security;
alter table public.teams enable row level security;
alter table public.leaderboard_scores enable row level security;
alter table public.partnership_inquiries enable row level security;
alter table public.private_event_inquiries enable row level security;

-- Public read access for published events, venues, and leaderboard
create policy "Public read published events" on public.events
  for select using (status in ('published', 'past', 'cancelled') or public.is_staff_or_admin());

create policy "Staff manage events" on public.events
  for all using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

create policy "Public read venues" on public.venues
  for select using (true);

create policy "Staff manage venues" on public.venues
  for all using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

create policy "Public read leaderboard" on public.leaderboard_scores
  for select using (true);

create policy "Staff manage leaderboard" on public.leaderboard_scores
  for all using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

-- Public insert-only for registrations and inquiries; staff read/update/delete
create policy "Public submit registration" on public.registrations
  for insert with check (status = 'pending');

create policy "Staff manage registrations" on public.registrations
  for all using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

create policy "Public submit partnership inquiry" on public.partnership_inquiries
  for insert with check (status = 'new');

create policy "Staff manage partnership inquiries" on public.partnership_inquiries
  for all using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

create policy "Public submit private inquiry" on public.private_event_inquiries
  for insert with check (status = 'new');

create policy "Staff manage private inquiries" on public.private_event_inquiries
  for all using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

-- Profiles: users read own profile, admins read/manage all
create policy "Users read own profile" on public.profiles
  for select using (id = auth.uid() or public.is_staff_or_admin());

create policy "Admins manage profiles" on public.profiles
  for all using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

create policy "Staff manage teams" on public.teams
  for all using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

-- Storage bucket for event images (run once in SQL editor or Storage UI)
insert into storage.buckets (id, name, public)
values ('event-images', 'event-images', true)
on conflict (id) do nothing;

create policy "Public read event images" on storage.objects
  for select using (bucket_id = 'event-images');

create policy "Staff upload event images" on storage.objects
  for insert with check (bucket_id = 'event-images' and public.is_staff_or_admin());
