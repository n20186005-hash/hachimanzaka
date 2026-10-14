import { googleMapsUrl } from './site';

/**
 * 単一の観光スポットを SEO エンティティに束縛するための設定テーブル。
 * 別のスポットへ転用する場合は、このファイルの変数だけを差し替える。
 *
 * | 変数               | 本サイトの値              |
 * | ------------------ | ------------------------- |
 * | {{DOMAIN_NAME}}              | hachimanzaka.com                     |
 * | {{ATTRACTION_FULL_NAME}}     | 八幡坂 / Hachimanzaka Slope          |
 * | {{ATTRACTION_SHORT_NAME}}    | 八幡坂（Hachimanzaka）               |
 * | {{CITY_NAME}}                | 函館市 / Hakodate                    |
 * | {{STATE_PROVINCE}}           | 北海道 / Hokkaido                    |
 * | {{COUNTRY_NAME}}             | 日本 / Japan                         |
 * | {{COUNTRY_CODE_2LETTER}}     | JP                                   |
 * | {{POSTAL_CODE}}              | 040-0054                             |
 * | {{LATITUDE}}                 | 41.7639012                           |
 * | {{LONGITUDE}}                | 140.7118043                          |
 * | {{MAPS_SHARE_URL}}           | maps.app.goo.gl/88CN8Rndqwbbamfj6    |
 * | {{MAPS_EMBED_SRC}}           | mapsLinks.embed                      |
 * | {{NEARBY_LANDMARK_1}}        | 旧函館区公会堂                       |
 * | {{NEARBY_LANDMARK_2}}        | 函館ハリストス正教会                 |
 * | {{GOVT_TOURISM_URL}}         | 函館市公式観光サイト「はこぶら」     |
 */

export const mapsShareUrl = 'https://maps.app.goo.gl/88CN8Rndqwbbamfj6';

const mapsQuery = encodeURIComponent('八幡坂 Hachimanzaka, 14 Motomachi, Hakodate, Hokkaido 040-0054');

