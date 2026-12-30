export const itineraryTitle = '函館観光マップ｜八幡坂から選ぶ5つのモデルコース';
export const itineraryDescription = '函館を文化・自然・海辺・親子・大沼の5コースで案内。八幡坂や赤レンガ倉庫から大沼まで、地図で順路と移動時間を見比べ、開館・切符・予約を確認して出かけましょう。';

export const routes = [
  {
    id: 'motomachi', code: 'A', theme: '文化', color: '#9b3c30', title: '元町の洋館と八幡坂',
    time: '1時間半〜2時間', area: '末広町電停 → 八幡坂上',
    intro: '開港の歴史と坂の眺めを半日で楽しみたい人へ。基坂を先に上り、洋館から八幡坂へ山腹を横切ります。',
    advice: '開館直後に展示を見ておくと午後の混雑を避けやすくなります。八幡坂で写真を撮る際は西高校前の歩道を使い、通学時間帯は歩行者を優先しましょう。',
    booking: '両館に入るなら、旧イギリス領事館の施設案内で共通入館券の対象を確認してから、最初の窓口で尋ねると当日の購入がスムーズです。外観と坂だけなら券は不要です。',
    stops: [
      { name: '函館市旧イギリス領事館', short: '旧イギリス領事館', href: '/nearby/british-consulate/', gettingThere: '末広町電停から基坂を徒歩約5分', visit: '開館直後に25〜35分', access: '展示室は有料。通常の個人見学は当日窓口へ。冬は17時閉館、年末年始に休館があります。' },
      { name: '旧函館区公会堂', short: '旧函館区公会堂', href: '/nearby/old-public-hall/', gettingThere: '基坂を上り、元町公園沿いに徒歩3〜5分', visit: '午前中に30〜45分', access: '館内は有料。公開時間と休館日は季節・行事で変わるため、公式のお知らせを確認してください。' },
      { name: '八幡坂', short: '八幡坂', href: '/photo-spots', gettingThere: '元町の山側の通りを徒歩5〜8分', visit: '日中に10〜20分', access: '公道で無料。予約不要。車道や学校の敷地に入らず、坂上の歩道から港を眺めます。' },
    ],
    sources: [
      { title: '領事館の開館・共通券', href: 'https://www.fbcoh.net/guide' },
      { title: '公会堂の公開情報', href: 'https://hakodate-kokaido.jp/' },
      { title: 'はこぶらの八幡坂案内', href: 'https://www.hakobura.jp/spots/478' },
    ],
  },
  {
    id: 'mountain', code: 'B', theme: '自然', color: '#286346', title: '函館山の森を歩く',
    time: '2〜3時間', area: 'ふれあいセンター → 山頂 → 山麓駅',
    intro: '夜景の前に森を歩きたい人へ。宝来町電停から登山口まで徒歩約20分。旧登山道は登山口から山頂まで片道約1時間が目安です。',
    advice: '路面が乾いた日の午前に出発し、閉鎖区間がある日は指定された経路を確認してください。雨や積雪で足元が悪ければ山歩きを外し、運行中のロープウェイで展望台だけ訪ねられます。',
    booking: '下りをロープウェイにする場合は片道運賃と最終便を出発前に確認。乗車は約3分、乗車待ちは別です。運休や日没が迫る日は無理に登らず、麓で散策します。',
    stops: [
      { name: '函館山ふれあいセンター', short: 'ふれあいセンター', href: 'https://www.hakodate-jts-kosya.jp/park/hakodateyama/', gettingThere: '宝来町電停から上り坂を徒歩約20分', visit: '朝に10〜15分', access: '登山口の案内拠点。開館は8時45分〜17時30分。掲示で通行状況を確認します。' },
      { name: '旧登山道・五合目', short: '旧登山道五合目', href: 'https://www.hakobura.jp/features/177', gettingThere: '登山口から旧登山道を徒歩約30分', visit: '午前中に5〜10分休憩', access: '開放中の遊歩道は入山券・予約不要。千畳敷方面と分かれる標識で山頂方面を確認し、草花は採らずに観察します。' },
      { name: '函館山山頂展望台', short: '函館山山頂', href: '/nearby/mount-hakodate-ropeway/', gettingThere: '五合目から旧登山道を徒歩約30分', visit: '日中に20〜35分', access: '展望とロープウェイの運賃は別。建物の営業時間、ロープウェイの運行、視界を出発前に確認します。' },
    ],
    sources: [
      { title: '緑地管理者の開館・通行案内', href: 'https://www.hakodate-jts-kosya.jp/park/hakodateyama/' },
      { title: 'はこぶらの旧登山道案内', href: 'https://www.hakobura.jp/features/177' },
      { title: 'ロープウェイの運行・運賃', href: 'https://334.co.jp/ropeway/price/' },
    ],
  },
  {
    id: 'harbor', code: 'C', theme: '海辺', color: '#006681', title: '緑の島から駅前の港へ',
    time: '2〜3時間', area: '大町電停 → JR函館駅',
    intro: '海側から八幡坂のある斜面を見たい人へ。緑の島を起点に倉庫街と旧連絡船を歩いてつなぎ、駅前で終えます。',
    advice: '風が強い日は外周を短くして、倉庫で休憩を。夕景を優先すると摩周丸の入館締切に間に合わないことがあるので、午後早めに緑の島を出ます。',
    booking: '摩周丸へ入るなら最終入館と臨時休館を先に確認。個人は現地で入館券を購入できます。船内見学を省いて岸から眺める散歩にもできます。',
    stops: [
      { name: '緑の島', short: '緑の島', href: '/nearby/midori-island/', gettingThere: '大町電停から新島橋を渡って徒歩約10分', visit: '午前か午後早めに20〜30分', access: '入場無料。開門時間内に訪ね、催事規制とトイレの工事状況は市の案内で確認します。' },
      { name: '金森赤レンガ倉庫', short: '赤レンガ倉庫', href: '/nearby/kanemori-red-brick/', gettingThere: '新島橋を戻り、港側の公道を徒歩12〜18分', visit: '昼前か午後早めに30〜45分', access: '外の散策は無料。物販・飲食の営業時間は店舗や催事で異なります。' },
      { name: '青函連絡船記念館 摩周丸', short: '摩周丸', href: 'https://www.city.hakodate.hokkaido.jp/docs/2014022000311/', gettingThere: '倉庫街から朝市側へ徒歩12〜18分。見学後はJR函館駅まで徒歩約3分', visit: '入館締切より前に35〜50分', access: '船内は有料。通常の入館締切は4〜10月17時、11〜3月16時。船舶検査や荒天で臨時休館があります。' },
    ],
    sources: [
      { title: '函館市の緑の島案内', href: 'https://www.city.hakodate.hokkaido.jp/docs/2014010700629' },
      { title: '赤レンガ倉庫の営業案内', href: 'https://hakodate-kanemori.com/' },
      { title: '赤レンガ倉庫の徒歩アクセス', href: 'https://hakodate-kanemori.com/access' },
      { title: '摩周丸の開館・入館券', href: 'https://mashumaru.com/?%E5%96%B6%E6%A5%AD%E6%A1%88%E5%86%85%2C3=' },
    ],
  },
  {
    id: 'family', code: 'D', theme: '親子', color: '#825405', title: '青柳町から函館公園へ',
    time: '1時間半〜2時間半', area: '青柳町電停 → 函館公園 → 青柳町電停',
    intro: '幼児や小学生と、遊ぶ・動物を見る・展示を見るを一か所で組み合わせるコース。函館駅前から谷地頭行きに乗ると、公園内の博物館まで市電と徒歩で約20分です。',
    advice: '乗り物を目当てにするなら営業日の午前から。雨が強い日は博物館を先にし、休館日なら園内の予定を短くして元町の公開中の洋館へ。園内移動の分数は余裕を見た目安です。',
    booking: 'こどものくには一般の乗り物券を現地で購入します。団体や対象者向けの特別企画は条件と事前予約の要否を公式案内で確認してください。動物施設と園路だけでも回れます。',
    stops: [
      { name: '函館公園こどものくに', short: 'こどものくに', href: 'https://www.city.hakodate.hokkaido.jp/hakosuku-map/info/2025022700132/', gettingThere: '青柳町電停から徒歩約2分', visit: '営業日の午前に35〜60分', access: '入園無料、乗り物は券が必要。営業日・時間と遊具ごとの年齢条件を確認します。' },
      { name: '函館公園の動物施設', short: '公園の動物施設', href: '/nearby/hakodate-park/', gettingThere: '遊園地から園路を徒歩3〜6分', visit: '午前中に15〜25分', access: '見学は無料。園内案内の公開時間に合わせ、動物に餌を与えず柵の外から見学します。' },
      { name: '市立函館博物館', short: '市立函館博物館', href: '/nearby/hakodate-city-museum/', gettingThere: '動物施設から園路を徒歩3〜6分。正面入口経由で青柳町電停まで徒歩約7分', visit: '昼前後に25〜40分', access: '有料。月曜や毎月最終金曜などに休館あり。展示で料金・休館日が変わるので市の案内を確認します。' },
    ],
    sources: [
      { title: '公園管理者の動物施設案内', href: 'https://www.hakodate-jts-kosya.jp/park/hakodate/animal/' },
      { title: 'こどものくにの営業・乗り物券', href: 'https://kodomonokuni.sakuraweb.com/' },
      { title: '市立函館博物館の開館・交通', href: 'https://www.city.hakodate.hokkaido.jp/docs/2015121000080' },
    ],
  },
  {
    id: 'onuma', code: 'E', theme: '郊外', color: '#6b4888', title: '七飯町・大沼の湖畔へ',
    time: '往復込み3時間半〜5時間', area: 'JR函館駅 → 大沼公園駅 → JR函館駅',
    intro: '市街地を半日離れ、駒ヶ岳と湖の島を見たい人へ。函館駅から大沼公園駅に停まる特急北斗で片道約30分。帰りの列車まで湖畔を二方向に歩けます。',
    advice: '風が穏やかな朝に湖畔へ。橋や木道の凍結、季節閉鎖、積雪がある日は開放中の広場中心に短縮します。結氷していても管理区域外の湖面には立ち入りません。',
    booking: '特急北斗は全車指定席なので、行きと帰りの停車便を選び、日程が決まったら指定席を確保します。普通列車も大沼公園駅に停まる便を選び、往復時刻を確認してから出発してください。',
    stops: [
      { name: '大沼公園広場', short: '大沼公園広場', href: 'https://www.onuma-guide.com/natures/routeguide', gettingThere: 'JR大沼公園駅から案内に沿って徒歩約5分', visit: '午前に15〜25分', access: '広場の散策は無料・予約不要。催事の日は通行や混雑の案内を確認します。' },
      { name: '大島の路・千の風モニュメント', short: '大島・千の風', href: 'https://www.onuma-guide.com/navimap/category/route/route3/', gettingThere: '公園広場から続く大島の路へ。周回徒歩約15分', visit: '午前に、写真休憩込みで20〜30分', access: '開放中の散策路は無料・予約不要。橋の手前で滑りやすさを確認します。' },
      { name: '夕日の小沼道', short: '夕日の小沼道', href: 'https://www.onuma-guide.com/natures/routeguide', gettingThere: '大島の路から広場へ戻り、小沼側の案内へ。散策路は徒歩約25分', visit: '午後早めに、休憩込みで30〜40分', access: '開放中の散策路は無料・予約不要。夕方を選ぶ場合は日没と帰りの列車を先に確認します。' },
    ],
    sources: [
      { title: '大沼公園広場と散策コース', href: 'https://www.onuma-guide.com/natures/routeguide' },
      { title: '北海道公式観光サイトの鉄道アクセス', href: 'https://www.visit-hokkaido.jp/access/in_hokkaido_1_8_6.html' },
      { title: 'JR北海道の指定席案内', href: 'https://www.jrhokkaido.co.jp/zensha/' },
    ],
  },
];

