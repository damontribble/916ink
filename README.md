# Starter Template

A fully stocked project template for rapid prototyping with **Next.js**, **Tailwind CSS**, **shadcn/ui**, **Supabase**, and **Claude AI**.

## Getting Started (For Teammates)

### 1. Clone and install

```bash
git clone <repo-url>
cd <project-name>
npm install
```

### 2. Set up environment variables

Copy the example file and fill in the real values (ask the project owner for them):

```bash
cp .env.example .env.local
```

You need three values:
- `NEXT_PUBLIC_SUPABASE_URL` — the Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — the Supabase publishable key
- `ANTHROPIC_API_KEY` — the Claude API key

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

- `/` — Your app (blank starting point, ready to build)
- `/setup` — Setup guide, connection status, and reference links
- `/setup/ai-demo` — Chat interface to test Claude AI
- `/setup/components` — Visual gallery of all UI components
- `/setup/form-demo` — Sample form with validation

The `/setup` pages are reference material that stays out of the way of your actual app. Visit `/setup` anytime to check connection status, browse components, or test AI.

## What's Included

### Tech Stack
- **[Next.js](https://nextjs.org)** — React framework
- **[Tailwind CSS](https://tailwindcss.com)** — Utility-first styling
- **[shadcn/ui](https://ui.shadcn.com)** — Full component library (all components pre-installed)
- **[Supabase](https://supabase.com)** — Database
- **[Claude AI](https://anthropic.com)** — AI integration via Vercel AI SDK
- **[Framer Motion](https://www.framer.com/motion/)** — Animations
- **[Recharts](https://recharts.org)** — Charts and data visualization
- **[date-fns](https://date-fns.org)** — Date formatting
- **[Lucide Icons](https://lucide.dev)** — 1,400+ icons

### Utilities (`src/lib/utils.ts`)
- `formatDate()` / `formatDateTime()` / `formatRelativeTime()` — Date formatting
- `formatNumber()` / `formatCurrency()` / `formatPercent()` — Number formatting
- `capitalize()` / `truncate()` / `slugify()` — Text helpers

### External Images
Pre-configured to load images from Unsplash, Picsum, and Supabase Storage.

## Deploying to Vercel

1. Import the repo at [vercel.com](https://vercel.com) → **Add New** → **Project**
2. Add the three environment variables from `.env.local`
3. Click Deploy

After the initial Vercel setup, tell Cursor to "link this project to my Vercel project called [name]." From then on, say "deploy" and Cursor will push to GitHub and deploy to Vercel for you using the Vercel CLI.

## Adding Components

All shadcn/ui components are already installed. Browse them at [ui.shadcn.com](https://ui.shadcn.com/docs/components).

If a new component is released, add it with:

```bash
npx shadcn@latest add [component-name]
```
