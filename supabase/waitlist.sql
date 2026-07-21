-- Waitlist table for the "Join waitlist" form.
-- Run this once in the Supabase dashboard → SQL Editor → New query → Run.
--
-- Security model: RLS is ON. The public (publishable) key may only INSERT.
-- There is deliberately NO select/update/delete policy for anon, so the
-- browser key cannot read, edit, or scrape signups. You read them in the
-- Supabase dashboard (Table editor) or with the service/secret key.

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  social_platform text,
  social_handle text,
  created_at timestamptz not null default now()
);

-- one signup per email (case-insensitive)
create unique index if not exists waitlist_email_lower_key
  on public.waitlist (lower(email));

alter table public.waitlist enable row level security;

-- allow anonymous + logged-in visitors to submit the form
drop policy if exists "waitlist_public_insert" on public.waitlist;
create policy "waitlist_public_insert"
  on public.waitlist
  for insert
  to anon, authenticated
  with check (true);
