-- Run in Supabase SQL Editor if schema.sql was already applied before git_url existed.

alter table public.projects
  add column if not exists git_url text;
