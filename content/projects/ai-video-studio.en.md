+++
title = "AI Video Studio"
linkTitle = "AI Video Studio"
description = "A dark, editing-suite-inspired workspace for scripts, storyboards, assets and finished films, built with Next.js 15, Prisma and Supabase."
date = 2026-05-13
weight = 20
[params]
  status = 'wip'
  stack = ['Next.js 15', 'React 19', 'TypeScript', 'Prisma', 'Supabase', 'Tailwind']
  repo = ''
  demo = ''
+++

I want AI Video Studio to take an idea all the way to a film in one workspace. The planned flow covers script generation, storyboards, images, video clips, the timeline, project management and sharing.

The hard part is **storing, revising and reusing what you generate**. It’s easy to make a few clips in a chat window. Can you still find the first version after seven rounds of changes?

## Technology choices

| Layer | Tools |
| --- | --- |
| Front end | Next.js 15 App Router / React 19 / TypeScript |
| Styling | TailwindCSS / shadcn-ui / Framer Motion |
| State | Zustand + React Query |
| Back end | Next.js Server Actions / Supabase |
| Data | PostgreSQL + Prisma |
| AI | OpenAI / Claude / Replicate SDXL / Runway / Kling |
| Deployment | Vercel / Supabase / Cloudflare |

Server Actions let me implement a long operation like generation without repeatedly defining interfaces across a separate client and service.

## Workspace layout

```
app/(marketing)/     Landing page, privacy and terms
app/(auth)/          Login and registration
app/(app)/dashboard  Projects and workspace
app/(community)/     Feed, posts and profiles
components/
  editor/            Script editor and novel analysis
  storyboard/        Storyboard canvas
  timeline/          Timeline
  assets/            Generated and uploaded files
```

The four route groups share a root layout. Each has its own loading and error boundaries, so a failed generation in the dashboard leaves the landing page intact.

## Demo mode

The entire workflow can run without a database. JSON files replace in-memory storage, and more than a dozen Server Actions use autosave. Data survives a restart.

{{< callout type="info" title="Why include a demo mode?" >}}
For a platform that needs five AI services and a database, **getting started on the first try** is the biggest obstacle. Demo mode lets people try the workflow before configuring their keys.
{{< /callout >}}

## Status

- [x] Accounts and middleware route protection
- [x] Script editor with editable fields, version history and inline renaming
- [x] Novel uploads and analysis of setting, characters, outline and scenes
- [x] Storyboard generation and canvas
- [x] Asset generation, uploads and batch downloads
- [x] Database-free demo mode
- [ ] Timeline and final export
- [ ] Tenant and team permissions
- [ ] Cost estimates before switching to live AI services
