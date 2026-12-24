# OopsLater site

Static pages for OopsLater and an unreleased iPhone app. The waitlist form is a preview:
it is disabled and sends nothing.

## Change something

You need Node.js 22.19 or later. Run `npm install` once.

1. Edit pages in `web/pages/`, styles in `web/static/styles.css`, or the app name,
   tagline and addresses in `src/config.ts`.
2. Run `npm run build`. This rewrites `docs/`, so don't edit that folder by hand.
3. Commit your change together with `docs/`.

`npm run dev` builds the site and serves it on your computer.

## Publish on GitHub Pages

In the repository, open **Settings > Pages**. Under **Build and deployment**, choose
**Deploy from a branch**, then branch `main` and folder `/docs`.

If the address includes the repository name, such as `username.github.io/my-repo/`, set
`basePath` in `src/config.ts` to `"/my-repo/"` and rebuild. Only the 404 page needs it.

`wrangler.jsonc` and `web/static/_headers` are for a later move to Cloudflare. GitHub
Pages ignores them.
