# Smart Yard (scaffold)

This folder contains a starter Next.js (App Router) + Prisma scaffold for the "Smart Yard" project.

Quick steps:

1. Create a `.env` with `DATABASE_URL` and `JWT_SECRET`.
2. Install dependencies:

```bash
cd smart-yard
npm install
```

3. Generate Prisma client and run migrations (set up Postgres first):

```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Run dev server:

```bash
npm run dev
```

What is included:
- `prisma/schema.prisma` — DB models for `User`, `YardObject`, `ActivityLog`.
- `lib/prisma.ts`, `lib/auth.ts` — DB client and auth helpers (bcrypt + JWT).
- App API routes (App Router style): `app/api/auth/*`, `app/api/yard-objects`.
- A simple dashboard layout and `InteractiveMap` component using Framer Motion.

Notes:
- This is a scaffold to continue from. For production, integrate NextAuth.js (Credentials provider) or secure cookies for the JWT, add input validation, rate limiting, and server-side session management.
