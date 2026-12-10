import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SEOHead from "../components/SEOHead";
import ContactBand from "../components/ContactBand";
import { BreadcrumbSchema, FAQPageSchema } from "../components/StructuredData";

const linkClass = "text-brand underline underline-offset-4 hover:opacity-80";
const telClass = "text-brand underline underline-offset-4 tabular-nums hover:opacity-80";

// a: FAQPage構造化データ用のプレーンテキスト（HTMLタグなし）
// aNode: 表示用JSX（文言はaと同一で、該当語句にリンクを付けたもの）
const faqs = [
  {
    q: "対応エリアはどこまでですか？納品はどのように行いますか？",
    a: "兵庫県姫路市を拠点に、兵庫県内全域、大阪府、岡山県、京都府、滋賀県、奈良県、和歌山県など関西エリアへ化学薬品・工業薬品を供給しています。その他の地域についてもご相談ください。納品は、自社在庫からの即応に加え、納期・コストに応じて自社便とメーカー直送を使い分けます。",
    aNode: (
      <>
        兵庫県姫路市を拠点に、兵庫県内全域、大阪府、岡山県、京都府、滋賀県、奈良県、和歌山県など
        <Link to="/hyogo" className={linkClass}>関西エリア</Link>
        へ化学薬品・工業薬品を供給しています。その他の地域についても
        <Link to="/contact" className={linkClass}>ご相談ください</Link>
        。納品は、自社在庫からの即応に加え、納期・コストに応じて自社便とメーカー直送を使い分けます。
      </>
    ),
  },
  {
    q: "見積りや在庫確認はどのように依頼すればよいですか？急ぎの場合も相談できますか？",
    a: "お問い合わせフォーム、またはお電話（079-281-0671）にて承っております。製品名・数量・用途をお知らせください。急ぎの場合は、納期や在庫状況をすぐに確認しますので、まずはお問い合わせください。",
    aNode: (
      <>
        <Link to="/contact" className={linkClass}>お問い合わせフォーム</Link>
        、またはお電話（<a href="tel:0792810671" className={telClass}>079-281-0671</a>）にて承っております。製品名・数量・用途をお知らせください。急ぎの場合は、納期や在庫状況をすぐに確認しますので、まずは
        <Link to="/contact" className={linkClass}>お問い合わせください</Link>
        。
      </>
    ),
  },
  {
    q: "納期の目安はどれくらいですか？",
    a: "在庫品は最短即日～翌日出荷が可能です。取り寄せ品は1週間前後となります。ご発注後は在庫・納期を確認して手配しますので、お急ぎの場合はご相談ください。",
    aNode: (
      <>
        在庫品は最短即日～翌日出荷が可能です。取り寄せ品は1週間前後となります。ご発注後は在庫・納期を確認して手配しますので、お急ぎの場合は
        <Link to="/contact" className={linkClass}>ご相談ください</Link>
        。
      </>
    ),
  },
  {
    q: "少量だけでも注文できますか？荷姿や梱包の相談もできますか？",
    a: "はい、小ロット対応は可能です。お客様のご要望に応じて柔軟に対応いたしますので、まずはお問い合わせください。荷姿や梱包も、ドラム缶、一斗缶、ポリ容器など、ご要望に応じた形でご提供いたします。",
    aNode: (
      <>
        はい、小ロット対応は可能です。お客様のご要望に応じて柔軟に対応いたしますので、まずは
        <Link to="/contact" className={linkClass}>お問い合わせください</Link>
        。荷姿や梱包も、ドラム缶、一斗缶、ポリ容器など、ご要望に応じた形でご提供いたします。
      </>
    ),
  },
  {
    q: "不要になった薬品はどうすればいいですか？ラベルが不明な薬品も相談できますか？",
    a: "不要になった薬品の回収・処分に対応しています。「中身が何かわからない」「固まってしまっている」といった状態や、ラベル不明・混載状態、長期保管品もご相談ください。現地を確認したうえで、マニフェスト発行を含めた適正な処理の流れをご提案します。個人の方は、お電話かメールにてご相談後、弊社へお持ち込みください。県外の方は、地元の業者にご相談ください。",
    aNode: (
      <>
        不要になった薬品の
        <Link to="/collection" className={linkClass}>回収・処分</Link>
        に対応しています。「中身が何かわからない」「固まってしまっている」といった状態や、ラベル不明・混載状態、長期保管品も
        <Link to="/contact" className={linkClass}>ご相談ください</Link>
        。現地を確認したうえで、マニフェスト発行を含めた適正な処理の流れをご提案します。個人の方は、
        <a href="tel:0792810671" className={linkClass}>お電話</a>
        か
        <Link to="/contact" className={linkClass}>メール</Link>
        にてご相談後、弊社へお持ち込みください。県外の方は、地元の業者にご相談ください。
      </>
    ),
  },
  {
    q: "何を使えばいいかわからない場合でも、製品選びを相談できますか？",
    a: "はい、「何を使えばいいかわからない」という段階からご相談いただけます。現場の条件、対象物、解決したい課題などをお聞きし、安全性・コスト・納期・法規制を踏まえて薬品をご提案します。必要に応じてSDS（安全データシート）も提供します。",
    aNode: (
      <>
        はい、「何を使えばいいかわからない」という段階から
        <Link to="/contact" className={linkClass}>ご相談いただけます</Link>
        。現場の条件、対象物、解決したい課題などをお聞きし、安全性・コスト・納期・法規制を踏まえて薬品をご提案します。必要に応じてSDS（安全データシート）も提供します。
      </>
    ),
  },
  {
    q: "SDS（安全データシート）や保管・取扱い方法について相談できますか？",
    a: "はい、すべての化学薬品に対してSDS（旧MSDS）を提供しております。製品納品時または事前にご提供可能です。安全・取扱いについては、法令や保管方法も含めてご案内します。",
  },
  {
    q: "どのような薬品を取り扱っていますか？毒物・劇物も購入できますか？",
    a: "取扱カテゴリは、水処理用薬品、試薬・研究用、工業用・医薬品関連、クリーニング関係です。取扱製品ページでは160品目以上を案内しており、一覧にない製品についてもお問い合わせいただけます。会社概要には、毒物劇物一般販売業登録と医薬品販売許可を掲載しています。毒物・劇物の一般の方への販売は法律で禁止されているため、法人様のみへの販売となります。",
    aNode: (
      <>
        取扱カテゴリは、
        <Link to="/products?cat=water" className={linkClass}>水処理用薬品</Link>
        、
        <Link to="/products?cat=reagents" className={linkClass}>試薬・研究用</Link>
        、
        <Link to="/products?cat=industrial" className={linkClass}>工業用・医薬品関連</Link>
        、
        <Link to="/products?cat=cleaning" className={linkClass}>クリーニング関係</Link>
        です。
        <Link to="/products" className={linkClass}>取扱製品ページ</Link>
        では160品目以上を案内しており、一覧にない製品についても
        <Link to="/contact" className={linkClass}>お問い合わせいただけます</Link>
        。会社概要には、毒物劇物一般販売業登録と医薬品販売許可を掲載しています。毒物・劇物の一般の方への販売は法律で禁止されているため、法人様のみへの販売となります。
      </>
    ),
  },
  {
    q: "水処理薬品について相談できますか？どのような用途に対応していますか？",
    a: "水処理用薬品は、浄水・排水・プール管理などの用途に対応しています。PAC（ポリ塩化アルミニウム）は浄水・排水処理の凝集剤として、水質条件に合わせて最適品を選定し、投入量や運用条件も現場に合わせてご提案します。次亜塩素酸ソーダは12％および6％などの濃度を常備在庫しており、用途に応じた荷姿でのご提案が可能です。",
    aNode: (
      <>
        <Link to="/products?cat=water" className={linkClass}>水処理用薬品</Link>
        は、浄水・排水・プール管理などの用途に対応しています。
        <Link to="/knowledge/pac-coagulant" className={linkClass}>PAC（ポリ塩化アルミニウム）</Link>
        は浄水・排水処理の凝集剤として、水質条件に合わせて最適品を選定し、投入量や運用条件も現場に合わせてご提案します。
        <Link to="/products/sodium-hypochlorite" className={linkClass}>次亜塩素酸ソーダ</Link>
        は12％および6％などの濃度を常備在庫しており、用途に応じた荷姿でのご提案が可能です。
      </>
    ),
  },
  {
    q: "営業時間と連絡先を教えてください。",
    a: "本社は〒670-0935 兵庫県姫路市北条口1丁目59番地で、JR「姫路駅」より徒歩約6分です。お電話の受付時間は平日8:30〜16:30、電話番号は079-281-0671です。繋がらない場合は090-4563-1701へおかけください。見積・相談フォームからもお問い合わせいただけます。",
    aNode: (
      <>
        本社は
        <Link to="/access" className={linkClass}>〒670-0935 兵庫県姫路市北条口1丁目59番地</Link>
        で、JR「姫路駅」より徒歩約6分です。お電話の受付時間は平日8:30〜16:30、電話番号は
        <a href="tel:0792810671" className={telClass}>079-281-0671</a>
        です。繋がらない場合は
        <a href="tel:09045631701" className={telClass}>090-4563-1701</a>
        へおかけください。
        <Link to="/contact" className={linkClass}>見積・相談フォーム</Link>
        からもお問い合わせいただけます。
      </>
    ),
  },
];

export default function Faq() {
  return (
    <>
      <SEOHead pageKey="faq" />
      <BreadcrumbSchema items={[{ name: "ホーム", url: "/" }, { name: "よくある質問" }]} />
      <FAQPageSchema faqs={faqs} />
      <PageHeader title="よくある質問" lead="化学薬品・工業薬品の調達に関するご相談をまとめました。掲載のない内容はお気軽にお問い合わせください。" />
      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="max-w-3xl">
            <dl className="border-t border-slate-200">
              {faqs.map((faq) => (
                <div key={faq.q} className="border-b border-slate-200 py-4">
                  <dt className="flex items-start gap-2 text-[15px] font-bold text-slate-900">
                    <span className="shrink-0 font-serif text-brand">Q.</span>
                    {faq.q}
                  </dt>
                  <dd className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                    <span className="shrink-0 font-serif font-bold text-slate-500">A.</span>
                    <span>{faq.aNode ?? faq.a}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <ContactBand subject="よくある質問からの相談" text="見積・在庫確認・製品選びのご相談は、お気軽にお問い合わせください。" />
      </div>
    </>
  );
}
