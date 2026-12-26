import { config } from "./config.ts";

export interface PageMeta {
  title: string;
  description: string;
  /** Public path, such as "/spend". Omit it for pages with no fixed URL. */
  path?: string;
  /** Ask search engines not to list the page. */
  noindex?: boolean;
  /** Show the full-height hills behind the top of the page. */
  hero?: boolean;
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
  kind: config.app.kind,
  tagline: config.app.tagline,
};

/** Replace {{key}} with a config value. An unknown key is an error. */
export function fill(template: string): string {
  return template.replace(/\{\{(.*?)\}\}/g, (_, key: string) => {
    const value = values[key.trim()];
    if (value === undefined) throw new Error(`Unknown template value: {{${key}}}`);
    return value;
  });
}

const email = escapeHtml(config.contactEmail);

/** HTML for {{contactLink}}: an email link, or a placeholder until an address is set. */
export const contactLink = email
  ? `<a href="mailto:${email}">${email}</a>`
  : "[PLACEHOLDER: contact email]";

/** Decorative background. Pages can draw it again with <use href="#hills">. */
const hills = `<svg class="hills" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="fade-1" class="hill-1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>
<linearGradient id="fade-2" class="hill-2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>
<linearGradient id="fade-3" class="hill-3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>
<linearGradient id="side"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.55" stop-color="#fff"/></linearGradient>
<mask id="soft-left" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#side)"/></mask>
<symbol id="hills" viewBox="0 0 852 690" preserveAspectRatio="xMaxYMin slice">
<circle cx="690" cy="200" r="275" fill="url(#fade-1)"/>
<path d="M230 275C370 235 440 160 575 160C700 160 760 255 852 300V520H230Z" fill="url(#fade-2)" mask="url(#soft-left)"/>
<path d="M430 440C570 430 600 297 750 297C795 297 825 308 852 320V690H430Z" fill="url(#fade-3)" mask="url(#soft-left)"/>
</symbol>
</defs>
<use href="#hills"/>
</svg>`;

/** Wrap page HTML in the shared layout. */
export function renderPage(meta: PageMeta, body: string): string {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const appName = escapeHtml(capitalize(config.app.name));
  const siteUrl = escapeHtml(config.siteUrl);
  const url = siteUrl && meta.path ? siteUrl + escapeHtml(meta.path) : "";
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    meta.noindex ? `<meta name="robots" content="noindex">` : "",
    url ? `<link rel="canonical" href="${url}">` : "",
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${appName}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    siteUrl ? `<meta property="og:image" content="${siteUrl}/social.png">` : "",
    siteUrl ? `<meta property="og:image:alt" content="An amount and what it was for, written in two fields">` : "",
    url ? `<meta property="og:url" content="${url}">` : "",
    `<meta name="twitter:card" content="${siteUrl ? "summary_large_image" : "summary"}">`,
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
<body${meta.hero ? ' class="has-hero"' : ""}>
${hills}
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header wrap">
<a class="site-name" href="/">${appName}</a>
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
</nav>${email ? `\n${contactLink}` : ""}
</footer>
</body>
</html>
`;
}
