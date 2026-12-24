import { config } from "./config.ts";

export interface PageMeta {
  title: string;
  description: string;
  /** Public path, such as "/spend". Omit it for pages with no fixed URL. */
  path?: string;
  /** Ask search engines not to list the page. */
  noindex?: boolean;
}

export function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const values: Record<string, string> = {
  name: config.app.name,
  Name: capitalize(config.app.name),
  tagline: config.app.tagline,
  siteName: config.siteName,
  contactEmail: config.contactEmail,
};

/** Replace {{key}} with a config value. An unknown key is an error. */
export function fill(template: string): string {
  return template.replace(/\{\{(.*?)\}\}/g, (_, key: string) => {
    const value = values[key.trim()];
    if (value === undefined) throw new Error(`Unknown template value: {{${key}}}`);
    return value;
  });
}

/** Wrap trusted HTML in the shared page. Escape any user input in `body` first. */
export function renderPage(meta: PageMeta, body: string): string {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const url = meta.path === undefined ? undefined : escapeHtml(config.siteUrl + meta.path);
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    meta.noindex ? `<meta name="robots" content="noindex">` : "",
    url ? `<link rel="canonical" href="${url}">` : "",
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${escapeHtml(config.siteName)}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:image" content="${escapeHtml(config.siteUrl)}/social.png">`,
    `<meta property="og:image:alt" content="An amount and what it was for, written in two fields">`,
    url ? `<meta property="og:url" content="${url}">` : "",
    `<meta name="twitter:card" content="summary_large_image">`,
  ].filter(Boolean);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
${head.join("\n")}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header wrap">
<a class="site-name" href="/">${escapeHtml(config.siteName)}</a>
</header>
<main id="main" class="wrap" tabindex="-1">
${body.trim()}
</main>
<footer class="site-footer wrap">
<nav aria-label="Footer">
<a href="/spend/">The app</a>
<a href="/spend/privacy/">Privacy</a>
<a href="/spend/terms/">Terms</a>
<a href="/spend/support/">Support</a>
</nav>
<a href="mailto:${escapeHtml(config.contactEmail)}">${escapeHtml(config.contactEmail)}</a>
</footer>
</body>
</html>
`;
}
