// Writes one ready-made HTML file per page (plus sitemap, robots and 404) so search engines read the content directly.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = fileURLToPath(new URL("..", import.meta.url));
const dist = join(rootDir, "dist");
const { render, pages, notFound, site } = await import(pathToFileURL(join(rootDir, "dist-ssr/entry-server.js")).href);

const host = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) || "http://localhost:4173";
const base = host.replace(/\/+$/, "");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const abs = (p) => base + (p === "/" ? "/" : p);

function breadcrumbs(path) {
  if (path === "/") return null;
  const parts = path.split("/").filter(Boolean);
  const trail = [{ name: site.name, path: "/" }];
  parts.forEach((_, i) => {
    const p = "/" + parts.slice(0, i + 1).join("/");
    const meta = pages.find((x) => x.path === p);
    if (meta) trail.push({ name: meta.title.replace(`${site.name} | `, ""), path: p });
  });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
  };
}

function head(page) {
  const url = abs(page.path);
  const ld = [
    page.path === "/" && { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url, inLanguage: site.lang },
    !page.noindex && breadcrumbs(page.path),
    ...(page.jsonLd ?? []),
  ].filter(Boolean);
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    page.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${base}${site.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...ld.map((o) => `<script type="application/ld+json">${json(o)}</script>`),
  ].join("\n    ");
}

// The two Arabic fonts are needed for the first line of text on every page.
const fonts = (await readdir(join(dist, "assets"))).filter((f) => /arabic-wght-normal.*\.woff2$/.test(f) && /(alexandria|noto-sans-arabic)-arabic-/.test(f));
const preloads = fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join("\n    ");

const template = await readFile(join(dist, "index.html"), "utf8");
const build = (page) =>
  template
    .replace(/<html[^>]*>/, `<html lang="${site.lang}" dir="${site.dir}">`)
    .replace("<!--head-->", () => `${preloads}\n    ${head(page)}`)
    .replace("<!--app-->", () => render(page.path));

for (const page of pages) {
  const file = join(dist, page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, build(page));
}
await writeFile(join(dist, "404.html"), build(notFound));

const listed = pages.filter((p) => !p.noindex);
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `  <url><loc>${abs(p.path)}</loc></url>`).join("\n")}\n</urlset>\n`,
);
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
await rm(join(rootDir, "dist-ssr"), { recursive: true, force: true });
console.log(`pre-rendered ${pages.length} pages for ${base}`);