export const itineraryFaqs = [
  { question: '函館で2時間だけ空いていたら、どのコースが回りやすい？', answer: '末広町から元町の文化コースへ。両館の見学と坂上の写真に時間を取れます。閉館後なら、海辺コースを金森赤レンガ倉庫から駅前までに短縮すると帰りの列車に合わせやすくなります。' },
  { question: '車なしでも函館山や大沼を回れますか？', answer: '函館山は市電と坂道の徒歩、下山にロープウェイを組み合わせられます。大沼はJR大沼公園駅から広場まで徒歩約5分。大沼公園駅に停まる往復便を先に選び、特急北斗なら指定席を用意してください。' },
  { question: '冬や雨の函館で歩きやすいコースは？', answer: '凍結時は八幡坂上や登山道を無理に歩かず、赤レンガ倉庫と開館中の摩周丸を中心に。港の風や船の運営情報を確認し、荒天時は営業中の屋内施設を一か所選びます。' },
  { question: 'ベビーカーで回るならどのコースがおすすめ？', answer: '海辺コースを倉庫周辺の平坦な区間に絞れば、坂上のコースより移動の負担を抑えられます。摩周丸の乗船口には階段があるため、入館したい場合は事前に施設へ相談してください。函館公園では園路の勾配や段差に応じて順番を変えられます。' },
];
