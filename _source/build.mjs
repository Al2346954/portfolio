// Builds the portfolio site as plain static files, no scripts: home, one page per problem, shared CSS, sitemap.
//   npm run build    -> dist/live/
//   npm run deploy   -> builds, then copies dist/live/ into the repo root, which GitHub Pages serves
// The look comes from the design system repo. Set DS_DIR to its folder; by default it is expected beside this repo.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const DS = resolve(process.env.DS_DIR || "../../albert-design-system");
const URL_LIVE = "https://al2346954.github.io/portfolio/";
const NAME = "Albert Nambiaparambil Grashious";
const HOME_TITLE = `${NAME}, product designer`;
// The home description is made of lines already on the page, in Albert's own words.
const HOME_DESCRIPTION = "Product designer · Discovery and prototyping. Madrid, Spain. I start from evidence, prototype early at the fidelity each question needs, and let teams experience an idea before investing in it.";

execFileSync("node_modules/.bin/esbuild", ["src/render.tsx", "--bundle", "--platform=node", "--jsx=automatic", `--alias:@ds=${DS}/components`, "--alias:react=./node_modules/react", "--alias:react-dom=./node_modules/react-dom", "--outfile=dist/render.cjs", "--log-level=warning"], { stdio: "inherit" });
const pages = JSON.parse(execFileSync("node", ["dist/render.cjs"], { encoding: "utf8", maxBuffer: 1 << 26 }));

const font = (pkg) => readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${pkg}-latin-wght-normal.woff2`).toString("base64");
const face = (family, pkg) => `@font-face{font-family:"${family}";font-style:normal;font-weight:200 800;font-display:swap;src:url(data:font/woff2;base64,${font(pkg)}) format("woff2")}`;
const css = [
  face("Atkinson Hyperlegible Next", "atkinson-hyperlegible-next"),
  face("Atkinson Hyperlegible Mono", "atkinson-hyperlegible-mono"),
  readFileSync(`${DS}/tokens/tokens.css`, "utf8"),
  readFileSync(`${DS}/components/components.css`, "utf8"),
  readFileSync("src/site.css", "utf8"),
].join("\n");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const document = ({ head, body }) => `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n${head}\n</head>\n<body>\n${body}\n</body>\n</html>\n`;

mkdirSync("dist/live/assets", { recursive: true });
writeFileSync("dist/live/assets/site.css", css);
for (const f of readdirSync("assets")) copyFileSync(`assets/${f}`, `dist/live/assets/${f}`);
writeFileSync("dist/live/favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#111111"/><text x="16" y="23" text-anchor="middle" font-family="Verdana, Arial, sans-serif" font-weight="700" font-size="20" fill="#ffffff">A</text></svg>\n`);
const person = { "@context": "https://schema.org", "@type": "Person", name: NAME, jobTitle: "Product designer", email: "albert.gracious@gmail.com", url: URL_LIVE, address: { "@type": "PostalAddress", addressLocality: "Madrid", addressCountry: "ES" } };
for (const page of pages) {
  const isHome = page.path === "";
  const up = isHome ? "" : "../";
  const title = isHome ? HOME_TITLE : `${page.title} · ${NAME}`;
  const description = esc(isHome ? HOME_DESCRIPTION : page.description);
  const url = URL_LIVE + page.path;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">`,
    `<meta property="og:type" content="${isHome ? "profile" : "article"}">`,
    `<meta property="og:site_name" content="${NAME}">`,
    `<meta property="og:title" content="${esc(isHome ? HOME_TITLE : page.title)}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${URL_LIVE}og.png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    isHome ? `<script type="application/ld+json">${JSON.stringify(person)}</script>` : `<meta name="author" content="${NAME}">`,
    `<link rel="stylesheet" href="${up}assets/site.css">`,
  ].join("\n");
  mkdirSync(`dist/live/${page.path}`, { recursive: true });
  writeFileSync(`dist/live/${page.path}index.html`, document({ head, body: page.html }));
  console.log(`dist/live/${page.path}index.html`);
}
const today = new Date().toISOString().slice(0, 10);
const urls = pages.map((p) => `  <url>\n    <loc>${URL_LIVE}${p.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join("\n");
writeFileSync("dist/live/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
