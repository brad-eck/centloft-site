/**
 * Builds web/ into docs/, which GitHub Pages can serve and Cloudflare can deploy later.
 * Links in the source start with "/"; the output uses relative ones, so it works in a subfolder.
 * Each page in web/pages starts with an HTML comment holding its JSON metadata.
 */
import { cpSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { config } from "../src/config.ts";
import { contactLink, escapeHtml, fill, renderPage, type PageMeta } from "../src/layout.ts";

const root = join(import.meta.dirname, "..");
const pagesDir = join(root, "web/pages");
const outDir = join(root, "docs");

rmSync(outDir, { recursive: true, force: true });
cpSync(join(root, "web/static"), outDir, { recursive: true });

const css = readFileSync(join(root, "web/static/styles.css"), "utf8");

const files = globSync("**/*.html", { cwd: pagesDir }).sort();
for (const file of files) {
  const source = readFileSync(join(pagesDir, file), "utf8");
  const match = source.match(/^<!--(.*?)-->/s);
  if (!match?.[1]) throw new Error(`${file}: missing the metadata comment on the first line`);

  const meta = JSON.parse(match[1]) as PageMeta;
  if (!meta.title || !meta.description) throw new Error(`${file}: needs a title and description`);
  meta.title = fill(meta.title);
  meta.description = fill(meta.description);

  // Config values are plain text, so escape them. {{contactLink}} is already HTML.
  const body = source.slice(match[0].length).replace(/\{\{.*?\}\}/g, (tag) =>
    tag === "{{contactLink}}" ? contactLink : escapeHtml(fill(tag)),
  );

  const outFile = join(outDir, file);
  mkdirSync(dirname(outFile), { recursive: true });
  let html = renderPage(meta, body);
  let prefix = "../".repeat(file.split(/[\\/]/).length - 1) || "./";
  if (file === "404.html") {
    // Served at unknown depths, so it carries its own styles and needs the base path.
    prefix = config.basePath;
    html = html.replace('<link rel="stylesheet" href="/styles.css">', () => `<style>\n${css}</style>`);
  }
  writeFileSync(outFile, html.replace(/(href|src)="\//g, (_, attr: string) => `${attr}="${prefix}`));
}
console.log(`Built ${files.length} pages into docs/`);
