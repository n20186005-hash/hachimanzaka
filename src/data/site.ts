export interface NavigationItem {
  href: string;
  label: string;
  /** デスクトップの横並びメニューで使う短い表記 */
  short?: string;
}

export interface FoodSpot {
  name: string;
  area: string;
  walk: string;
  category: string;
  signature: string;
  description: string;
  address: string;
  note?: string;
}

export interface NearbySpot {
  name: string;
  walk: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const navigation: NavigationItem[] = [
  { href: '/', label: 'ホーム', short: 'ホーム' },
  { href: '/about', label: '八幡坂を知る', short: '坂を知る' },
  { href: '/history', label: '歴史と地形', short: '歴史' },
  { href: '/seasons', label: '季節の楽しみ方', short: '季節' },
  { href: '/weather', label: '天気予報', short: '天気' },
  { href: '/access', label: '交通案内', short: '交通' },
  { href: '/facilities', label: '施設・サービス', short: '施設' },
  { href: '/food', label: '周辺グルメ', short: '食事' },
  { href: '/nearby', label: '周辺散策', short: '散策' },
  { href: '/photo-spots', label: '撮影スポット', short: '撮影' },
  { href: '/memory-card', label: '旅の記念カード', short: '記念カード' },
];

export const foodSpots: FoodSpot[] = [
  {
    name: '函館元町珈琲店',
    area: '坂の途中',
    walk: '徒歩約1分',
    category: '自家焙煎珈琲',
    signature: '坂道散歩の一杯',
    description: '八幡坂沿いで、港を眺めた余韻のまま立ち寄りやすい珈琲店。坂歩きの小休止に向いています。',
    address: '函館市元町31-11',
  },
  {
    name: 'レイモンハウス元町店',
    area: '元町',
    walk: '徒歩約4分',
    category: 'ソーセージ・軽食',
    signature: '函館ゆかりのハム・ソーセージ',
    description: '元町散策の途中に立ち寄れる軽食スポット。ソーセージやホットドッグで手軽に函館らしさを味わえます。',
    address: '函館市元町30-3',
  },
  {
    name: '五島軒本店 レストラン雪河亭',
    area: '十字街寄り',
    walk: '徒歩約9分',
    category: '洋食・カレー',
    signature: '歴史ある函館洋食',
    description: '1879年創業の老舗。港町で育った洋食文化を、落ち着いた歴史建築の中で楽しめます。',
    address: '函館市末広町4-5',
    note: '混雑日や季節営業の確認をおすすめします。',
  },
  {
    name: 'ラッキーピエロ ベイエリア本店',
    area: 'ベイエリア',
    walk: '徒歩約9分',
    category: 'ハンバーガー',
    signature: 'チャイニーズチキンバーガー',
    description: '函館を代表するローカルフードの一つ。八幡坂を下り、赤レンガ倉庫群と組み合わせやすい立地です。',
    address: '函館市末広町23-18',
  },
  {
    name: 'ハセガワストア ベイエリア店',
    area: 'ベイエリア',
    walk: '徒歩約9分',
    category: '弁当・軽食',
    signature: 'やきとり弁当',
    description: '注文後に焼く串をのせた函館名物。函館では「やきとり」の名で豚串を指すことが多いのも旅の小話です。',
    address: '函館市末広町23-5',
  },
];

export const nearbySpots: NearbySpot[] = [
  {
    name: '函館ハリストス正教会',
    walk: '徒歩約4分',
    category: '歴史的建造物',
    description: '白壁と緑の屋根が印象的な元町の象徴。鐘の音から「ガンガン寺」の愛称でも親しまれています。',
    image: '/images/orthodox-church.webp',
    imageAlt: '函館ハリストス正教会 near 八幡坂（Hachimanzaka）｜雪景色の外観',
  },
  {
    name: '旧函館区公会堂',
    walk: '徒歩約7分',
    category: '重要文化財',
    description: '1910年築。ブルーグレーと黄色の華やかな外観、港を望むバルコニーが元町散歩のハイライトです。',
    image: '/images/public-hall-winter.webp',
    imageAlt: '旧函館区公会堂 near 八幡坂（Hachimanzaka）｜雪の日の外観',
  },
  {
    name: '金森赤レンガ倉庫',
    walk: '徒歩約10分',
    category: '港町・買い物',
    description: '明治期の倉庫群を活用したベイエリア。買い物、食事、運河沿いの夕景をまとめて楽しめます。',
    image: '/images/kanemori-winter.webp',
    imageAlt: '金森赤レンガ倉庫 near 八幡坂（Hachimanzaka）｜冬の倉庫群と函館山',
  },
  {
    name: '元町公園',
    walk: '徒歩約6分',
    category: '公園・眺望',
    description: '港を見下ろす高台の公園。旧北海道庁函館支庁庁舎など、開港都市の記憶が残ります。',
    image: '/images/hachimanzaka-summer.webp',
    imageAlt: '元町公園から望む函館港｜八幡坂（Hachimanzaka）周辺の夏景色',
  },
  {
    name: 'カトリック元町教会',
    walk: '徒歩約5分',
    category: '教会建築',
    description: '大三坂沿いに立つゴシック風の教会。正教会とあわせて歩くと、元町の多文化的な景観が見えてきます。',
    image: '/images/orthodox-church.webp',
    imageAlt: 'カトリック元町教会 near 八幡坂（Hachimanzaka）｜元町の教会群の冬景色',
  },
  {
    name: '函館山ロープウェイ山麓駅',
    walk: '徒歩約12分',
    category: '夜景・展望',
    description: '坂と教会を巡った後、そのまま函館山の夜景へつなげられる定番ルートの起点です。',
    image: '/images/hachimanzaka-night.webp',
    imageAlt: '冬のイルミネーションに彩られた八幡坂（Hachimanzaka）｜函館山ロープウェイ山麓駅方面',
  },
];

export const googleMapsUrl = 'https://www.google.com/maps/place/%E5%85%AB%E5%B9%A1%E5%9D%82/data=!4m7!3m6!1s0x5f9ef3aa2754fc4f:0x3626c1996788b95e!8m2!3d41.7639012!4d140.7118043!16s%2Fg%2F11gdybgpdp';
