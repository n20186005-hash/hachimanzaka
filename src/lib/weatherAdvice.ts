/**
 * 予報値から「今日どう動くか」を導く提案エンジン。
 *
 * 方針：
 * ・専門用語は使わず、観光客がそのまま行動に移せる日本語に翻訳する（湿度の数値は「湿度が高い」に言い換える）
 * ・当てはまらない項目は作らない。傘が必要ない日に傘の提案を出さない
 * ・警報級の条件は最優先で上に置き、通常の提案は短く絞る
 * ・八幡坂の立地（港へ下る急坂・風の通り道・冬の凍結）に合わせた場面別の提案を含む
 */
import type { CategoryInfo, SeaState, WeatherCategory } from './weather';

/** 提案を組み立てるための入力一式 */
export interface AdvisoryInput {
  category: CategoryInfo;
  label: string;
  tMax: number;
  tMin: number;
  apparentMax: number;
  apparentNow: number | null;
  humidity: number;
  precipProb: number;
  precipSum: number;
  windMs: number;
  gustMs: number;
  uv: number;
  sunset: string;
  sea: SeaState | null;
}

export interface WeatherAlert {
  id: string;
  /** warning が優先度高。UI で色分けする */
  level: 'warning' | 'caution';
  title: string;
  body: string;
}

export interface VisitorAdvice {
  headline: string;
  /** 全体の雰囲気。UI のアクセント色に使う */
  tone: 'good' | 'mixed' | 'harsh';
  alerts: WeatherAlert[];
  dressing: string[];
  plan: string[];
  gear: string[];
  /** 海の状態が取得できた場合だけ入る補足 */
  seaNote: string | null;
}

export interface DayBrief {
  /** 7日カードに出す短いタグ（最大3つ・不要なら空） */
  tags: string[];
  level: 'good' | 'mixed' | 'harsh';
}

/** 判定のしきい値（日本人旅行者の一般的な感覚に合わせて設定） */
const LIMIT = {
  heat: 32,
  warm: 28,
  coldMax: 10,
  chill: 3,
  diurnal: 8,
  uvStrong: 5,
  uvMild: 3,
  rainSure: 60,
  rainMaybe: 30,
  windCaution: 8,
  windSevere: 13.9,
  gustSevere: 20,
  freeze: 0,
  waveCaution: 2,
  waveSevere: 3,
};

const uniq = (values: string[]) => [...new Set(values)];

/** 風速(m/s)を日常生活の言葉へ（天気図の階級ではなく体感で表現） */
export function friendlyWind(ms: number): string {
  if (ms < 1.6) return 'ほとんど無風';
  if (ms < 3.4) return '風は弱め';
  if (ms < 5.5) return '心地よい風';
  if (ms < 8) return '風がやや強い';
  if (ms < 10.8) return '強い風';
  if (ms < 13.9) return 'かなり強い風';
  return '非常に強い風';
}

/** 紫外線の数値を言い換える */
export function friendlyUv(uv: number): string {
  if (uv >= 8) return '紫外線が非常に強い';
  if (uv >= LIMIT.uvStrong) return '紫外線が強い';
  if (uv >= LIMIT.uvMild) return '紫外線は中程度';
  return '紫外線は弱め';
}

/** 湿度の数値を言い換える（パーセント表示は避ける） */
export function friendlyHumidity(humidity: number): string {
  if (humidity >= 85) return '空気がしっとり重い';
  if (humidity >= 70) return '湿り気が多め';
  if (humidity <= 35) return '空気が乾燥気味';
  return '過ごしやすい湿り気';
}

