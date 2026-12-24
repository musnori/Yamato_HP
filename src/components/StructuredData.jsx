import { SITE_URL, COMPANY_INFO, PAGE_SEO } from "../config/seo";

/**
 * 構造化データ（JSON-LD）を宣言的にレンダリングするコンポーネント群。
 * SSR（プリレンダリング）時にも出力されるため、JSを実行しない
 * AIクローラーや検索エンジンにもそのまま読み取れる。
 */

const ORG_ID = `${SITE_URL}/#organization`;

function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/**
 * Organization + LocalBusiness 構造化データ（全ページ共通、Layoutで描画）
 */
export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    name: COMPANY_INFO.name,
    alternateName: COMPANY_INFO.nameEn,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}${COMPANY_INFO.logo}`,
    },
    image: `${SITE_URL}${COMPANY_INFO.logo}`,
    telephone: "+81-79-281-0671",
    faxNumber: "+81-79-224-1870",
    foundingDate: COMPANY_INFO.founded,
    address: {
      "@type": "PostalAddress",
      addressCountry: "JP",
      addressRegion: COMPANY_INFO.addressRegion,
      addressLocality: COMPANY_INFO.addressLocality,
      streetAddress: COMPANY_INFO.streetAddress,
      postalCode: COMPANY_INFO.postalCode.replace("〒", ""),
    },
    areaServed: COMPANY_INFO.areaServed.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    geo: {
      "@type": "GeoCoordinates",
      latitude: 34.8284058,
      longitude: 134.6956322,
    },
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "16:30",
      },
    ],
    description:
      "1933年創業、兵庫県姫路市を拠点とする化学薬品・工業薬品専門商社。試薬・化学薬品・有機溶剤など、兵庫県内および関西エリアの学校・工場・研究機関・水処理施設などへ迅速な納品と丁寧な提案を提供します。",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+81-79-281-0671",
      contactType: "customer service",
      areaServed: "JP",
      availableLanguage: "Japanese",
    },
    sameAs: [
      "https://yamato-chemi-blog.hatenablog.com/",
      "https://nishihyogo-chemical-coop.com/",
    ],
  };

  return <JsonLd data={schema} />;
}

/**
 * BreadcrumbList構造化データを生成
 */
export function BreadcrumbSchema({ items }) {
  if (!items || items.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url ? `${SITE_URL}${item.url}` : undefined,
    })),
  };

  return <JsonLd data={schema} />;
}

/**
 * WebSite構造化データ（Google検索結果のサイト名表示用）
 */
export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: COMPANY_INFO.name,
    alternateName: COMPANY_INFO.nameEn,
    url: SITE_URL,
  };

  return <JsonLd data={schema} />;
}

/**
 * 製品カタログ構造化データ（ItemList）
 * 価格非公開のB2B商材のため Product 型は使わない（offers/review/aggregateRating のない Product はGoogleに無効判定される。2026-12-24 Search Consoleで無効202件を確認）。
 * 個別製品名をGoogleにインデックスさせ、「姫路 メタノール」等の検索に対応する。
 * items: 製品名の文字列、または { name, category } の配列
 */
export function ProductCatalogSchema({ items }) {
  if (!items || items.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "大和薬品株式会社 取扱製品カタログ",
    description:
      "兵庫県姫路市の化学薬品専門商社・大和薬品株式会社の取扱製品一覧。工業薬品、有機溶剤、試薬、水処理薬品など。",
    numberOfItems: items.length,
    itemListElement: items.map((entry, index) => {
      const name = typeof entry === "string" ? entry : entry.name;
      const category = typeof entry === "string" ? undefined : entry.category;
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Thing",
          name,
          description: `${name} - 兵庫県姫路市の大和薬品が取り扱う化学薬品。関西エリアへ迅速に供給。`,
          ...(category ? { category } : {}),
        },
      };
    }),
  };

  return <JsonLd data={schema} />;
}

/**
 * 個別製品ページの構造化データ
 * 価格非公開のため Product 型は使わない（無効判定回避）。
 */
export function ProductSchema({ name, description, url, category }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Thing",
    "@id": `${SITE_URL}${url}#product`,
    name,
    description,
    url: `${SITE_URL}${url}`,
    ...(category ? { category } : {}),
  };

  return <JsonLd data={schema} />;
}

/**
 * 基礎知識記事のArticle構造化データ
 * headlineは記事見出し、descriptionはPAGE_SEOの既存文言を使う。
 */
export function ArticleSchema({ pageKey, headline, url }) {
  const seoData = PAGE_SEO[pageKey];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    ...(seoData?.description ? { description: seoData.description } : {}),
    mainEntityOfPage: `${SITE_URL}${url}`,
    inLanguage: "ja",
    author: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: COMPANY_INFO.name,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: COMPANY_INFO.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${COMPANY_INFO.logo}`,
      },
    },
  };

  return <JsonLd data={schema} />;
}

/**
 * FAQPage構造化データ
 */
export function FAQPageSchema({ faqs }) {
  if (!faqs || faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return <JsonLd data={schema} />;
}
