create extension if not exists btree_gist;

create table if not exists services (
  id text primary key,
  name text not null,
  duration_minutes integer not null check (duration_minutes > 0),
  price_pence integer not null check (price_pence >= 0)
);

create table if not exists barbers (
  id text primary key,
  name text not null
);

create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  barber_id text not null references barbers (id),
  service_id text not null references services (id),
  date date not null,
  start_minute integer not null,
  end_minute integer not null,
  customer_name text not null,
  customer_phone text not null,
  created_at timestamptz not null default now(),
  constraint appointments_valid_time check (
    start_minute >= 0 and end_minute <= 1440 and start_minute < end_minute
  ),
  constraint appointments_no_overlap exclude using gist (
    barber_id with =,
    date with =,
    int4range(start_minute, end_minute) with &&
  )
);

create table if not exists rate_limits (
  key text not null,
  window_start timestamptz not null,
  count integer not null,
  primary key (key, window_start)
);
