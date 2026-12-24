// src/pages/products/CitricAcid.jsx
import React from "react";
import { Link } from "react-router-dom";
import SEOHead from "../../components/SEOHead";
import PageHeader from "../../components/PageHeader";
import ContactBand from "../../components/ContactBand";
import { ChevronLeft } from "lucide-react";
import { BreadcrumbSchema, ProductSchema } from "../../components/StructuredData";

export default function CitricAcid() {
  const breadcrumbs = [
    { name: "ホーム", url: "/" },
    { name: "取扱商品", url: "/products" },
    { name: "クエン酸" },
  ];
  return (
    <>
      <SEOHead pageKey="productCitricAcid" />
      <BreadcrumbSchema items={breadcrumbs} />
      <ProductSchema name="クエン酸" description="姫路・播磨・兵庫県の化学薬品専門商社 大和薬品株式会社が取り扱うクエン酸（化学式C₆H₈O₇）。食品添加物・洗浄・pH調整など幅広く使用。" url="/products/citric-acid" category="工業用・医薬品関連" />

      <PageHeader
        title="クエン酸"
        crumbs={[{ name: "取扱製品", to: "/products" }, { name: "クエン酸" }]}
        lead="姫路市・播磨地域・兵庫県全域へ供給。大和薬品株式会社が取り扱うクエン酸（化学式C₆H₈O₇、食品添加物・工業用）のご案内です。"
      >
        <p className="mt-3">
          <span className="border border-slate-400 bg-white px-1.5 py-px text-[11px] font-bold text-slate-700">工業用・医薬品関連</span>
        </p>
      </PageHeader>

      <div className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="max-w-3xl">

          <section className="mb-8">
            <h2 className="mb-3 flex items-center gap-3 border-b border-slate-200 pb-2 font-serif text-lg md:text-xl font-bold text-slate-900 tracking-normal"><span aria-hidden className="block w-5 h-[2px] bg-brand shrink-0" />用途・特徴</h2>
            <ul className="space-y-2 text-slate-700">
              <li>・ 食品工場での酸味料・pH調整（食品添加物）</li>
              <li>・ 水垢・石灰スケールの除去（洗浄剤原料）</li>
              <li>・ 衛生管理・殺菌補助（キレート作用）</li>
              <li>・ 医薬品・化粧品のpH調整</li>
              <li>・ 金属表面処理（不動態化処理）</li>
            </ul>
            <p className="mt-4 text-sm text-slate-600">
              性質・pH・活用法の詳しい解説は<Link to="/knowledge/citric-acid-usage" className="font-bold text-brand hover:underline underline-offset-4">クエン酸とは｜化学式・性質・pH・特徴と活用法</Link>をご覧ください。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 flex items-center gap-3 border-b border-slate-200 pb-2 font-serif text-lg md:text-xl font-bold text-slate-900 tracking-normal"><span aria-hidden className="block w-5 h-[2px] bg-brand shrink-0" />一般的な規格・仕様</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-slate-700 border-collapse">
                <tbody>
                  <tr className="border-b border-slate-200"><td className="py-2 pr-4 font-semibold text-slate-600 w-1/3">化学式</td><td className="py-2">C₆H₈O₇（一水和物：C₆H₈O₇・H₂O）</td></tr>
                  <tr className="border-b border-slate-200"><td className="py-2 pr-4 font-semibold text-slate-600">CAS番号</td><td className="py-2">77-92-9（無水物）／ 5949-29-1（一水和物）</td></tr>
                  <tr className="border-b border-slate-200"><td className="py-2 pr-4 font-semibold text-slate-600">形状</td><td className="py-2">白色の結晶性粉末</td></tr>
                  <tr className="border-b border-slate-200"><td className="py-2 pr-4 font-semibold text-slate-600">等級</td><td className="py-2">食品添加物・工業用（用途別にご案内します）</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold text-slate-600">荷姿</td><td className="py-2">ご使用量に応じてご相談ください</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-8 border-l-4 border-amber-400 bg-amber-50 px-4 py-4 md:px-5">
            <h2 className="mb-3 flex items-center gap-3 border-b border-slate-200 pb-2 font-serif text-lg md:text-xl font-bold text-slate-900 tracking-normal"><span aria-hidden className="block w-5 h-[2px] bg-brand shrink-0" />保管・取扱い上の注意</h2>
            <ul className="space-y-2 text-slate-700">
              <li>・ 吸湿性があるため、密封容器に入れて冷暗所で保管してください。</li>
              <li>・ 食品用と工業用は区別して保管してください。</li>
              <li>・ 塩素系漂白剤との併用は避けてください（有毒ガス発生の可能性）。</li>
              <li>・ 高濃度溶液は皮膚・目に刺激があります。保護具を着用してください。</li>
            </ul>
          </section>

          <section className="mb-8 border border-slate-200 bg-slate-50 px-4 py-4 md:px-5">
            <h2 className="mb-2 text-base font-bold text-slate-900 tracking-normal">姫路・播磨地域のお客様へ</h2>
            <p className="text-slate-700 text-sm leading-relaxed">
              大和薬品株式会社は兵庫県姫路市を拠点に、播磨地域・兵庫県全域へクエン酸を供給しています。
              クエン酸の購入・販売価格や荷姿については、ご使用量に応じてお見積りいたします。用途や規格に応じて最適な製品をご提案しますので、まずはお問い合わせください。SDS（安全データシート）のご提供も承ります。
            </p>
          </section>

          <Link to="/products" className="inline-flex items-center gap-1 text-sm font-bold text-brand hover:underline underline-offset-4">
            <ChevronLeft size={15} />
            取扱製品一覧へ戻る
          </Link>
        </div>
      </div>
      <ContactBand />
      </div>
    </>
  );
}
