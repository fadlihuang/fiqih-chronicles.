-- Fiqih Chronicles: moderated guestbook
create table if not exists public.guestbook_submissions (
  id uuid primary key default gen_random_uuid(),
  display_name varchar(60) not null,
  message varchar(1200) not null,
  email varchar(120),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

alter table public.guestbook_submissions enable row level security;

-- No public SELECT/UPDATE/DELETE policies are intentionally created.
-- Submissions are inserted through the server API using the service-role key.
-- Only an authenticated admin workflow should read/update moderation records.
-- Keep SUPABASE_SERVICE_ROLE_KEY server-side; never prefix it with NEXT_PUBLIC_.

create index if not exists guestbook_status_created_at_idx
on public.guestbook_submissions(status, created_at desc);