# Beacon Product Studio

Premium, minimal, bilingual (Spanish/English) website for Beacon Product Studio — a digital product studio focused on custom software, AI & automation, and Open Finance & payments.

## Tech stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**

## Project structure

```
src/
  app/              # Next.js App Router (layout, page, globals.css)
  components/       # Reusable UI (Navbar, Hero, sections, Footer)
  context/          # LanguageContext for ES/EN switching
  lib/              # translations.ts, constants.ts
```

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com), import the GitHub repository.
3. Use the default settings (framework: Next.js, build: `next build`, output: default).
4. Deploy. Optionally set the production domain to `beaconproductstudio.com` in Vercel project settings.

## Edit content

- **Translations (Spanish & English):** Edit `src/lib/translations.ts`. Keys are grouped by section (`nav`, `hero`, `capabilities`, `services`, etc.). Use the same key path in components with `t('section.key')` or `translations.section.key`.
- **Contact info (email, phone, domain):** Edit `src/lib/constants.ts`. Update `CONTACT` and `SITE` so they stay in sync across the site.

## License

Private. All rights reserved — Beacon Product Studio.
