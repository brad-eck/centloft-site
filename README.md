# Lotta site

Static pages for Lotta, an unreleased iPhone app. There is no server
code, database, form or email sending.

## Change something

You need Node.js 22.19 or later. Run `npm install` once.

1. Edit pages in `web/pages/`, styles in `web/static/styles.css`, or the app name,
   tagline, web address and contact email in `src/config.ts`.
2. Run `npm run build`. This rewrites `docs/`, so don't edit that folder by hand.
3. Commit your change together with `docs/`.

`siteUrl` and `contactEmail` are empty for now. Until you set them, pages show
`[PLACEHOLDER: contact email]` and link previews have no image.

If the app name changes, redraw `web/static/social.png` too, because the name is in the image.

`npm run dev` builds the site and serves it on your computer.

## Publish on GitHub Pages

In the repository, open **Settings > Pages**. Under **Build and deployment**, choose
**Deploy from a branch**, then branch `main` and folder `/docs`.

If the address includes the repository name, such as `username.github.io/my-repo/`, set
`basePath` in `src/config.ts` to `"/my-repo/"` and rebuild. Only the 404 page needs it.

## Moving to Cloudflare later

`wrangler.jsonc` and `web/static/_headers` are ready for Cloudflare Workers Static Assets.
GitHub Pages ignores them. Before the first deploy:

1. **Decide what happens to the current oopslater.com.** In December 2026 it served an older
   OopsLater site with `/privacy-policy.html`, `/terms-of-service.html` and `/contact.html`.
   Deploying replaces that site, so check whether an app or App Store listing still links
   to those pages.
2. **Set `siteUrl` and `contactEmail`** in `src/config.ts`, and send a test message to the
   address first. The support and privacy pages rely on it. In December 2026 oopslater.com
   had no mail (MX) records. If you use another domain, change it in `wrangler.jsonc` too.
3. **Fill in every `[PLACEHOLDER]`** in the privacy and terms pages. Then remove their
   "Draft" label, the notice below it and `"noindex": true`.
4. **Set `basePath` to `"/"`** in `src/config.ts` and run `npm run build`.
5. **Check these Cloudflare dashboard settings are off,** because they can add scripts or
   cookies to pages: Web Analytics, Email Address Obfuscation and Bot Fight Mode.

Then sign in and deploy:

```
npx wrangler login
npx wrangler deploy
```

After checking the live site, turn off GitHub Pages in the repository settings.

This repository never created a D1 database or Worker secrets. If you made any by hand for
the old waitlist idea, export any signups before deleting them.
