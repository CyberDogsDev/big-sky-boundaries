# Big Sky Boundaries

Website for Big Sky Boundaries, LLC, a fence contractor in Billings, Montana. Built by Cyber Dogs AI.

- Live: https://big-sky-boundaries.netlify.app (to move to bigskyboundaries.com)
- Stack: Astro 5 static site, plain CSS, Netlify hosting, Netlify Forms for the estimate form.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Deploy

The site is linked to the Netlify project `big-sky-boundaries`. From this folder:

```sh
npm run build
netlify deploy --prod --dir dist
```

## Where things live

- `src/data/site.ts` — business facts, nav, towns, fence types, and the projects gallery list. Most content edits happen here.
- `src/pages/` — one file per page. URLs always end in a slash.
- `src/layouts/Base.astro` — header, footer, sticky mobile call bar, LocalBusiness schema.
- `src/components/EstimateForm.astro` — the Netlify form (honeypot field is `bot-field`). Submissions show up under Forms in the Netlify dashboard; set a notification email there.
- `public/images/` — web-sized photos. Add a new job photo here and a row to `projects` in `site.ts`.
- `netlify.toml` — 301 redirects from the old WordPress URLs and cache headers.
- `research/current-site/` — screenshots, assets, and extracted text from the previous site.