function buildAlerts(input: AdvisoryInput): WeatherAlert[] {
  const alerts: WeatherAlert[] = [];
  const { category, tMax, tMin, precipSum, windMs, gustMs, sea } = input;

  if (category.isThunder) {
    alerts.push({
      id: 'thunder',
      level: 'warning',
      title: '雷雨のおそれがあります',
      body: '開けた場所・樹木の下・岸壁は避け、建物の中へ移れる行動計画にしてください。海上では落雷の危険が特に高まります。',
    });
  }
  if (category.heavyRain || precipSum >= 20) {
    alerts.push({
      id: 'heavyrain',
      level: 'warning',
      title: '雨が強まる見込みです',
      body: '足元と視界が急に悪くなります。坂の下りは手すり側を選び、時間に余裕を持って行動してください。',
    });
  }
  if (windMs >= LIMIT.windSevere || gustMs >= LIMIT.gustSevere) {
    alerts.push({
      id: 'wind',
      level: 'warning',
      title: '風が非常に強い状態です',
      body: '看板・仮設物・岸壁の波しぶきから距離をとり、帽子や傘は飛ばされにくい形のものにしてください。坂の上ほど風は強まります。',
    });
  }
  if (tMax >= LIMIT.heat) {
    alerts.push({
      id: 'heat',
      level: 'warning',
      title: '暑さの厳しい一日です',
      body: '日中の長時間の外出は避け、涼しい屋内へ退避できる行程に組み替えてください。水分補給をこまめにとりましょう。',
    });
  }
  if (category.isSnow && (category.heavyRain || precipSum >= 10)) {
    alerts.push({
      id: 'snow',
      level: 'caution',
      title: 'まとまった雪の予報です',
      body: '除雪や圧雪で歩道の幅が変わります。移動時間を多めに見て、滑りにくい靴を選んでください。',
    });
  }
  if (tMin <= LIMIT.freeze) {
    alerts.push({
      id: 'freeze',
      level: 'caution',
      title: '路面の凍結に注意',
      body: '未明から朝にかけて凍結していることがあります。八幡坂の車道は融雪設備がありますが、周辺の歩道や階段は凍ったままの場合があります。手すりを使ってください。',
    });
  }
  if (category.isFog) {
    alerts.push({
      id: 'fog',
      level: 'caution',
      title: '霧で見通しが悪くなりそうです',
      body: '港や船舶の運航に影響が出ることがあります。展望は視界が戻る時間帯へ回し、運行状況は各事業者の案内で確認してください。',
    });
  }
  if (sea && sea.waveM >= LIMIT.waveSevere) {
    alerts.push({
      id: 'wave',
      level: 'caution',
      title: '波が高い状態です',
      body: '防波堤や岸壁には近づかず、高い場所からの眺めに切り替えてください。海上の遊覧は欠航になる可能性があります。',
    });
  }

  return alerts.sort((a, b) => (a.level === b.level ? 0 : a.level === 'warning' ? -1 : 1)).slice(0, 3);
}

function buildDressing(input: AdvisoryInput): string[] {
  const { category, tMax, tMin, apparentMax, apparentNow, precipProb, windMs } = input;
  const dressing: string[] = [];
  const apparent = apparentNow ?? apparentMax;

  if (tMax <= LIMIT.coldMax) {
    dressing.push('厚手の上着と、首元を覆えるものを。手足の冷え対策もあると安心です。');
  } else if (tMax >= LIMIT.heat) {
    dressing.push('通気性のよい軽装で、汗をかいても乾きやすい素材を選んでください。');
  } else if (tMax >= LIMIT.warm) {
    dressing.push('風を通す薄手の服装が快適です。日陰と日向の差が出やすい一日になります。');
  }

  if (apparent <= LIMIT.chill) {
    dressing.push('体感はさらに低くなります。風を通さない上着を一枚重ねてください。');
  }
  if (tMax - tMin >= LIMIT.diurnal) {
    dressing.push('朝夕と日中で差が出ます。脱ぎ着しやすい羽織ものを一枚。');
  }
  if (category.isRain || category.isSnow || precipProb >= LIMIT.rainSure) {
    dressing.push('濡れると一気に冷えます。はっ水のある上着が役立ちます。');
  }
  if (windMs >= LIMIT.windCaution) {
    dressing.push('風であおられやすいゆったりした服は避け、短めの上着が扱いやすいです。');
  }

  if (dressing.length === 0) {
    dressing.push('歩きやすい靴と、坂の上で羽織れる一枚があれば十分楽しめます。');
  }
  return uniq(dressing).slice(0, 3);
}

