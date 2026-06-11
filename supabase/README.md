# Supabase setup

## 1. Create project

Create a project at [supabase.com](https://supabase.com).

## 2. Run database schema

Open **SQL Editor** and run the full contents of [`schema.sql`](./schema.sql).

If your database was created before the **hidden** project status was added, also run [`migrations/add-hidden-project-status.sql`](./migrations/add-hidden-project-status.sql).

If your database was created before **git URL** support was added, also run [`migrations/add-git-url-to-projects.sql`](./migrations/add-git-url-to-projects.sql).

## 3. Create storage bucket

1. Go to **Storage** → **New bucket**
2. Name: `portfolio`
3. Enable **Public bucket**
4. Run in SQL Editor:

```sql
create policy "Public read portfolio files"
  on storage.objects for select
  using (bucket_id = 'portfolio');

create policy "Admin upload portfolio files"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio');

create policy "Admin update portfolio files"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio');

create policy "Admin delete portfolio files"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio');
```

## 4. Create admin user

1. Go to **Authentication** → **Users** → **Add user**
2. Use your email and a strong password
3. Sign in at `/admin/login`

## 5. Environment variables

Add to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

Find these in **Project Settings** → **API**.

## 6. Import existing projects (optional)

After schema runs, add projects via **Admin** → **Projects**, or insert rows in Supabase Table Editor.

Copy MDX case study content from `content/projects/*.mdx` into the project **content** field.

Copy screenshot URLs from `/projects/...` in `public/` or upload via admin.

## Admin URLs

| URL | Purpose |
|-----|---------|
| `/admin/login` | Sign in |
| `/admin` | Dashboard |
| `/admin/projects` | Manage projects |
| `/admin/blog` | Manage blog |
| `/admin/settings` | Site settings |
