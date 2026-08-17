# CodeForge — Developer Productivity Dashboard

A React-based dashboard for tracking coding practice, contests, and progress across multiple competitive programming platforms. Built as a personal project to practice full-stack development with a real authentication and database layer.

**Live demo:** _add your deployed link here_

---

## Tech Stack

- **Frontend:** React (Vite), React Router, Tailwind CSS
- **Backend / Database:** Supabase (PostgreSQL, Auth, Row Level Security)
- **Icons:** lucide-react
- **Charts:** Recharts

---

## What's Real vs. What's Mock Data

This project is transparent about its current scope. Some features are backed by a real database; others use static mock data to demonstrate the UI/UX while the backend for them is still planned.

### ✅ Real (backed by Supabase)

| Feature | Details |
|---|---|
| **Authentication** | Real sign-up, login, and session persistence via Supabase Auth. Includes email confirmation and protected routes. |
| **Notes** | Full CRUD (Create, Read, Delete) against a real `notes` table, scoped per user with Row Level Security policies. |

### 🧪 Mock / Demo Data (UI complete, backend planned)

| Feature | Notes |
|---|---|
| **Problems** | Static list of sample problems. "Run Code" simulates a submission result — it does not execute real code. |
| **Contest** | Static contest listings across CodeForge, LeetCode, Codeforces, AtCoder, and CodeChef. External links route to the real platforms. |
| **Leaderboard** | Static ranked user data across platforms. |
| **Dashboard** | Stats, submission heatmap, and platform ratings are illustrative, not computed from real user activity. |
| **Progress** | Milestones and badges are static placeholders. |
| **Revision** | Client-side only — resets on refresh (not yet persisted to a database). |

---

## Features

- Responsive navigation with authenticated/unauthenticated states
- Protected routes (Dashboard, Progress, Notes, Revision require login)
- Real user registration and login with Supabase Auth
- Notes app with full create/read/delete functionality, persisted per user
- Problem browser with search and difficulty filtering
- Multi-platform contest tracker with live/upcoming/ended filters
- Global and per-platform leaderboard views
- Dashboard with visual stats, activity heatmap, and skill breakdown
- Dark, charcoal-and-gold themed UI with subtle motion and animated hero section

---

## Getting Started

### Prerequisites

- Node.js and npm installed
- A free [Supabase](https://supabase.com) account (for auth/database features)

### Setup

```bash
# Clone the repo
git clone <your-repo-url>
cd codeforge

# Install dependencies
npm install

# Create a .env file in the project root
```

Add the following to a `.env` file (get these values from your Supabase project settings → API):

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Then run the dev server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Supabase Setup

To use the real Auth and Notes features, you'll need to:

1. Create a Supabase project
2. Run the following SQL in the Supabase SQL Editor to create the `notes` table and its security policies:

```sql
create table notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  content text not null,
  tag text default 'General',
  created_at timestamptz default now()
);

alter table notes enable row level security;

create policy "Users can view own notes"
on notes for select using (auth.uid() = user_id);

create policy "Users can insert own notes"
on notes for insert with check (auth.uid() = user_id);

create policy "Users can update own notes"
on notes for update using (auth.uid() = user_id);

create policy "Users can delete own notes"
on notes for delete using (auth.uid() = user_id);
```

---

## Project Structure

```
src/
├── components/       # Reusable UI components (Navbar, ProtectedRoute)
├── context/          # React Context (AuthContext)
├── pages/            # Route-level page components
├── routes/           # React Router configuration
├── services/         # External service clients (Supabase)
└── styles/           # Global CSS and Tailwind config
```

---

## Planned Improvements

This project is actively evolving. Next steps on the roadmap:

- [ ] Connect Problems to a real database table, with real submission tracking
- [ ] Compute Dashboard and Progress stats from real user submission data
- [ ] Persist Revision items to Supabase (currently client-side only)
- [ ] Integrate a real code execution engine (e.g. Judge0) to replace simulated "Run Code" results
- [ ] Add automated tests (Vitest + React Testing Library)
- [ ] Deploy with CI/CD pipeline

---

## Why This Project

This project was built to practice:

- Structuring a multi-page React app with React Router
- Managing global auth state with Context API
- Implementing real authentication and database-backed CRUD with Supabase
- Row Level Security for per-user data isolation
- Building a consistent, custom design system with Tailwind CSS

It's intentionally scoped as a frontend-forward project with a real (if currently limited) backend layer — rather than a fully-featured production app — to demonstrate core full-stack fundamentals within a focused build.

---

## License

MIT