function buildPlan(input: AdvisoryInput, hasWarning: boolean): string[] {
  const { category, tMax, precipProb, uv, sunset, sea } = input;
  const plan: string[] = [];

  if (hasWarning) {
    plan.push('安全第一で行程を組み替え、屋内に退避できる選択肢を先に決めておきましょう。');
  }

  if (category.isSnow) {
    plan.push('雪の日の長時間の屋外歩きは避け、途中で屋内に退避できる行程に組み替えましょう。');
  } else if (category.heavyRain || precipProb >= LIMIT.rainSure) {
    plan.push('坂と海の眺めは後日に回し、資料館・飲食店など屋内中心の行程が無難です。');
    plan.push('遊覧船や山頂へ向かう交通は、運休・欠航になる場合があります。');
  } else if (precipProb >= LIMIT.rainMaybe || category.isRain) {
    plan.push('天気が崩れる前に、坂の上からの眺めを先に見ておく順番がおすすめです。');
    plan.push('濡れた歩道と白線は滑りやすくなります。下りは歩幅を小さく。');
  }

  if (category.isFog) {
    plan.push('展望は視界が戻る時間帯へ回し、先に元町の路地や建物の外観を歩いて見る方法が有効です。');
  }
  if (category.isSnow) {
    plan.push('除雪で歩道が狭くなっている場所があります。写真の立ち位置は車道を避けて確保してください。');
  }

  if (category.category === 'clear' || category.category === 'partly') {
    plan.push('空と海の色がよく出ます。日没' + (sunset ? `（${sunset}）` : '') + '前後の時間に港を見下ろす計画が組みやすくなります。');
  }
  if (category.category === 'cloudy') {
    plan.push('光が柔らかく写真に向いた一日です。日差しが強くないぶん長く歩けます。');
  }
  if (tMax >= LIMIT.heat) {
    plan.push('日中の外出は短く区切り、朝夕に町歩きを寄せるのが現実的です。');
  }
  if (uv >= LIMIT.uvStrong) {
    plan.push('日差しの強い時間帯は日陰を選び、短い距離ごとに休憩を入れてください。');
  }
  if (sea && sea.waveM >= LIMIT.waveCaution) {
    plan.push('波が上がっているため、岸壁での撮影は控えめに。高い位置からの眺めに切り替えましょう。');
  }

  if (plan.length === 0) {
    plan.push('天候は穏やかで、海へ下る坂の散策に向いた条件です。屋外の見学を予定どおり組んで大丈夫です。');
  }
  return uniq(plan).slice(0, hasWarning ? 2 : 3);
}

function buildGear(input: AdvisoryInput): string[] {
  const { category, tMax, tMin, apparentMax, apparentNow, precipProb, precipSum, windMs, uv, sea } = input;
  const gear: string[] = [];
  const rainy = category.isRain || category.isThunder;

  if (category.isThunder) {
    gear.push('レインウェア（雷が鳴っているときは傘を使わないのが安全です）');
  } else if (!category.isSnow && (precipProb >= LIMIT.rainSure || rainy || precipSum >= 3)) {
    gear.push(windMs >= LIMIT.windCaution ? 'レインウェア（風の強い日は長い傘は危険です）' : '折りたたみ傘');
  } else if (!category.isSnow && precipProb >= LIMIT.rainMaybe) {
    gear.push('念のための折りたたみ傘');
  }

  if (uv >= LIMIT.uvStrong) {
    gear.push('日焼け止め', 'つばのある帽子', 'サングラス');
  }

  if (tMax >= LIMIT.warm) {
    gear.push('飲み物（こまめな水分補給）');
  }
  if (tMax >= LIMIT.heat) {
    gear.push('冷却タオルなどの暑さ対策用品');
  }
  if (tMax <= LIMIT.coldMax) {
    gear.push('手袋・マフラー');
  }
  if ((apparentNow ?? apparentMax) <= LIMIT.chill) {
    gear.push('カイロ');
  }
  if (category.isSnow || tMin <= LIMIT.freeze) {
    gear.push('滑りにくい靴底の靴');
  }
  if (tMax - tMin >= LIMIT.diurnal) {
    gear.push('脱ぎ着しやすい羽織もの');
  }
  if (windMs >= LIMIT.windCaution) {
    gear.push('飛ばされにくい帽子');
  }
  if (category.category === 'clear' && sea) {
    gear.push('夕暮れを撮るなら予備バッテリー');
  }

  return uniq(gear).slice(0, 5);
}

