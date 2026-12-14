# Muhammad Usman Khan — Portfolio

Personal software engineering portfolio built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Zod**.

## Highlights

- **Data-driven content:** Profile, projects, experience, skills, and open-source work live in `src/data/*.json` and are validated at build time via Zod schemas in `src/lib/schema.ts`.
- **Theme & accessibility:** Light/dark mode toggle with system preference detection, keyboard skip link, and reduced-motion support.
- **SEO ready:** Dynamic Open Graph preview card (`src/app/opengraph-image.tsx`), `sitemap.xml`, `robots.txt`, and JSON-LD structured data (`src/app/layout.tsx`).

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create an optimized production build
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint

## Environment Variables

- `NEXT_PUBLIC_SITE_URL` — Public site URL used for canonical metadata, Open Graph URLs, `sitemap.xml`, and `robots.txt` (defaults to `https://usman-khan-dev.vercel.app`).
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` *(optional)* — Google Search Console verification token.
