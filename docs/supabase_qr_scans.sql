-- QR scan tracking table. Run once in Supabase → SQL Editor.
create table if not exists public.qr_scans (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  source      text,        -- utm_source: 'truck', 'card', 'flyer', ...
  medium      text,        -- 'qr'
  campaign    text,        -- e.g. 'spring_2026'
  path        text,        -- '/', '/quote'
  referrer    text,
  user_agent  text,
  ip          text
);

-- Writes come only from the server using the service-role key, which
-- bypasses RLS. Keep RLS ON with no public policies so the table stays private.
alter table public.qr_scans enable row level security;

-- Handy view: scans per source per day
create or replace view public.qr_scans_daily as
select date_trunc('day', created_at) as day, source, count(*) as scans
from public.qr_scans
group by 1, 2
order by 1 desc;
