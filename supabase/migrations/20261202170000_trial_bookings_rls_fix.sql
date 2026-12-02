-- 2026-12-02 funnel fix: the live project (yvqeoabfitdneduszdct) has
-- public.trial_bookings and public.contact_submissions with RLS enabled but
-- NO insert policy applied, so anonymous inserts from the website are
-- rejected (verified live: POST /rest/v1/trial_bookings -> 401, code 42501).
-- Run this in the Supabase SQL editor (or via Lovable) to enable the intended
-- website -> Supabase booking storage. Until then the booking form delivers
-- by email (FormSubmit -> wenty_y@hotmail.com).
-- Reads stay closed to anon/authenticated; a notification watcher must read
-- with the service_role key (Supabase Dashboard -> Project Settings -> API),
-- which bypasses RLS. Query for new rows:
--   GET /rest/v1/trial_bookings?select=*&created_at=gt.<last_seen_iso>&order=created_at.asc

drop policy if exists "Anyone can submit a trial booking" on public.trial_bookings;
create policy "Anyone can submit a trial booking"
  on public.trial_bookings
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Anyone can submit contact form" on public.contact_submissions;
create policy "Anyone can submit contact form"
  on public.contact_submissions
  for insert
  to anon, authenticated
  with check (true);
