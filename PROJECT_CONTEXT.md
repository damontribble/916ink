# Project Context

> This file is the project's memory. AI agents should read this at the start of every session to understand what this project does and where things stand. It is updated automatically during the deploy workflow.

## What This Project Does

<!-- Describe the project's purpose here when you start building something. Example: -->
<!-- "A hackathon prototype that lets teachers quickly create and share classroom seating charts." -->

_Not yet defined — update this when the project has a direction._

## Current State

**Status:** Starter template — fully configured and deployed, not yet customized for a specific project.

**What's been built:**
- Clean blank home page at `/` (no header — ready to be replaced with the actual app)
- Loading skeleton page at root level (pattern for Cursor to follow when adding loading states)
- Setup guide at `/setup` with step-by-step instructions for new projects
- AI chat demo at `/setup/ai-demo` with streaming responses from Claude (auto-scrolling)
- Component gallery at `/setup/components` with alphabetized table of contents and 28 component demos (sections ordered A–Z)
- Form demo at `/setup/form-demo` using React Hook Form + Zod validation (proper pattern)
- Supabase connection status indicator (on setup page)
- AI status indicator (on setup page, checks if API key is configured)

**What's working:**
- Local dev server runs
- Supabase client is configured and connected
- AI chat works (Anthropic API key is set, credits are loaded)
- 56 shadcn/ui components are installed and available
- GitHub repo connected and pushing correctly
- Vercel deployment working via Vercel CLI (`vercel --prod --yes`)
- Git email set to personal account for Vercel CLI compatibility

**Infrastructure:**
- GitHub repo: `damontribble/starter-template`
- Vercel project: `starter-template` (URL: starter-template-seven-plum.vercel.app)
- Supabase project URL: configured in `.env.local`
- Vercel CLI installed globally, logged in, and project linked

## Key Decisions

<!-- Log important design and technical decisions as they're made. -->

| Date | Decision | Reasoning |
|------|----------|-----------|
| 2026-03-01 | Used Next.js 16 + Tailwind v4 + shadcn/ui as the base stack | Modern, well-supported, AI-friendly — standard for vibe coding |
| 2026-03-01 | Supabase for database (no auth wired up yet) | Flexible backend with generous free tier; auth can be added later if needed |
| 2026-03-01 | Vercel AI SDK + Claude for AI features | Streaming support built in, good integration with Next.js |
| 2026-03-01 | Created Cursor rules for project context, deploy workflow, and dev/deploy safety | Adapted from patterns used in work projects — keeps the AI on track across sessions |
| 2026-03-01 | Moved all template/setup pages under `/setup` | Keeps the root URL clean for the actual app; setup material is accessible but out of the way |
| 2026-03-01 | Using Vercel CLI for deployments instead of auto-deploy | GitHub-to-Vercel webhook never worked; CLI deploys are reliable and direct |
| 2026-03-01 | Reusing one Supabase project and one Claude API key across all hackathon projects | Minimizes per-project setup; can split later if needed |
| 2026-03-01 | AI chat uses manual streaming with `toTextStreamResponse` (AI SDK v6 changed `useChat` API) | The `useChat` hook in v6 no longer has built-in input/submit helpers; manual approach is cleaner for this use case |
| 2026-03-01 | Form demo uses React Hook Form + Zod (not manual validation) | Sets the correct pattern for Cursor to follow when building forms |
| 2026-03-01 | Removed standalone `site-header.tsx` (navigation lives in `/setup` layout only) | Prevents confusion — old component had stale links pointing to wrong paths |

## What's Next

<!-- What are you planning to build or change next? -->

- [x] Set up Supabase anon key and Anthropic API key
- [x] Initialize git repo and connect to GitHub
- [x] Connect to Vercel for deployment
- [x] Set up Vercel CLI as deployment mechanism
- [x] Move setup pages to `/setup`, clean home page
- [x] Create Cursor rules for project management
- [x] Clean up patterns (useChat hook, React Hook Form + Zod, loading states)
- [x] Add component gallery table of contents
- [x] Remove unused site-header.tsx
- [ ] Decide on a hackathon project idea
- [ ] Start building the actual app

## Additional Context Documents

_None yet. As the project grows, additional documents may be created and listed here. See `project-context-protocol.mdc` for details._

---

*Last updated: 2026-03-01*
