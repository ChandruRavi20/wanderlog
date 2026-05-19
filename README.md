# 🌍 Wanderlog — Group Trip Journal

A shared trip journal for you and friends. Add destinations, activities, ratings and tips — then filter by season to find where to go next.

**Stack:** React + Vite · Supabase (database + realtime) · Vercel (hosting)
**Cost:** Free on both platforms for personal use

---

## ⚡ Setup in ~10 minutes

### Step 1 — Create your Supabase database

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Click **New project**, give it a name (e.g. `wanderlog`), choose a region close to you (e.g. Frankfurt), set a database password
3. Wait ~1 minute for it to spin up
4. Go to **SQL Editor** (left sidebar) and run this SQL:

```sql
create table trips (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  destination text not null,
  who text not null,
  rating integer check (rating between 1 and 5),
  month integer check (month between 1 and 12),
  year integer,
  season text check (season in ('spring','summer','autumn','winter')),
  duration text,
  good_tags text[] default '{}',
  bad_tags text[] default '{}',
  notes text,
  best_time text
);

-- Allow anyone with the URL to read and write (no login required)
alter table trips enable row level security;

create policy "Public read" on trips for select using (true);
create policy "Public insert" on trips for insert with check (true);
create policy "Public update" on trips for update using (true);
create policy "Public delete" on trips for delete using (true);
```

5. Go to **Project Settings → API** (gear icon in sidebar)
6. Copy **Project URL** and **anon public** key — you'll need these in Step 3

---

### Step 2 — Deploy to Vercel

1. Go to [github.com](https://github.com) and create a new **public** repository called `wanderlog`
2. Upload all the files from this folder to that repo (drag & drop in GitHub UI, or use git)
3. Go to [vercel.com](https://vercel.com), sign in with GitHub
4. Click **Add New → Project**, select your `wanderlog` repo
5. Vercel auto-detects Vite — just click **Deploy** (don't fill anything yet)
6. The first deploy will fail (missing env vars) — that's fine, continue to Step 3

---

### Step 3 — Add environment variables to Vercel

1. In Vercel, go to your project → **Settings → Environment Variables**
2. Add these two variables:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | `https://your-project-id.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `your-anon-key` |

3. Click **Save**, then go to **Deployments → Redeploy** (pick the latest one)
4. Done! Vercel gives you a URL like `https://wanderlog-xyz.vercel.app`

---

### Step 4 — Share with friends

Send them the Vercel URL. Anyone with the link can:
- View all trips
- Add their own trips
- Filter by season, month, who went, rating

No login required — it's open to anyone with the URL.

---

## 🔒 Want to restrict access?

If you only want your friend group to use it (not the whole internet), you have two options:

**Option A — Vercel Password Protection** (easiest)
- In Vercel: Settings → Deployment Protection → Password Protection
- Everyone needs a password to visit the site

**Option B — Make it invite-only via Supabase**
- Swap the open RLS policies above for ones that check a secret header or API key

---

## 💻 Running locally

```bash
cp .env.example .env
# Fill in your Supabase URL and key in .env

npm install
npm run dev
```

Open http://localhost:5173

---

## 📁 Project structure

```
wanderlog/
├── src/
│   ├── App.jsx          # Main app, data fetching, filters
│   ├── App.css          # Global styles
│   ├── index.css        # Base reset + CSS variables
│   ├── main.jsx         # React entry point
│   ├── lib/
│   │   └── supabase.js  # Supabase client
│   └── components/
│       ├── TripGrid.jsx   # Card grid
│       ├── TripModal.jsx  # Add/edit form
│       ├── TripDetail.jsx # Full detail view
│       ├── FilterBar.jsx  # Season/month/who filters
│       └── Toast.jsx      # Notification
├── index.html
├── vite.config.js
├── package.json
└── .env.example
```
