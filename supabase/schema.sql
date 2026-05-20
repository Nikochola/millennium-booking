-- Run this in Supabase Studio → SQL Editor → New query

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  georgian_title text not null,
  description text,
  date text not null,
  time text not null,
  facility_id text not null,
  ticket_type text not null check (ticket_type in ('free', 'paid')),
  price integer not null default 0,
  booked_seats text[] not null default '{}',
  section_bookings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  ticket_code text not null unique,
  event_id uuid not null references public.events(id) on delete cascade,
  event_title text not null,
  event_georgian_title text not null,
  event_date text not null,
  event_time text not null,
  name text not null,
  contact text not null,
  class_name text not null,
  selection_label text not null,
  spot_id text not null,
  checked_in boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists bookings_event_id_idx on public.bookings(event_id);
create index if not exists bookings_ticket_code_idx on public.bookings(ticket_code);

alter table public.events enable row level security;
alter table public.bookings enable row level security;

drop policy if exists "events_all_anon" on public.events;
create policy "events_all_anon" on public.events
  for all to anon, authenticated
  using (true) with check (true);

drop policy if exists "bookings_all_anon" on public.bookings;
create policy "bookings_all_anon" on public.bookings
  for all to anon, authenticated
  using (true) with check (true);

-- Realtime (optional, for live admin updates)
alter publication supabase_realtime add table public.events;
alter publication supabase_realtime add table public.bookings;
