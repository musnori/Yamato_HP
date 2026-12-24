// SEO設定と会社情報の一元管理

export const SITE_URL = "https://yamato-chemi.co.jp";

export const COMPANY_INFO = {
  name: "大和薬品株式会社",
  nameEn: "Yamato Chemical Co., Ltd.",
  logo: "/company-logo.png",
  postalCode: "〒670-0935",
  address: "兵庫県姫路市北条口1丁目59番地",
  addressRegion: "兵庫県",
  addressLocality: "姫路市",
  streetAddress: "北条口1丁目59番地",
  tel: "079-281-0671",
  telLink: "tel:0792810671",
  fax: "079-224-1870",
  founded: "1933-04-10",
  president: "田路 裕之",
  // 対応エリア（構造化データ用）
  areaServed: [
    "兵庫県",
    "姫路市",
    "大阪府",
    "岡山県",
    "京都府",
    "滋賀県",
    "奈良県",
    "和歌山県"
  ],
  // 対応エリア（表示用テキスト）
  areaServedText: "兵庫県姫路市を中心に、大阪・岡山・京都など近隣府県に対応",
};

// ページごとのSEOメタ情報
export const PAGE_SEO = {
  home: {
    title: "大和薬品株式会社｜兵庫県姫路市の化学薬品・工業薬品・試薬専門商社",
    description: "兵庫県姫路市の化学薬品・工業薬品・試薬専門商社 大和薬品株式会社。1933年創業、メタノール・トルエン・エタノール・塩酸・苛性ソーダなど化学薬品・工業薬品・試薬の供給、不要薬品回収、水処理薬品の販売を行う専門商社です。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "化学薬品,工業薬品,試薬,溶剤,兵庫,姫路,関西,薬品商社,薬品卸,水処理薬品"
  },
  products: {
    title: "取扱製品｜メタノール・トルエン・エタノール・塩酸ほか｜姫路の化学薬品商社 大和薬品",
    description: "メタノール、トルエン、エタノール、塩酸、苛性ソーダ、次亜塩素酸ソーダなど160品目以上の化学薬品・工業薬品・有機溶剤・試薬を取り扱い。兵庫県姫路市から関西エリアへ迅速に供給。薬品名で検索可能。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "メタノール,トルエン,エタノール,塩酸,苛性ソーダ,次亜塩素酸ソーダ,化学薬品,工業薬品,有機溶剤,試薬,姫路,兵庫,関西"
  },
  company: {
    title: "会社概要｜兵庫県姫路市の化学薬品専門商社｜大和薬品株式会社",
    description: "大和薬品株式会社の会社概要。1933年創業、兵庫県姫路市に根ざした化学薬品・工業薬品専門商社として、品質と安全を重視した薬品供給を関西エリアに提供しています。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "会社概要,大和薬品,兵庫,姫路,化学薬品商社,工業薬品,沿革"
  },
  access: {
    title: "アクセス｜兵庫県姫路市北条口｜大和薬品株式会社",
    description: "大和薬品株式会社へのアクセス。兵庫県姫路市北条口1丁目59番地。JR姫路駅から徒歩圏内。化学薬品・工業薬品の調達はお気軽にお越しください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "アクセス,地図,兵庫,姫路,北条口,大和薬品,化学薬品"
  },
  contact: {
    title: "お問い合わせ｜化学薬品・工業薬品の見積依頼｜大和薬品株式会社",
    description: "化学薬品・工業薬品・試薬・溶剤のお見積り、製品に関するご相談はこちらから。兵庫県姫路市を拠点に、関西エリアへ迅速に対応いたします。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "お問い合わせ,見積依頼,相談,化学薬品,工業薬品,兵庫,姫路"
  },
  services: {
    title: "サービス｜化学薬品の販売・回収・処分｜大和薬品株式会社",
    description: "化学薬品・工業薬品の販売から、安全指導、回収・処分まで幅広くサポート。兵庫県姫路市を拠点に、関西エリアのお客様の現場に最適なソリューションを提供します。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "サービス,化学薬品,薬品回収,処分,安全指導,兵庫,姫路"
  },
  stock: {
    title: "主要在庫品｜化学薬品・工業薬品の在庫｜大和薬品株式会社",
    description: "次亜塩素酸ソーダ、塩酸、苛性ソーダ、PACなど主要な化学薬品・工業薬品を常時在庫。兵庫県姫路市から関西エリアへ迅速に納品いたします。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "在庫,化学薬品,工業薬品,次亜塩素酸ソーダ,塩酸,苛性ソーダ,PAC,兵庫,姫路"
  },
  collection: {
    title: "懐かしコレクション｜大和薬品株式会社",
    description: "昭和レトロな看板や道具など、創業当時からの貴重なコレクションを公開。地域の歴史と共に歩んできた大和薬品の歴史をご覧ください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "昭和,レトロ,コレクション,歴史,姫路"
  },
  association: {
    title: "西兵庫化学薬品協同組合｜大和薬品株式会社",
    description: "地域の化学薬品供給を支える西兵庫化学薬品協同組合の活動をご紹介。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "協同組合,西兵庫,化学薬品,地域連携"
  },
  sustainability: {
    title: "サステナビリティ｜大和薬品株式会社",
    description: "環境保全と地域社会への貢献。持続可能な薬品供給を目指す大和薬品の取り組みをご紹介します。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "サステナビリティ,環境,SDGs,姫路"
  },
  faq: {
    title: "よくある質問（FAQ）｜大和薬品株式会社",
    description: "対応エリア・納期・小ロット対応・不要薬品の回収・SDS提供など、化学薬品・工業薬品の調達に関するよくある質問をまとめました。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "よくある質問,FAQ,化学薬品,工業薬品,納期,小ロット,SDS,薬品回収,姫路,兵庫"
  },
  privacy: {
    title: "プライバシーポリシー｜大和薬品株式会社",
    description: "大和薬品株式会社のプライバシーポリシー・個人情報保護方針をご確認ください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "プライバシーポリシー,個人情報保護,大和薬品"
  },
  contactThanks: {
    title: "お問い合わせありがとうございます｜大和薬品株式会社",
    description: "お問い合わせを受け付けました。担当者より折り返しご連絡いたします。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "問い合わせ完了,大和薬品"
  },
  hyogo: {
    title: "兵庫県姫路市を拠点とした化学薬品・工業薬品の供給体制｜大和薬品株式会社",
    description: "兵庫県姫路市を拠点に、化学薬品・工業薬品・試薬・溶剤を関西エリアへ供給。小ロット対応、納期相談、安全データシート（SDS/MSDS）提供など、お客様のニーズに柔軟に対応します。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "兵庫,姫路,化学薬品,工業薬品,試薬,溶剤,関西,小ロット,SDS,MSDS,納期,供給"
  },
  presidentBlog: {
    title: "社長ブログ｜大和薬品株式会社",
    description: "大和薬品の取り組みや地域への思いを、代表の言葉でお届けします。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "社長ブログ,代表メッセージ,大和薬品,姫路"
  },
  notFound: {
    title: "ページが見つかりません｜大和薬品株式会社",
    description: "お探しのページは存在しないか、移動した可能性があります。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "大和薬品"
  },
  // 薬品の基礎知識カテゴリ
  knowledgeIndex: {
    title: "薬品の基礎知識｜化学薬品の保存・取扱いガイド｜大和薬品株式会社",
    description: "化学薬品・試薬・水処理薬品の保存方法、性質、取り扱い上の注意点を実務視点で解説。現場担当者に役立つ基礎知識をお届けします。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "薬品,基礎知識,保存方法,取扱い,化学薬品,試薬,水処理"
  },
  knowledgeSodiumHypochloriteStorage: {
    title: "次亜塩素酸ナトリウムの保存方法｜正しい保管で有効塩素を維持｜大和薬品株式会社",
    description: "次亜塩素酸ナトリウム（次亜塩素酸ソーダ）の正しい保存方法を解説。温度管理、遮光、容器選びなど有効塩素濃度を維持するポイントと、現場でよくある失敗例を紹介します。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "次亜塩素酸ナトリウム,保存方法,次亜塩素酸ソーダ,有効塩素,保管,温度管理"
  },
  knowledgeSodiumHypochloriteDecomposition: {
    title: "次亜塩素酸ナトリウムの分解条件｜濃度低下を防ぐ管理方法｜大和薬品株式会社",
    description: "次亜塩素酸ナトリウムが分解する条件（温度・光・pH・金属イオン）を詳しく解説。有効塩素濃度の低下を防ぎ、効果を維持するための実務的な対策をまとめました。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "次亜塩素酸ナトリウム,分解,条件,濃度低下,有効塩素,化学反応"
  },
  knowledgeCalciumChlorideHygroscopic: {
    title: "塩化カルシウムとは｜化学式CaCl₂・乾燥剤・吸湿性の原因｜大和薬品株式会社",
    description: "塩化カルシウム（化学式CaCl₂）は乾燥剤・融雪剤に使われる化学品。なぜ強い吸湿性を持つのか原理から解説し、保管時の注意点と固結を防ぐコツを紹介します。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "塩化カルシウム,吸湿性,原因,乾燥剤,融雪剤,保管方法"
  },
  knowledgeSmallLotManufacturing: {
    title: "化学品の小ロット製造における注意点｜品質管理と安全対策｜大和薬品株式会社",
    description: "化学品を小ロットで製造・調合する際の注意点を解説。少量生産特有のリスク、品質管理のポイント、安全対策など現場で役立つ実務知識をまとめました。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "化学品,小ロット,製造,注意点,品質管理,安全対策,調合"
  },
  knowledgeHydrogenPeroxideHandling: {
    title: "過酸化水素の取り扱いと安全管理｜大和薬品株式会社",
    description: "過酸化水素（H₂O₂）は漂白・殺菌に広く使用される酸化剤です。安全に使用するための濃度管理、保存方法、取り扱い上の注意点を解説します。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "過酸化水素,取り扱い,安全管理,濃度管理,保存方法,酸化剤"
  },
  knowledgeCitricAcidUsage: {
    title: "クエン酸とは｜化学式C₆H₈O₇・性質・pH・特徴と活用法｜大和薬品株式会社",
    description: "クエン酸（化学式C₆H₈O₇）は柑橘類に含まれる有機酸。1%水溶液のpHは約2.2。性質・特徴から洗浄・食品・医薬品での活用法、保存方法まで解説します。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "クエン酸,特性,活用法,洗浄,食品添加物,有機酸,水垢"
  },
  knowledgeEthanolProperties: {
    title: "エタノールとは｜化学式C₂H₅OH・沸点・性質と安全管理｜大和薬品株式会社",
    description: "エタノール（化学式C₂H₅OH、エチルアルコール）の性質・沸点・引火性を解説。消毒から溶剤まで幅広く使われる有機溶剤の安全管理と取り扱い方法を紹介します。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "エタノール,性質,安全管理,引火性,有機溶剤,消毒"
  },
  knowledgeHydrochloricAcidSafety: {
    title: "塩酸とは｜化学式HCl・性質と安全な取り扱い方法｜大和薬品株式会社",
    description: "塩酸の化学式はHCl（塩化水素の水溶液）。金属処理や洗浄など幅広い用途を持つ強酸の性質と、腐食性への安全管理・取り扱いのポイントを解説します。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "塩酸,安全,取り扱い,安全管理,強酸,腐食"
  },
  knowledgePacCoagulant: {
    title: "PAC（ポリ塩化アルミニウム）の特性と使い方｜大和薬品株式会社",
    description: "PACは上水道・排水処理で最も広く使われる凝集剤です。効果的な使用方法、適正なpH範囲、保管上の注意点を解説します。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "PAC,ポリ塩化アルミニウム,凝集剤,特性,使い方,水処理"
  },

  // 商品個別ページ
  productMethanol: {
    title: "メタノール｜姫路の化学薬品商社 大和薬品株式会社",
    description: "姫路・播磨・兵庫県へメタノール（木精・メチルアルコール）を供給。有機合成・洗浄・燃料用途に。工業用・試薬用対応。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "メタノール,木精,メチルアルコール,有機溶剤,姫路,播磨,兵庫,化学薬品"
  },
  productToluene: {
    title: "トルエン｜姫路の化学薬品商社 大和薬品株式会社",
    description: "姫路・播磨・兵庫県へトルエンを供給。塗料・接着剤・有機合成の溶媒として幅広く使用。工業用・試薬用対応。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "トルエン,有機溶剤,塗料溶剤,接着剤,姫路,播磨,兵庫,化学薬品"
  },
  productAcetone: {
    title: "アセトン｜姫路の化学薬品商社 大和薬品株式会社",
    description: "姫路・播磨・兵庫県へアセトンを供給。樹脂・塗料の溶剤、電子部品洗浄に最適。工業用・試薬用対応。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "アセトン,ジメチルケトン,有機溶剤,洗浄剤,姫路,播磨,兵庫,化学薬品"
  },
  productSodiumHydroxide: {
    title: "苛性ソーダ（水酸化ナトリウム）｜姫路の化学薬品商社 大和薬品株式会社",
    description: "姫路・播磨・兵庫県へ苛性ソーダ（水酸化ナトリウム）を供給。水処理・pH調整・化学工業に不可欠。フレーク・液体対応。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "苛性ソーダ,水酸化ナトリウム,NaOH,アルカリ,水処理,pH調整,姫路,播磨,兵庫"
  },
  productHydrochloricAcid: {
    title: "塩酸｜姫路の化学薬品商社 大和薬品株式会社",
    description: "姫路・播磨・兵庫県へ塩酸35%を供給。金属酸洗い・pH調整・めっき前処理に。工業用・試薬用対応。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "塩酸,塩化水素酸,HCl,無機酸,金属酸洗い,pH調整,姫路,播磨,兵庫"
  },
  productSulfuricAcid: {
    title: "硫酸｜姫路の化学薬品商社 大和薬品株式会社",
    description: "姫路・播磨・兵庫県へ硫酸（濃硫酸98%・希硫酸62.5%）を供給。金属処理・排水中和・化学合成に。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "硫酸,濃硫酸,希硫酸,H2SO4,無機酸,金属処理,pH調整,姫路,播磨,兵庫"
  },
  productIsopropylAlcohol: {
    title: "イソプロピルアルコール（IPA）｜姫路の化学薬品商社 大和薬品株式会社",
    description: "姫路・播磨・兵庫県へIPA（イソプロパノール）を供給。電子部品洗浄・消毒・溶剤用途に。工業用・試薬用対応。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "イソプロピルアルコール,IPA,イソプロパノール,2-プロパノール,洗浄剤,消毒,姫路,播磨,兵庫"
  },
  productEthanol: {
    title: "エタノール｜姫路の化学薬品商社 大和薬品株式会社",
    description: "姫路・播磨・兵庫県へエタノール（無水・工業用アルコール）を供給。消毒・溶剤・食品工業に。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "エタノール,エチルアルコール,無水エタノール,工業用アルコール,消毒,溶剤,姫路,播磨,兵庫"
  },
  productSodiumHypochlorite: {
    title: "次亜塩素酸ナトリウム｜姫路の化学薬品商社 大和薬品株式会社",
    description: "姫路・播磨・兵庫県へ次亜塩素酸ソーダ（6%・12%）を供給。水道水処理・殺菌・漂白に。常時在庫。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "次亜塩素酸ナトリウム,次亜塩素酸ソーダ,NaClO,殺菌,漂白,水処理,姫路,播磨,兵庫"
  },
  productHydrogenPeroxide: {
    title: "過酸化水素｜姫路の化学薬品商社 大和薬品株式会社",
    description: "姫路・播磨・兵庫県へ過酸化水素水35%を供給。漂白・殺菌・電子部品洗浄・排水処理に。工業用・試薬用対応。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "過酸化水素,過水,H2O2,酸化剤,漂白剤,殺菌,姫路,播磨,兵庫"
  },
  productCitricAcid: {
    title: "クエン酸｜化学式C₆H₈O₇・食品添加物・工業用｜姫路の大和薬品株式会社",
    description: "姫路・播磨・兵庫県へクエン酸（化学式C₆H₈O₇）を供給。食品添加物・洗浄・pH調整に。用途別に等級をご案内します。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "クエン酸,C6H8O7,食品添加物,洗浄,pH調整,姫路,播磨,兵庫"
  },
  productCalciumChloride: {
    title: "塩化カルシウム｜化学式CaCl₂・乾燥剤・融雪剤｜姫路の大和薬品株式会社",
    description: "姫路・播磨・兵庫県へ塩化カルシウム（化学式CaCl₂）を供給。乾燥剤・融雪剤・防塵剤に。大和薬品株式会社へお問い合わせください。",
    ogImage: `${SITE_URL}/og-image.png`,
    keywords: "塩化カルシウム,CaCl2,乾燥剤,融雪剤,防塵剤,姫路,播磨,兵庫"
  }
};

// OGP共通設定
export const OG_DEFAULTS = {
  type: "website",
  siteName: COMPANY_INFO.name,
  locale: "ja_JP",
};

// Twitter Card設定
export const TWITTER_CARD = {
  card: "summary_large_image",
  site: "@yamato_chemi", // Twitterアカウントがあれば設定
};