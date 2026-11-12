# Old site backup — bigskyboundaries.com (WordPress)

Full public snapshot of the previous WordPress/Divi site on WP Engine, taken 2026-11-12. Kept so the old site can be restored on Netlify at any time.

## What's here

- `site/` — deploy-ready static copy. Every page, image, stylesheet, script, and font from the live site, with links rewritten to root-relative so it works on any domain.
- `bigskyboundaries.com-raw-mirror-2026-11-12.zip` — the untouched crawl, before the two edits below.
- `crawl-log.json` — every URL fetched, with status.
- `netlify.toml` — publish `site/`, no build step.

## Deploy

```sh
cd old-site
netlify deploy --prod --dir site     # link to a separate Netlify site first, not big-sky-boundaries
```

## Changes from the live site (in `site/` only)

1. The contact form (Gravity Forms, posts back to WordPress) is now a Netlify Form named `contact` that redirects to `/thank-you/`. Submissions appear under Forms in the Netlify dashboard; set a notification email there. Required fields are now checked in the browser, since Gravity Forms did that check on the server.
2. Removed the Cloudflare bot-check script WP Engine injects into every page (it only works behind their Cloudflare).

## Limits

- This is the public site, not a WordPress backup. The database, admin, plugins' server code, and past form entries are not included; those need a WP Engine backup from the WP Engine portal.
- The header search box submits to `/?s=` and does nothing on a static host.
- Google Analytics tag (G-JR9QEEP0HH) is still embedded.
