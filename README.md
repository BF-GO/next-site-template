# Next Site Template

Universal `Next.js` starter for content websites and frontend apps that use an external backend API.

## Included

- `Next.js` App Router
- `TypeScript`
- `Tailwind CSS v4`
- `ESLint` + `Prettier`
- `next-intl` with `en` and `ru`
- reusable UI primitives
- SEO helpers, `robots.ts`, `sitemap.ts`
- generic localized page stubs
- external API client pattern in `src/lib/api.ts`
- App Router `error.tsx`, `loading.tsx` and `global-error.tsx`
- GitHub Actions CI for lint, typecheck and build

## Quick Start

1. Install dependencies:

```bash
pnpm install
```

This template expects:

- `pnpm@10.29.3`
- `Node.js >= 20`

2. Copy the environment file:

```bash
cp .env.example .env.local
```

3. Start the dev server:

```bash
pnpm dev
```

## Environment Variables

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3001
```

- `NEXT_PUBLIC_SITE_URL` is used for canonical URLs, sitemap and metadata.
- `NEXT_PUBLIC_API_URL` is used by the generic external API client.

## Scripts

- `pnpm dev` - run development server
- `pnpm build` - create production build
- `pnpm start` - run production server
- `pnpm lint` - run ESLint
- `pnpm lint:fix` - auto-fix lint issues
- `pnpm typecheck` - run TypeScript checks
- `pnpm check` - run lint, typecheck and build in one command
- `pnpm format` - format files with Prettier
- `pnpm format:check` - verify formatting

## Project Structure

```text
src/
  app/
    [locale]/
      page.tsx
      about/page.tsx
      features/page.tsx
      pricing/page.tsx
      blog/page.tsx
      contacts/page.tsx
      layout.tsx
      not-found.tsx
    robots.ts
    sitemap.ts
  components/
    layout/
    sections/
    shared/
    ui/
  config/
    navigation.ts
    routes.ts
    site.ts
  i18n/
    navigation.ts
    request.ts
    routing.ts
  lib/
    api.ts
    metadata.ts
    utils.ts
  messages/
    en.json
    ru.json
  types/
    api.ts
    site.ts
```

## How To Adapt

- replace `siteConfig` in `src/config/site.ts`
- update navigation in `src/config/navigation.ts`
- replace localized copy in `src/messages/*.json`
- customize or replace page stubs under `src/app/[locale]`
- connect the frontend to your backend via `src/lib/api.ts`

## Create A New Project From This Template

1. Use this repository as a GitHub template or clone it into a new project folder.
2. Rename the package in `package.json`.
3. Update `src/config/site.ts` with your project name, description and public site URL.
4. Replace default localized copy in `src/messages/en.json` and `src/messages/ru.json`.
5. Configure `.env.local` for your backend.
6. Run `pnpm check` before the first push.

## First Files To Edit

Start with these files when adapting the template:

- `package.json`
- `src/config/site.ts`
- `src/config/navigation.ts`
- `src/messages/en.json`
- `src/messages/ru.json`
- `.env.local`

## Add A New Page

1. Add a route to `src/config/routes.ts`.
2. Add a navigation item in `src/config/navigation.ts` if the page should be visible in the main menu.
3. Create the localized route file under `src/app/[locale]/...`.
4. Add localized metadata and copy in `src/messages/*.json`.
5. If the page should appear in SEO output, include it in the sitemap route config.

## Add A New Locale

1. Add the locale to `src/config/site.ts`.
2. Update `src/i18n/routing.ts` if you need a different default locale or prefix behavior.
3. Create a new message file in `src/messages`.
4. Update any locale-specific content or formatting assumptions.
5. Run `pnpm check` to verify the new locale renders correctly.

## Connect Your Backend API

1. Set `NEXT_PUBLIC_API_URL` in `.env.local`.
2. Reuse `apiFetch` from `src/lib/api.ts` in server or client code.
3. Keep backend-specific endpoint names and DTO shapes out of the template core when possible.
4. If you need auth headers or cookies, extend `apiFetch` in one place instead of duplicating `fetch` logic across pages.

## API Pattern

This template assumes:

- `Next.js` is used as the frontend
- your real backend lives outside the template
- data is fetched directly from the external API

By default, the template does not include `src/app/api`.

## Validation

Before using the template as a starter, run:

```bash
pnpm check
```
