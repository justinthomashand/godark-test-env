# Go Dark — Test Environment

Internal pathway viewer for validating Go Dark cell structure before authoring prose. Built per `/Users/justin/Desktop/GoDark/docs/GoDark-TestEnvironment.md`.

## Stack

- Next.js 14 (App Router) + TypeScript + Tailwind
- React Flow 11 for the Full Flowchart view
- Supabase (Postgres) for cells / cards / choices / notes
- Lucide for icons
- Vercel deployment, custom domain `godark.makeup`

## Getting started

```bash
npm install
cp .env.example .env.local      # fill in Supabase URL + anon key
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/                      Next.js App Router pages
components/               Shared UI components (CardNode, TilePill, etc.)
lib/supabase/             Supabase client + query helpers
styles/                   tokens.css + globals.css
```

## Companion docs (in /Users/justin/Desktop/GoDark/docs/)

- `GoDark-FoundationDecisions.md` — locked product decisions
- `GoDark-TestEnvironment.md` — tool spec
- `HANDOFF.md` (uploaded) — design tokens, component specs, animation specs

## Deployment

Pushes to `main` auto-deploy to Vercel → `godark.makeup`.
