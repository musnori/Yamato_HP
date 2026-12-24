// src/pages/products/CalciumChloride.jsx
import React from "react";
import { Link } from "react-router-dom";
import SEOHead from "../../components/SEOHead";
import PageHeader from "../../components/PageHeader";
import ContactBand from "../../components/ContactBand";
import { ChevronLeft } from "lucide-react";
import { BreadcrumbSchema, ProductSchema } from "../../components/StructuredData";

export default function CalciumChloride() {
  const breadcrumbs = [
    { name: "ホーム", url: "/" },
    { name: "取扱商品", url: "/products" },
    { name: "塩化カルシウム" },
  ];
  return (
    <>
      <SEOHead pageKey="productCalciumChloride" />
      <BreadcrumbSchema items={breadcrumbs} />
      <ProductSchema name="塩化カルシウム" description="姫路・播磨・兵庫県の化学薬品専門商社 大和薬品株式会社が取り扱う塩化カルシウム（化学式CaCl₂）。乾燥剤・融雪剤・防塵など幅広く使用。" url="/products/calcium-chloride" category="工業用薬品" />

      <PageHeader
        title="塩化カルシウム"
        crumbs={[{ name: "取扱製品", to: "/products" }, { name: "塩化カルシウム" }]}
        lead="姫路市・播磨地域・兵庫県全域へ供給。大和薬品株式会社が取り扱う塩化カルシウム（化学式CaCl₂、乾燥剤・融雪剤）のご案内です。"
      >
        <p className="mt-3">
          <span className="border border-slate-400 bg-white px-1.5 py-px text-[11px] font-bold text-slate-700">工業用薬品</span>
        </p>
      </PageHeader>

      <div className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="max-w-3xl">

          <section className="mb-8">
            <h2 className="mb-3 flex items-center gap-3 border-b border-slate-200 pb-2 font-serif text-lg md:text-xl font-bold text-slate-900 tracking-normal"><span aria-hidden className="block w-5 h-[2px] bg-brand shrink-0" />用途・特徴</h2>
            <ul className="space-y-2 text-slate-700">
              <li>・ 乾燥剤（強い吸湿性を利用）</li>
              <li>・ 融雪剤・凍結防止剤（道路・駐車場）</li>
              <li>・ 防塵剤（グラウンド・未舗装路のほこり抑制）</li>
              <li>・ コンクリートの硬化促進</li>
              <li>・ 水処理・食品加工など各種工業用途</li>
            </ul>
            <p className="mt-4 text-sm text-slate-600">
              吸湿性の原理と保管のコツは<Link to="/knowledge/calcium-chloride-hygroscopic" className="font-bold text-brand hover:underline underline-offset-4">塩化カルシウムとは｜化学式・乾燥剤・吸湿性の原因</Link>をご覧ください。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 flex items-center gap-3 border-b border-slate-200 pb-2 font-serif text-lg md:text-xl font-bold text-slate-900 tracking-normal"><span aria-hidden className="block w-5 h-[2px] bg-brand shrink-0" />一般的な規格・仕様</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-slate-700 border-collapse">
                <tbody>
                  <tr className="border-b border-slate-200"><td className="py-2 pr-4 font-semibold text-slate-600 w-1/3">化学式</td><td className="py-2">CaCl₂（二水和物：CaCl₂・2H₂O）</td></tr>
                  <tr className="border-b border-slate-200"><td className="py-2 pr-4 font-semibold text-slate-600">CAS番号</td><td className="py-2">10043-52-4（無水物）／ 10035-04-8（二水和物）</td></tr>
                  <tr className="border-b border-slate-200"><td className="py-2 pr-4 font-semibold text-slate-600">形状</td><td className="py-2">白色の粒状・フレーク状</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold text-slate-600">荷姿</td><td className="py-2">ご使用量に応じてご相談ください</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-8 border-l-4 border-amber-400 bg-amber-50 px-4 py-4 md:px-5">
            <h2 className="mb-3 flex items-center gap-3 border-b border-slate-200 pb-2 font-serif text-lg md:text-xl font-bold text-slate-900 tracking-normal"><span aria-hidden className="block w-5 h-[2px] bg-brand shrink-0" />保管・取扱い上の注意</h2>
            <ul className="space-y-2 text-slate-700">
              <li>・ 吸湿性が非常に強いため、開封後は密封して保管してください。湿気を吸うと固結・液化します。</li>
              <li>・ 水に溶ける際に発熱します。溶解時は水へ少しずつ加えてください。</li>
              <li>・ 目・皮膚への刺激があります。保護具を着用してください。</li>
            </ul>
          </section>

          <section className="mb-8 border border-slate-200 bg-slate-50 px-4 py-4 md:px-5">
            <h2 className="mb-2 text-base font-bold text-slate-900 tracking-normal">姫路・播磨地域のお客様へ</h2>
            <p className="text-slate-700 text-sm leading-relaxed">
              大和薬品株式会社は兵庫県姫路市を拠点に、播磨地域・兵庫県全域へ塩化カルシウムを供給しています。
              塩化カルシウムの購入・販売価格や荷姿については、ご使用量に応じてお見積りいたします。用途や規格に応じて最適な製品をご提案しますので、まずはお問い合わせください。SDS（安全データシート）のご提供も承ります。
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
