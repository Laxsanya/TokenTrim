-- Run once in the Supabase SQL editor (after schema.sql).
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  company text,
  role text,
  spend_band text,
  report_id text,
  kind text not null,               -- 'report' or 'price_alert'
  monthly_savings numeric,
  created_at timestamptz not null default now()
);
alter table leads enable row level security;   -- no policies: only the server's service-role key can access
grant select, insert on table public.leads to service_role;
