create table bookings (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  move_date date not null,
  from_city text not null,
  to_city text not null,
  move_size text not null,
  service_type text not null,
  notes text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);