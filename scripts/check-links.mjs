import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, sep } from "node:path";

// Inspect the routes Astro actually emitted, including translated slugs.
const files = new Set(
  readdirSync("dist", { recursive: true }).map((file) =>
    file.split(sep).join("/"),
  ),
);
const home = readFileSync("dist/index.html", "utf8");
const canonical = home.match(
  /<link\b(?=[^>]*\brel="canonical")[^>]*\bhref="([^"]+)"/,
);
if (!canonical) throw new Error("Missing canonical URL on the homepage");
const origin = new URL(canonical[1]).origin;
const errors = new Set();
let pages = 0;

for (const file of files) {
  if (!file.endsWith(".html")) continue;
  pages++;
  const html = readFileSync(join("dist", file), "utf8");
  const base = new URL(file.replace(/index\.html$/, ""), origin);
  for (const [, href] of html.matchAll(
    /<(?:a|link)\s[^>]*?\bhref="([^"]+)"/g,
  )) {
    const url = new URL(href, base);
    if (url.origin !== origin) continue;
    const path = decodeURIComponent(url.pathname).slice(1).replace(/\/$/, "");
    const index = path ? path + "/index.html" : "index.html";
    if (files.has(index)) continue;
    if (!files.has(path) || !statSync(join("dist", path)).isFile()) {
      errors.add(file + " -> " + url.pathname);
    }
  }
}

if (errors.size) {
  process.stderr.write([...errors].join("\n") + "\n");
  process.exitCode = 1;
} else {
  process.stdout.write("Internal links OK across " + pages + " pages\n");
}
