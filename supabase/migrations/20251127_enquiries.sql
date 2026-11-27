create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  service_interest text,
  message text,
  created_at timestamptz default now()
);

alter table enquiries enable row level security;

create policy "service_role_all" on enquiries
  for all using (true) with check (true);
