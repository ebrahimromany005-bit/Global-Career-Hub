# Global Career & Migration Guide

## Overview

A comprehensive global web platform helping users find jobs in the USA & Europe, discover scholarships at top universities, explore immigration pathways, apply directly, and track applications. Includes an AI assistant (CareerBot) powered by Anthropic Claude.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (career-guide artifact at `/`)
- **API framework**: Express 5 (api-server artifact at `/api`)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **AI**: Anthropic Claude (claude-haiku-4-5) via Replit AI Integrations
- **Build**: esbuild (CJS bundle)

## Architecture

- `artifacts/career-guide/` — React + Vite frontend (previewPath: `/`)
- `artifacts/api-server/` — Express API server (previewPath: `/api`)
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth)
- `lib/api-client-react/` — Generated React Query hooks
- `lib/api-zod/` — Generated Zod validation schemas
- `lib/db/` — Drizzle ORM schema and database connection

## Database Tables

- `jobs` — Job listings (15 seeded)
- `scholarships` — Scholarship opportunities (10 seeded)
- `immigration_programs` — Immigration programs (10 seeded)
- `applications` — User application tracking
- `blog_posts` — Blog articles (6 seeded with rich content)

## Features

- **Jobs**: Search/filter by country, category, salary, visa sponsorship
- **Scholarships**: Filter by level, field, funding type, country
- **Immigration**: Filter by country and program type
- **Applications Tracker**: Track status (Applied/In Review/Accepted/Rejected)
- **Blog**: 6 original articles on jobs, scholarships, immigration
- **World Map**: Visual opportunity hotspot by country
- **CareerBot**: AI assistant for career and immigration questions
- **Premium Page**: 3 premium features showcased with pricing
- **Legal Pages**: About, Privacy Policy, Terms of Service

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Contact

minabwyhffj@gmail.com
