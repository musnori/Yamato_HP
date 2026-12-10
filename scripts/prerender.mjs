import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { render } from "../.prerender-server/entry-server.js";
import { ROUTES, NOT_FOUND_ROUTE } from "../src/seo/routes.js";
import { SITE_URL, PAGE_SEO, OG_DEFAULTS } from "../src/config/seo.js";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 注入対象のタグを既存HTMLから全て除去する。
// index.htmlのmetaタグは複数行に分かれているものがあり、
// 単純な文字列一致では置換できず重複の原因になるため、
// 属性の並びや改行に依存しないパターンで除去してから注入する。
const MANAGED_TAG_PATTERNS = [
  /<title>[^<]*<\/title>/g,
  /<meta\b[^>]*\bname="description"[^>]*>/g,
  /<meta\b[^>]*\bname="keywords"[^>]*>/g,
  /<meta\b[^>]*\bname="robots"[^>]*>/g,
  /<meta\b[^>]*\bname="twitter:title"[^>]*>/g,
  /<meta\b[^>]*\bname="twitter:description"[^>]*>/g,
  /<meta\b[^>]*\bname="twitter:image"[^>]*>/g,
  /<link\b[^>]*\brel="canonical"[^>]*>/g,
  /<meta\b[^>]*\bproperty="og:title"[^>]*>/g,
  /<meta\b[^>]*\bproperty="og:description"[^>]*>/g,
  /<meta\b[^>]*\bproperty="og:url"[^>]*>/g,
  /<meta\b[^>]*\bproperty="og:type"[^>]*>/g,
  /<meta\b[^>]*\bproperty="og:image"[^>]*>/g,
];

function stripManagedTags(html) {
  let out = html;
  for (const pattern of MANAGED_TAG_PATTERNS) {
    out = out.replace(pattern, "");
  }
  return out;
}

function applySeo(html, route) {
  const seo = PAGE_SEO[route.pageKey] || PAGE_SEO.home;
  const canonical = route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  const ogType = route.ogType || OG_DEFAULTS.type;
  const ogImage = seo.ogImage || `${SITE_URL}/og-image.png`;
  const noindex = Boolean(route.noindex);

  const tags = [
    `<title>${escapeAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
  ];
  if (seo.keywords) {
    tags.push(`<meta name="keywords" content="${escapeAttr(seo.keywords)}" />`);
  }
  if (noindex) {
    tags.push(`<meta name="robots" content="noindex" />`);
  } else {
    tags.push(`<link rel="canonical" href="${escapeAttr(canonical)}" />`);
  }
  tags.push(
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:type" content="${escapeAttr(ogType)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
  );

  const block = tags.map((tag) => `    ${tag}`).join("\n");
  return stripManagedTags(html).replace("</head>", `${block}\n  </head>`);
}

function injectAppHtml(html, appHtml) {
  return html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

async function writeRoute(template, route, outFile) {
  const appHtml = render(route.path);
  const html = injectAppHtml(applySeo(template, route), appHtml);
  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, html, "utf-8");
  console.log(`[prerender] ${route.path} -> ${path.relative(rootDir, outFile)}`);
}

async function buildSitemap() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = ROUTES.filter((route) => route.sitemap).map((route) => {
    const loc = route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${route.sitemap.changefreq}</changefreq>`,
      `    <priority>${route.sitemap.priority}</priority>`,
      "  </url>",
    ].join("\n");
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
  await writeFile(path.join(distDir, "sitemap.xml"), xml, "utf-8");
  console.log(`[prerender] sitemap.xml (${urls.length} urls)`);
}

async function main() {
  const template = await readFile(path.join(distDir, "index.html"), "utf-8");

  for (const route of ROUTES) {
    const outFile =
      route.path === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.path.slice(1), "index.html");
    await writeRoute(template, route, outFile);
  }

  await writeRoute(template, NOT_FOUND_ROUTE, path.join(distDir, "404.html"));
  await buildSitemap();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
