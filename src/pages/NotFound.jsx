import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SEOHead from "../components/SEOHead";

export default function NotFound() {
  return (
    <>
      <SEOHead pageKey="notFound" noindex />

      <div className="bg-white">
        <PageHeader
          title="ページが見つかりません"
          lead="お探しのページは存在しないか、移動した可能性があります。"
        />
        <div className="layout-container py-8 md:py-12">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-sm font-bold text-brand hover:underline underline-offset-4"
          >
            トップページへ戻る
          </Link>
        </div>
      </div>
    </>
  );
}
