# Asakai.id Development Guide

## Application boundaries

- `asakai-web` is the Vercel-hosted Next.js frontend.
- The corporate website remains at `/`; the editorial portal is mounted at `/media`.
- `asakai_media` is the NUC-hosted backend API and media service.
- The only public backend hostname is `https://media-api.asakai.id`.
- Vercel must call the backend through HTTPS API routes. It must never connect directly to PostgreSQL.
- PostgreSQL and media storage remain on the HomeServer. Do not reset, reseed, or migrate production data as part of frontend work.

## Media routing

- Browser-facing API requests use same-origin paths under `/media/api/`.
- Public API: `/media/api/public/*` rewrites to backend `/api/v1/public/*`.
- Admin API: `/media/api/admin/*` rewrites to backend `/api/v1/admin/*`.
- Auth: `/media/api/auth/*` rewrites to backend `/api/auth/*`.
- Do not add `/v1` to browser-facing paths; the rewrite supplies it.
- Uploaded media is served through `/media/assets/{storageKey}`.
- Next.js rewrites proxy these paths to `media-api.asakai.id`.
- The backend origin is configured in `app/media/lib/config.ts` and `next.config.mjs`.
- Do not reintroduce the retired `media.asakai.id` or `asakaimedia.caldev.my.id` UI hostnames.

## Editorial access

- Public editorial pages are available without an account.
- `/media/login` is the administrator login.
- Customer registration, customer profiles, and customer dashboards are not part of the current product.
- The admin CMS publishes immediately; do not add a draft workflow unless explicitly requested.
- Article images must be uploaded through the authenticated admin API.

## Development checks

Use Node.js 24 (or the supported Node.js version in `package.json`):

- `npm ci`
- `npm run dev`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run check` runs typecheck, tests, and a production build.

The API repository also provides `npm run typecheck`, `npm run lint`, and `npm run db:validate`. Database migration commands are operational actions and must not be run against production without a reviewed migration and backup.

## Release discipline

- `main` is the production source branch.
- `integration/asakai-media` is the integration/preview branch.
- Keep recovery work isolated until its checks pass; never force-push.
- Stage only explicit paths. Do not use `git add -A` for incident recovery.
- A successful local build is not permission to deploy production.
- Do not change the corporate homepage or redesign Media without the owner's explicit direction.
- SEO metadata, canonical URLs, hreflang, robots, and sitemap are maintained in the separate SEO workstream; avoid changing them during non-SEO recovery work.
