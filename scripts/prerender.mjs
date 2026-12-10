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

function replaceTag(html, pattern, replacement) {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace("</head>", `    ${replacement}\n  </head>`);
}

function applySeo(html, route) {
  const seo = PAGE_SEO[route.pageKey] || PAGE_SEO.home;
  const canonical = route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  const ogType = route.ogType || OG_DEFAULTS.type;
  const noindex = Boolean(route.noindex);

  let out = html;
  out = replaceTag(out, /<title>[^<]*<\/title>/, `<title>${escapeAttr(seo.title)}</title>`);
  out = replaceTag(
    out,
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`
  );
  if (seo.keywords) {
    out = replaceTag(
      out,
      /<meta name="keywords"[^>]*>/,
      `<meta name="keywords" content="${escapeAttr(seo.keywords)}" />`
    );
  }
  if (noindex) {
    out = out.replace(/\s*<link rel="canonical"[^>]*>/, "");
    out = replaceTag(
      out,
      /<meta name="robots"[^>]*>/,
      `<meta name="robots" content="noindex" />`
    );
  } else {
    out = replaceTag(
      out,
      /<link rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${escapeAttr(canonical)}" />`
    );
  }

  const ogTags = [
    ["og:title", seo.title],
    ["og:description", seo.description],
    ["og:url", canonical],
    ["og:type", ogType],
    ["og:image", seo.ogImage],
  ];
  for (const [property, content] of ogTags) {
    out = replaceTag(
      out,
      new RegExp(`<meta property="${property}"[^>]*>`),
      `<meta property="${property}" content="${escapeAttr(content)}" />`
    );
  }

  const twitterTags = [
    ["twitter:title", seo.title],
    ["twitter:description", seo.description],
    ["twitter:image", seo.ogImage],
  ];
  for (const [name, content] of twitterTags) {
    out = replaceTag(
      out,
      new RegExp(`<meta name="${name}"[^>]*>`),
      `<meta name="${name}" content="${escapeAttr(content)}" />`
    );
  }

  return out;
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
