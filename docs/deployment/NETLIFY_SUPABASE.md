# Netlify + Supabase Deployment

This project uses Prisma with PostgreSQL in production.

## 1. Create a Supabase database

Create a Supabase project, then copy the Postgres connection string from the database settings.

Use the pooled connection string for Netlify if Supabase provides one.

## 2. Configure Netlify

In Netlify, add this site environment variable:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/postgres
```

The variable must be available to Builds and Functions.

## 3. Initialize the database

Run these commands locally with `DATABASE_URL` pointing at Supabase:

```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

## 4. Deploy

Push to GitHub and trigger a Netlify deploy.

The build command is:

```bash
npm run build
```

`npm run build` runs `prisma generate` before `next build`.

## Feishu Sync Path

For Feishu automation, write Feishu product rows into the Supabase database through a protected API route or scheduled sync script. The public pages are dynamic, so product changes in the database can show without rebuilding the site.
