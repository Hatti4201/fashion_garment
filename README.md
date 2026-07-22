# Fashion Inspiration App

A local proof-of-concept web app for fashion designers to upload, classify, browse, search, filter, and annotate garment inspiration images.

This repository is currently at Phase 1: project foundation only. Upload, AI classification, search, filters, annotations, tests for those flows, and evaluation are intentionally not implemented yet.

## Setup

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run db:seed
npm run dev
```

Set `OPENAI_API_KEY` before the AI classification phase is implemented.

## Architecture

- Next.js App Router with TypeScript strict mode.
- SQLite stores image metadata through Prisma.
- Uploaded image files will be stored locally under `public/uploads`.
- Multi-value garment attributes are JSON-encoded strings in SQLite for the proof of concept.
- AI-generated fields and designer annotation fields are separate columns.

## Database

The initial schema uses one `GarmentImage` table matching the project spec. The seed file creates five representative completed records covering different garment types, styles, materials, locations, dates, and designer annotations.

## Phase 1 Trade-offs

- SQLite is used instead of a production database.
- Local file paths are stored, but real upload handling is deferred.
- JSON strings are used for array fields to keep the first schema small.
- No UI beyond a placeholder page.
- No AI provider code yet.
- No authentication, cloud storage, vector search, or image similarity search.

## Useful Commands

```bash
npm run lint
npm run test
npm run build
npm run prisma:migrate
npm run db:seed
```
