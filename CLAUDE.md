# OopsLater site

**Current stage:** static markup only, previewed on GitHub Pages. The waitlist form is
disabled and there is no Worker, database or email yet. Do not enable the form until the
signup backend exists. The rules below apply to both stages.

A small site and waitlist for an unreleased iPhone app, on one Cloudflare Workers
project with Static Assets. TypeScript, plain HTML and CSS, no front-end framework.

## Privacy rules

These are promises to visitors. Do not weaken them without the owner's explicit approval.

- No analytics, tracking pixels, cookies or third-party scripts. Self-host any fonts.
- Never store IP addresses.
- Never log email addresses or form contents. Logs must not contain tokens or full
  URLs of email links either. Keep Workers `observability` disabled.
- No public admin page or admin API. Exports run only through a local script using wrangler.
- Store only a hash of each confirmation token. Tokens expire after 7 days.
- Opening an email link must never change data. Confirming takes a POST from a button.
- The signup form gives the same response whether or not an address is already listed.
- Send at most one confirmation email per address in 10 minutes.
- Every email links to a way to unsubscribe and delete the signup. Monthly emails must
  also include the mailing address from config.
- Keep open and click tracking off in Resend.
- Validate all input on the server, limit field lengths and use parameterized queries.
- Secrets live in Wrangler secrets and the git-ignored `.dev.vars`. Never commit them,
  print them or ask for them in chat. Never commit exported signups.

## Content rules

- The app has no final name; "Centloft" is temporary. Name, tagline and addresses come only
  from `src/config.ts`. In pages use `{{name}}` mid-sentence, `{{Name}}` at the start of one,
  and `{{kind}}` for what the app is ("a private spending tracker").
- Say clearly that the app is not released yet.
- Privacy and terms are drafts with a visible "Draft" label. Do not invent legal claims
  or facts: write `[PLACEHOLDER]` where the owner must supply wording.
- Pages must work on a phone, in dark mode, by keyboard, and with JavaScript off.

## Visual style

Warm off-white, forest green, sage hills, pill buttons and large rounded cards, with system
fonts. Use the variables at the top of `web/static/styles.css` and keep text contrast at
4.5:1 or better in light and dark. Don't show app features that aren't confirmed.

## Layout

- `src/config.ts`: settings that are safe to publish
- `src/layout.ts`: shared page shell, for the build and the Worker
- `web/pages/`: page bodies, with JSON metadata in the first comment
- `web/static/`: files copied as they are, including `_headers`
- `scripts/build.ts`: builds `web/` into `docs/`. `docs/` is generated but committed,
  because GitHub Pages serves it. Never edit it by hand; rebuild after every change.
- In page sources, start internal links with `/`. The build makes them relative.

## Commands

- `npm run dev`: build and serve locally. Run it again after changing a page.
- `npm run build`: build only
- `npm run check`: type check

The owner reviews between steps. Do not deploy, or run remote database commands, unless asked.
