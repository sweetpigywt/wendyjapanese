// Generate per-language homepage entry pages (dist/ja/index.html etc.) from
// dist/index.html so each language has its own indexable URL with matching
// title/meta/canonical. Titles/descriptions are read from src/i18n/i18n.tsx
// (dictionary order: zh, en, ja, fr) to avoid a second copy drifting.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const langs = ["zh", "en", "ja", "fr"];
const htmlLang = { zh: "zh-CN", en: "en", ja: "ja", fr: "fr" };

const i18n = readFileSync(join(root, "src/i18n/i18n.tsx"), "utf8");
const titles = [...i18n.matchAll(/siteTitle: "([^"]+)"/g)].map((m) => m[1]);
const descs = [...i18n.matchAll(/siteDescription: "([^"]+)"/g)].map((m) => m[1]);
if (titles.length !== 4 || descs.length !== 4) {
  throw new Error(`gen-lang-pages: expected 4 titles/descriptions, got ${titles.length}/${descs.length}`);
}

const base = readFileSync(join(root, "dist/index.html"), "utf8");
langs.forEach((lang, i) => {
  let html = base;
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${htmlLang[lang]}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${titles[i]}</title>`);
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="https://hananihongo.com/${lang}/" />`
  );
  // description + og/twitter description all carry the zh text in base
  html = html.split(descs[0]).join(descs[i]);
  html = html.split(titles[0]).join(titles[i]);
  // Pin the language before the bundle runs; URL language wins over storage.
  html = html.replace(
    "</head>",
    `    <script>try{localStorage.setItem("lang","${lang}")}catch(e){}</script>\n  </head>`
  );
  const dir = join(root, "dist", lang);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
  console.log(`gen-lang-pages: dist/${lang}/index.html`);
});
