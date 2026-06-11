-- Run in Supabase SQL Editor if schema.sql was already applied before "hidden" status existed.

alter table public.projects drop constraint if exists projects_status_check;
alter table public.projects add constraint projects_status_check
  check (status in ('published', 'coming-soon', 'hidden'));

drop policy if exists "Public read all projects" on public.projects;
drop policy if exists "Public read visible projects" on public.projects;

create policy "Public read visible projects"
  on public.projects for select
  using (status in ('published', 'coming-soon'));
