import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes } from "./App.jsx";

/**
 * プリレンダリング用SSRエントリ。
 * scripts/prerender.mjs から各ルートのHTML生成に使われる。
 */
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
}