export const mapsLinks = {
  /** Google マップの場所詳細リンク（従来の実装を維持） */
  place: googleMapsUrl,
  /** Google マップの共有短縮リンク */
  share: mapsShareUrl,
  /** Google マップ埋め込み用 src（API キー不要形式） */
  embed: `https://www.google.com/maps?q=${mapsQuery}&hl=ja&z=16&output=embed`,
  /** 経路検索（公共交通・徒歩・車）へのダイレクトリンク */
  navigate: {
    transit: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}&travelmode=transit`,
    walking: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}&travelmode=walking`,
    driving: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}&travelmode=driving`,
  },
};

export const attraction = {
  domain: 'hachimanzaka.com',
  siteUrl: 'https://hachimanzaka.com',
  /** {{ATTRACTION_FULL_NAME}} */
  fullNameJa: '八幡坂',
  fullNameEn: 'Hachimanzaka Slope',
  /** {{ATTRACTION_SHORT_NAME}}＝ドメイン名の示す意味 */
  shortNameJa: '八幡坂',
  shortNameEn: 'Hachimanzaka',
  /** {{ATTRACTION_READING}}＝読み方」 */
  readingJa: 'はちまんざか',
  /** {{CITY_NAME}} */
  cityJa: '函館市',
  cityEn: 'Hakodate',
  /** {{STATE_PROVINCE}} */
  regionJa: '北海道',
  regionEn: 'Hokkaido',
  /** {{COUNTRY_NAME}} */
  countryJa: '日本',
  countryEn: 'Japan',
  /** {{COUNTRY_CODE_2LETTER}} */
  countryCode: 'JP',
  /** {{POSTAL_CODE}} */
  postalCode: '040-0054',
  streetAddressJa: '元町14',
  streetAddressEn: '14 Motomachi',
  /** {{LATITUDE}} / {{LONGITUDE}} */
  latitude: 41.7639012,
  longitude: 140.7118043,
  /** Google マップ表記の Plus コード */
  plusCode: 'QP76+HP 函館市 北海道',
  category: '観光名所（歴史的な坂道・展望スポット）',
  nearestStation: '函館市電「末広町」停留場 徒歩約1分',
  /** {{NEARBY_LANDMARK_1}} / {{NEARBY_LANDMARK_2}} */
  nearbyLandmark1Ja: '旧函館区公会堂',
  nearbyLandmark2Ja: '函館ハリストス正教会',
  /** {{GOVT_TOURISM_URL}} */
  govtTourismName: '函館市公式観光サイト「はこぶら」',
  govtTourismUrl: 'https://www.hakobura.jp/',
  spotPageUrl: 'https://www.hakobura.jp/spots/478',
  image: '/images/hachimanzaka-summer.webp',
  imageAlt: '八幡坂（Hachimanzaka）の夏の眺め｜北海道函館市元町から函館港を見下ろす',
  images: ['/images/hachimanzaka-summer.webp', '/images/hachimanzaka-night.webp'],
  description:
    '北海道函館市元町から函館港へまっすぐ下る坂道、八幡坂（Hachimanzaka）の観光ガイド。所在地、行き方、地図、見どころ、撮影マナー、周辺の旧函館区公会堂・函館ハリストス正教会を案内します。',
  breadcrumb: [
    { name: '日本', href: '/' },
    { name: '北海道', href: '/access' },
    { name: '函館市', href: '/nearby' },
    { name: '元町', href: '/nearby' },
    { name: '八幡坂', href: '/' },
  ],
};

/** Google マップの最新評価（ページにのみ表示し、JSON-LD には載せない） */
export const googleRating = {
  /** 最新スコア（Google マップ） */
  rating: 4.4,
  maxRating: 5,
  /** 最新レビュー総件数 */
  reviewCount: 3895,
  reviewCountText: '3,895',
  sourceName: 'Google マップ（Google Maps）のユーザー評価',
  syncedAt: '2026 年 10 月',
  sourceNote:
    'Google マップのユーザー評価より同期（同期時期：2026 年 10 月）。掲載している評価・レビューの著作権は各投稿者および Google マップに帰属します。',
  caption:
    '評価とレビュー数は Google マップ（Google Maps）のユーザー評価を同期｜同期時期：2026 年 10 月｜Google マップで全評価を見る↗',
  viewAllLabel: 'Google マップで全評価を見る',
  /** 個々のレビュー本文は転載せず、出典リンクのみ提示する（Google 掲載ポリシー対策） */
  note: 'レビュー本文は転載していません。内容は Google マップ上のユーザー投稿をご確認ください。',
};

/** 周辺の代表的スポットの Alt テンプレート用 */
export const nearbyLandmarks = [
  {
    name: attraction.nearbyLandmark1Ja,
    walk: '徒歩約7分',
    image: '/images/public-hall-winter.webp',
    alt: '旧函館区公会堂 near 八幡坂（Hachimanzaka）',
  },
  {
    name: attraction.nearbyLandmark2Ja,
    walk: '徒歩約4分',
    image: '/images/orthodox-church.webp',
    alt: '函館ハリストス正教会 near 八幡坂（Hachimanzaka）',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: '八幡坂（Hachimanzaka）はどこにありますか？',
    answer:
      '北海道函館市元町（〒040-0054）にあり、函館山の麓・元町から函館港（ベイエリア）へまっすぐ下る坂道です。Plus コードは「QP76+HP 函館市 北海道」です。',
  },
  {
    question: '見学は無料ですか？営業時間はありますか？',
    answer:
      'はい。八幡坂は公道のため入場料はかからず、時間を問わず歩けます。夜間は街灯が少ない区間があるため、暗さと足元に注意してください。',
  },
  {
    question: '八幡坂の読み方は？なんと読みますか？',
    answer:
      '「はちまんざか」と読みます。英語表記は Hachimanzaka、正式な所在地は北海道函館市元町14（〒040-0054）です。名前はかつてこの坂の上にあった函館八幡宮に由来します。',
  },
  {
    question: '見学にかかる時間はどのくらいですか？',
    answer:
      '市電「末広町」停留場から坂を上って眺望点を往復するだけなら15〜30分程度です。旧函館区公会堂や函館ハリストス正教会などの元町散策を組み合わせると半日ほど楽しめます。',
  },
  {
    question: '八幡坂の最寄り駅（市電の停留場）はどこですか？',
    answer:
      '函館市電の「末広町」停留場が最寄りです。JR函館駅前の停留場から5系統・函館どつく前行きに乗車（約10分）、下車後は山側へ徒歩約1分で坂の入口に着きます。停留場からすぐに港方向の坂が見えます。',
  },
  {
    question: 'JR函館駅から八幡坂まで歩くと何分かかりますか？',
    answer:
      'ベイエリア経由で坂の下まで、目安 約20分です。金森赤レンガ倉庫群に寄りながら海へ向かう道順で、観光と移動を兼ねられます。荷物が多い場合や急ぐ場合は、市電（約10分＋徒歩約1分）かタクシー（約5〜10分）が現実的です。',
  },
  {
    question: '函館駅からの行き方は、どの手段が便利ですか？',
    answer:
      '最短で分かりやすいのは市電です（函館駅前〜末広町 約10分＋徒歩約1分）。軽装で港の町並みを楽しみたい日は徒歩（約20分）、荷物が多い場合・雨天や積雪時はタクシー（約5〜10分）が向いています。運賃・時刻・系統は変動するため、最新の案内でご確認ください。',
  },
  {
    question: '坂を上るのにどのくらいかかりますか？',
    answer:
      '末広町停留場から八幡坂の入口まではほぼ平坦で約1分です。代表的な港の眺めは坂の上、函館西高等学校前付近からのもので、入口から上り坂を数分歩きます。勾配があるため、途中で振り返りながら休む前提で計画してください。',
  },
  {
    question: '車で行けますか？駐車場はありますか？',
    answer:
      '八幡坂そのものは車が通る生活道路で、路上駐車や坂上での長時間停車は避けてください。元町観光駐車場やベイエリアの有料駐車場に停めて徒歩で向かう方法が安心です。',
  },
  {
    question: '写真撮影のマナーを教えてください。',
    answer:
      '八幡坂は歩行者天国ではありません。必ず歩道上から撮影し、車道に出たり通行を妨げたりしないでください。周辺には学校や住宅があるため、敷地内や私有地への立ち入りも控えましょう。',
  },
  {
    question: '冬でも訪ねられますか？',
    answer:
      '一年中歩けます。八幡坂にはロードヒーティングが整備されていますが、歩道の凍結が残る場合があるため滑り止め付きの靴と防寒具をおすすめします。冬季のイルミネーション開催時期は年ごとに変わるため、事前に公式情報をご確認ください。',
  },
];

export interface SourceEntry {
  name: string;
  detail: string;
  url: string;
}

/** 資料の出典ブロック（E-E-A-T）。評価は同期元と同期時期を明記する。 */
export const sources: SourceEntry[] = [
  {
    name: 'Google マップ｜八幡坂のユーザー評価',
    detail: '評価・レビュー数｜同期時期：2026 年 10 月｜出典：Google マップのユーザー評価（著作権は各投稿者および Google マップに帰属）',
    url: mapsShareUrl,
  },
  {
    name: '函館市公式観光サイト「はこぶら」｜八幡坂',
    detail: '所在地、坂名の由来、市電末広町から徒歩約1分、冬季ロードヒーティング、撮影マナー',
    url: attraction.spotPageUrl,
  },
  {
    name: '函館市｜八幡坂で写真撮影をされる皆様へ',
    detail: '歩行者天国ではないこと、車道での撮影に対する安全上の注意',
    url: 'https://www.city.hakodate.hokkaido.jp/docs/2024052800031/',
  },
  {
    name: '函館市公式観光サイト「はこぶら」｜元町・教会・洋館・ベイエリア各スポット',
    detail: '周辺スポットの所在地、沿革、観光区分',
    url: attraction.govtTourismUrl,
  },
];