function buildSeaNote(input: AdvisoryInput): string | null {
  const { sea } = input;
  if (!sea) return null;
  const parts = [`海上の波の高さは約 ${sea.waveM.toFixed(1)}m の見込みです。`];
  if (typeof sea.surfaceTempC === 'number') parts.push(`海水温はおよそ ${Math.round(sea.surfaceTempC)}℃。`);
  parts.push(
    sea.waveM >= LIMIT.waveSevere
      ? '波が高いため、岸壁や防波堤には近づかないでください。'
      : sea.waveM >= LIMIT.waveCaution
        ? '海側の足元は波しぶきで濡れていることがあります。'
        : '海側の散策も組み込みやすい状態です。',
  );
  return parts.join('');
}

/**
 * 予報値一式から、3分類（服装・過ごし方・持ち物）と警戒情報を作る。
 * 画面には「当てはまったものだけ」が並ぶ。
 */
export function buildVisitorAdvice(input: AdvisoryInput): VisitorAdvice {
  const alerts = buildAlerts(input);
  const hasWarning = alerts.some((alert) => alert.level === 'warning');
  const tone: VisitorAdvice['tone'] = hasWarning
    ? 'harsh'
    : alerts.length > 0 || input.precipProb >= LIMIT.rainMaybe || input.tMax <= LIMIT.coldMax
      ? 'mixed'
      : 'good';

  return {
    headline: [
      input.label,
      `${input.tMin}〜${input.tMax}℃`,
      friendlyUv(input.uv),
      friendlyWind(input.windMs),
    ].join('｜'),
    tone,
    alerts,
    dressing: buildDressing(input),
    plan: buildPlan(input, hasWarning),
    gear: buildGear(input),
    seaNote: buildSeaNote(input),
  };
}

/** 7日カード用の要点タグ。条件に合うものだけを並べる */
export function buildDayBrief(day: {
  category: WeatherCategory;
  precipProb: number;
  precipSum: number;
  tMax: number;
  tMin: number;
  windMax: number;
  uvMax: number;
  gustMax?: number;
}): DayBrief {
  const tags: string[] = [];
  let level: DayBrief['level'] = 'good';

  if (day.category === 'thunder') {
    tags.push('雷雨に注意');
    level = 'harsh';
  } else if (day.tMin <= LIMIT.freeze) {
    tags.push('凍結注意');
    level = 'mixed';
  }

  if (day.windMax >= LIMIT.windSevere || (day.gustMax ?? 0) >= LIMIT.gustSevere) {
    tags.push('風が非常に強い');
    level = 'harsh';
  } else if (day.windMax >= LIMIT.windCaution) {
    tags.push('風が強め');
    if (level === 'good') level = 'mixed';
  }

  if (day.precipProb >= LIMIT.rainSure || day.precipSum >= 10) {
    tags.push('雨具が必要');
    if (level === 'good') level = 'mixed';
  } else if (day.precipProb >= LIMIT.rainMaybe) {
    tags.push('傘があると安心');
    if (level === 'good') level = 'mixed';
  }

  if (day.tMax >= LIMIT.heat) {
    tags.push('暑さ対策を');
    level = 'harsh';
  } else if (day.tMax >= LIMIT.warm) {
    tags.push('飲み物を携帯');
  }

  if (day.uvMax >= LIMIT.uvStrong) tags.push('日焼け対策');
  if (day.tMax <= LIMIT.coldMax) tags.push('厚手の上着を');
  if (day.tMax - day.tMin >= LIMIT.diurnal) tags.push('寒暖差に注意');

  if (tags.length === 0) tags.push('散策に向いた日');

  return { tags: tags.slice(0, 3), level };
}
