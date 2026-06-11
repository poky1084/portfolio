-- Portfolio CMS schema for Supabase
-- Run in Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text not null,
  content text not null default '',
  technologies text[] not null default '{}',
  status text not null default 'coming-soon' check (status in ('published', 'coming-soon', 'hidden')),
  live_url text,
  video_url text,
  git_url text,
  cover_image_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Project screenshots
create table if not exists public.project_screenshots (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  src text not null,
  alt text not null default '',
  caption text not null default '',
  sort_order int not null default 0
);

-- Blog posts
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null,
  content text not null default '',
  cover_image_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Site settings (single row)
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists projects_updated_at on public.projects;
create trigger projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists blog_posts_updated_at on public.blog_posts;
create trigger blog_posts_updated_at
  before update on public.blog_posts
  for each row execute function public.set_updated_at();

drop trigger if exists site_settings_updated_at on public.site_settings;
create trigger site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- RLS
alter table public.projects enable row level security;
alter table public.project_screenshots enable row level security;
alter table public.blog_posts enable row level security;
alter table public.site_settings enable row level security;

-- Public read: published and coming-soon (hidden projects are admin-only)
create policy "Public read visible projects"
  on public.projects for select
  using (status in ('published', 'coming-soon'));

-- Admin read/write all projects
create policy "Admin read all projects"
  on public.projects for select
  to authenticated
  using (true);

create policy "Admin insert projects"
  on public.projects for insert
  to authenticated
  with check (true);

create policy "Admin update projects"
  on public.projects for update
  to authenticated
  using (true);

create policy "Admin delete projects"
  on public.projects for delete
  to authenticated
  using (true);

-- Screenshots: public read all
create policy "Public read screenshots"
  on public.project_screenshots for select
  using (true);

create policy "Admin manage screenshots"
  on public.project_screenshots for all
  to authenticated
  using (true)
  with check (true);

-- Blog: public read published
create policy "Public read published blog"
  on public.blog_posts for select
  using (published = true);

create policy "Admin manage blog"
  on public.blog_posts for all
  to authenticated
  using (true)
  with check (true);

-- Site settings: public read
create policy "Public read site settings"
  on public.site_settings for select
  using (true);

create policy "Admin update site settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

-- Storage bucket (run separately if needed via dashboard)
-- insert into storage.buckets (id, name, public) values ('portfolio', 'portfolio', true);

-- Storage policies (adjust after creating bucket in Supabase Storage UI)
-- create policy "Public read portfolio files" on storage.objects for select using (bucket_id = 'portfolio');
-- create policy "Admin upload portfolio files" on storage.objects for insert to authenticated with check (bucket_id = 'portfolio');
-- create policy "Admin update portfolio files" on storage.objects for update to authenticated using (bucket_id = 'portfolio');
-- create policy "Admin delete portfolio files" on storage.objects for delete to authenticated using (bucket_id = 'portfolio');

-- Seed site settings (idempotent)
insert into public.site_settings (id, data)
values (1, '{
  "name": "Krisztian Nagy Zsolt",
  "title": "AI Automation & Full-Stack Developer",
  "description": "Building AI-powered SaaS platforms, automation systems, and scalable APIs for startups and businesses.",
  "email": "kristian.992@outlook.com",
  "calendlyUrl": "",
  "upworkUrl": "https://www.upwork.com/freelancers/~0195594b2a4077e412",
  "freelancerUrl": "https://www.freelancer.com/u/zsoltkrisztiann",
  "photo": "/profile.jpg",
  "social": {
    "linkedin": "https://www.linkedin.com/in/zsolt-kriszti%C3%A1n-nagy-3175352b9/",
    "github": "https://github.com/poky1084",
    "stackoverflow": "https://stackoverflow.com/users/7269325/krisztian-nagy-zsolt"
  },
  "hero": {
    "headline": "Building AI-powered SaaS platforms, automation systems, and scalable APIs.",
    "subheadline": "I help startups and businesses transform ideas into production-ready software using modern technologies and cloud infrastructure."
  },
  "specialties": ["AI Automation", "SaaS Platforms", "API Integrations", "Cloud Infrastructure"],
  "about": {
    "paragraphs": [
      "Full-Stack Developer focused on AI-powered applications, SaaS platforms, automation systems, and scalable backend architecture.",
      "I help startups and businesses transform ideas into production-ready software using modern technologies and cloud infrastructure."
    ],
    "education": "Master''s in Computer Engineering (AI & Machine Learning) — Neham College"
  },
  "services": [
    {"title": "AI Automation", "description": "Custom AI agents and workflow automation for business operations."},
    {"title": "SaaS Development", "description": "Scalable SaaS products and MVPs from concept to production."},
    {"title": "API Development", "description": "REST APIs and third-party integrations for connected systems."},
    {"title": "Cloud & Deployment", "description": "AWS, Docker, CI/CD, and server management for reliable deployments."}
  ],
  "techStack": {
    "Frontend": ["React", "Next.js", "TypeScript"],
    "Backend": ["Node.js", "PHP", "Python"],
    "Database": ["PostgreSQL", "MySQL", "Redis"],
    "AI & Cloud": ["OpenAI", "Claude", "AWS", "Docker", "Linux"]
  }
}'::jsonb)
on conflict (id) do nothing;
