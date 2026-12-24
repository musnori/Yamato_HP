// プリレンダリング対象ルートとサイトマップ情報。
// src/App.jsx の Route 定義と同期させること（ルート追加時はここにも追加する）。
// pageKey は src/config/seo.js の PAGE_SEO のキー。

export const ROUTES = [
  { path: "/", pageKey: "home", sitemap: { changefreq: "weekly", priority: "1.0" } },
  { path: "/products", pageKey: "products", sitemap: { changefreq: "weekly", priority: "0.9" } },
  { path: "/services", pageKey: "services", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/company", pageKey: "company", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/access", pageKey: "access", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/contact", pageKey: "contact", sitemap: { changefreq: "monthly", priority: "0.9" } },
  { path: "/contact/thanks", pageKey: "contactThanks", sitemap: null },
  { path: "/stock", pageKey: "stock", sitemap: { changefreq: "weekly", priority: "0.8" } },
  { path: "/collection", pageKey: "collection", sitemap: { changefreq: "monthly", priority: "0.5" } },
  { path: "/president-blog", pageKey: "presidentBlog", sitemap: null },
  { path: "/association", pageKey: "association", sitemap: { changefreq: "monthly", priority: "0.6" } },
  { path: "/sustainability", pageKey: "sustainability", sitemap: { changefreq: "monthly", priority: "0.6" } },
  { path: "/privacy", pageKey: "privacy", sitemap: { changefreq: "yearly", priority: "0.3" } },
  { path: "/hyogo", pageKey: "hyogo", sitemap: { changefreq: "monthly", priority: "0.9" } },
  { path: "/faq", pageKey: "faq", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/knowledge", pageKey: "knowledgeIndex", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/knowledge/sodium-hypochlorite-storage", pageKey: "knowledgeSodiumHypochloriteStorage", ogType: "article", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/knowledge/sodium-hypochlorite-decomposition", pageKey: "knowledgeSodiumHypochloriteDecomposition", ogType: "article", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/knowledge/calcium-chloride-hygroscopic", pageKey: "knowledgeCalciumChlorideHygroscopic", ogType: "article", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/knowledge/small-lot-manufacturing", pageKey: "knowledgeSmallLotManufacturing", ogType: "article", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/knowledge/hydrogen-peroxide-handling", pageKey: "knowledgeHydrogenPeroxideHandling", ogType: "article", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/knowledge/citric-acid-usage", pageKey: "knowledgeCitricAcidUsage", ogType: "article", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/knowledge/ethanol-properties", pageKey: "knowledgeEthanolProperties", ogType: "article", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/knowledge/hydrochloric-acid-safety", pageKey: "knowledgeHydrochloricAcidSafety", ogType: "article", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/knowledge/pac-coagulant", pageKey: "knowledgePacCoagulant", ogType: "article", sitemap: { changefreq: "monthly", priority: "0.7" } },
  { path: "/products/methanol", pageKey: "productMethanol", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/toluene", pageKey: "productToluene", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/acetone", pageKey: "productAcetone", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/sodium-hydroxide", pageKey: "productSodiumHydroxide", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/hydrochloric-acid", pageKey: "productHydrochloricAcid", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/sulfuric-acid", pageKey: "productSulfuricAcid", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/isopropyl-alcohol", pageKey: "productIsopropylAlcohol", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/ethanol", pageKey: "productEthanol", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/sodium-hypochlorite", pageKey: "productSodiumHypochlorite", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/hydrogen-peroxide", pageKey: "productHydrogenPeroxide", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/citric-acid", pageKey: "productCitricAcid", sitemap: { changefreq: "monthly", priority: "0.8" } },
  { path: "/products/calcium-chloride", pageKey: "productCalciumChloride", sitemap: { changefreq: "monthly", priority: "0.8" } },
];

// dist/404.html として出力する404ページ
export const NOT_FOUND_ROUTE = { path: "/404", pageKey: "notFound", noindex: true, sitemap: null };
