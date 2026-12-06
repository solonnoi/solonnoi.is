// After `vite build`: copy dist/index.html into dist/work/<slug>/index.html for
// every case study, so /work/<slug> loads on any static server without needing
// an SPA rewrite rule. Slugs are read from src/data/content.ts.
import { readFileSync, mkdirSync, copyFileSync } from "node:fs";

const content = readFileSync("src/data/content.ts", "utf8");
const slugs = [...content.matchAll(/^\s*slug:\s*"([a-z0-9-]+)"/gm)].map((m) => m[1]);

for (const slug of slugs) {
  mkdirSync(`dist/work/${slug}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/work/${slug}/index.html`);
}
console.log(`spa-routes: wrote ${slugs.length} route(s): ${slugs.map((s) => `/work/${s}`).join(", ")}`);
