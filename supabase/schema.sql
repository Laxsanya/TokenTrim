-- Run once in the Supabase SQL editor.
create table if not exists reports (
  id text primary key,
  workload jsonb not null,          -- { lines: [...] } only: no email, no company name
  current_monthly numeric not null,
  optimised_monthly numeric not null,
  monthly_savings numeric not null,
  created_at timestamptz not null default now()
);
-- Row level security ON with no policies: only the server's service-role key can read or write.
alter table reports enable row level security;

grant select, insert on table public.reports to service_role;
