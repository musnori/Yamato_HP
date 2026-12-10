import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_URL, PAGE_SEO, OG_DEFAULTS } from "../config/seo";

/**
 * SEO用のhead要素を動的に設定するコンポーネント
 * 各ページで呼び出すことで、title, meta description, canonical, OGPを設定
 *
 * プリレンダリング時は scripts/prerender.mjs が同じ値を静的HTMLのheadに注入する。
 * このコンポーネントはSPA遷移時にheadを追随させる役割を担う。
 */
export default function SEOHead({ pageKey, customTitle, customDescription, customImage, ogType, noindex = false }) {
  const location = useLocation();

  useEffect(() => {
    const seoData = PAGE_SEO[pageKey] || PAGE_SEO.home;
    const title = customTitle || seoData.title;
    const description = customDescription || seoData.description;
    const ogImage = customImage || seoData.ogImage;
    const canonical = `${SITE_URL}${location.pathname}`;

    // title設定
    document.title = title;

    const setMeta = (selector, attrs) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
      return el;
    };

    // meta description
    setMeta('meta[name="description"]', { name: "description", content: description });

    // meta keywords
    if (seoData.keywords) {
      setMeta('meta[name="keywords"]', { name: "keywords", content: seoData.keywords });
    }

    // robots（noindex指定時のみ付与し、それ以外は取り除く）
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (noindex) {
      setMeta('meta[name="robots"]', { name: "robots", content: "noindex" });
    } else if (robotsMeta) {
      robotsMeta.remove();
    }

    // canonical設定（noindexページには付けない）
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (noindex) {
      if (linkCanonical) linkCanonical.remove();
    } else {
      if (!linkCanonical) {
        linkCanonical = document.createElement("link");
        linkCanonical.setAttribute("rel", "canonical");
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.setAttribute("href", canonical);
    }

    // OGP設定
    const ogTags = {
      "og:title": title,
      "og:description": description,
      "og:url": canonical,
      "og:type": ogType || OG_DEFAULTS.type,
      "og:site_name": OG_DEFAULTS.siteName,
      "og:locale": OG_DEFAULTS.locale,
      "og:image": ogImage,
    };

    Object.entries(ogTags).forEach(([property, content]) => {
      setMeta(`meta[property="${property}"]`, { property, content });
    });

    // Twitter Card設定
    const twitterTags = {
      "twitter:card": "summary_large_image",
      "twitter:title": title,
      "twitter:description": description,
      "twitter:image": ogImage,
    };

    Object.entries(twitterTags).forEach(([name, content]) => {
      setMeta(`meta[name="${name}"]`, { name, content });
    });
  }, [pageKey, customTitle, customDescription, customImage, ogType, noindex, location.pathname]);

  return null;
}
