/**
 * 八幡坂（北海道函館市元町）向けの天候モジュール。
 *
 * サーバー側（Cloudflare Workers のエッジ実行環境）で数値予報を取得し、
 * isolate 内のメモリキャッシュとエッジキャッシュで再取得を抑えます。
 * 取得に失敗した場合は null を返し、表示側で落ち着いた案内に切り替えます。
 *
 * 画面に表示するのは観測・予測値と、そこから導いた服装・持ち物の目安だけです。
 * 取得元の実装詳細を利用者に見せる必要はないため、このファイルの外へ出しません。
 */
import { attraction } from '../data/entity';

export type WeatherCategory =
  | 'clear'
  | 'partly'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunder';

export interface CategoryInfo {
  category: WeatherCategory;
  label: string;
  isSnow: boolean;
  isRain: boolean;
  heavyRain: boolean;
  isThunder: boolean;
  isFog: boolean;
}

/** 海の状態。取得できた場合のみ画面で使う */
export interface SeaState {
  waveM: number;
  surfaceTempC: number | null;
  updatedAt: string | null;
}

export interface WeatherNow {
  temp: number;
  apparent: number;
  humidity: number;
  code: number;
  label: string;
  category: WeatherCategory;
  /** 判定用のフラグ一式 */
  info: CategoryInfo;
  windMs: number;
  gustMs: number;
  isDay: boolean;
}

export interface WeatherDay {
  date: string;
  shortDate: string;
  weekday: string;
  isToday: boolean;
  code: number;
  label: string;
  category: WeatherCategory;
  tMax: number;
  tMin: number;
  apparentMax: number;
  apparentMin: number;
  precipProb: number;
  precipSum: number;
  windMax: number;
  gustMax: number;
  uvMax: number;
  humidityMean: number;
  sunrise: string;
  sunset: string;
}

export interface WeatherBundle {
  updatedAt: string;
  timezone: string;
  pointLabel: string;
  now: WeatherNow;
  today: WeatherDay;
  days: WeatherDay[];
  sea: SeaState | null;
}

/** 観測地点として表示する場所名 */
export const WEATHER_POINT_LABEL = '八幡坂周辺（北海道函館市元町）';

const ENDPOINT = 'https://api.open-meteo.com/v1/forecast';
/** 海上の状態は、八幡坂から見える港の沖合を代表点として参照する */
const MARINE_ENDPOINT = 'https://marine.open-meteo.com/v1/marine';
const SEA_POINT = { latitude: 41.7725, longitude: 140.7264 };
/** isolate 内のメモリキャッシュの有効時間（30分） */
const REVALIDATE_MS = 30 * 60 * 1000;
const TOKYO_OFFSET_MINUTES = 9 * 60;
const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

/** WMO の天気コードを、観光案内として読みやすい日本語へ変換する */
export function categorize(code: number): CategoryInfo {
  const base: CategoryInfo = {
    category: 'cloudy',
    label: '曇り',
    isSnow: false,
    isRain: false,
    heavyRain: false,
    isThunder: false,
    isFog: false,
  };

  if (code === 0) return { ...base, label: '快晴' };
  if (code === 1) return { ...base, label: '晴れ' };
  if (code === 2) return { ...base, label: '晴れ時々くもり' };
  if (code === 3) return { ...base, label: 'くもり' };
  if (code === 45 || code === 48) return { ...base, category: 'fog', label: '霧', isFog: true };
  if (code >= 51 && code <= 57) return { ...base, category: 'drizzle', label: '霧雨', isRain: true };
  if (code === 61 || code === 63) return { ...base, category: 'rain', label: '雨', isRain: true };
  if (code === 65 || code === 67) return { ...base, category: 'rain', label: '強い雨', isRain: true, heavyRain: true };
  if (code >= 66 && code <= 67) return { ...base, category: 'rain', label: '強い雨', isRain: true, heavyRain: true };
  if (code === 80) return { ...base, category: 'rain', label: 'にわか雨', isRain: true };
  if (code === 81 || code === 82) return { ...base, category: 'rain', label: '強いにわか雨', isRain: true, heavyRain: true };
  if (code >= 71 && code <= 77) return { ...base, category: 'snow', label: '雪', isSnow: true };
  if (code === 85) return { ...base, category: 'snow', label: 'にわか雪', isSnow: true };
  if (code === 86) return { ...base, category: 'snow', label: '強いにわか雪', isSnow: true, heavyRain: true };
  if (code >= 95) return { ...base, category: 'thunder', label: '雷雨', isThunder: true, isRain: true };
  return base;
}

/** 現在地のローカル日付（Asia/Tokyo） */
function localDateKey(at: number): string {
  return new Date(at + TOKYO_OFFSET_MINUTES * 60_000).toISOString().slice(0, 10);
}

/** ローカル時刻を HH:MM で整形 */
function localClock(iso: string): string {
  if (typeof iso !== 'string') return '';
  return iso.slice(11, 16);
}

function todaysStamp(): string {
  const now = new Date();
  const local = new Date(now.getTime() + TOKYO_OFFSET_MINUTES * 60_000);
  const month = String(local.getUTCMonth() + 1).padStart(2, '0');
  const day = String(local.getUTCDate()).padStart(2, '0');
  const hour = String(local.getUTCHours()).padStart(2, '0');
  const minute = String(local.getUTCMinutes()).padStart(2, '0');
  return `${month}/${day} ${hour}:${minute}`;
}

interface ForecastPayload {
  timezone?: string;
  current?: Record<string, unknown>;
  daily?: Record<string, unknown[]>;
}

const num = (value: unknown, fallback = 0): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const pick = (values: unknown, index: number): unknown => (Array.isArray(values) ? values[index] : undefined);

function buildDays(payload: ForecastPayload): WeatherDay[] {
  const daily = payload.daily ?? {};
  const dates = Array.isArray(daily.time) ? (daily.time as string[]) : [];
  const todayKey = localDateKey(Date.now());

  return dates.slice(0, 7).map((date, index) => {
    const [, month, day] = date.split('-');
    const weekdayDate = new Date(`${date}T00:00:00Z`);
    const category = categorize(num(pick(daily.weather_code, index)));
    return {
      date,
      shortDate: month && day ? `${Number(month)}/${Number(day)}` : date,
      weekday: WEEKDAYS[weekdayDate.getUTCDay()] ?? '',
      isToday: date === todayKey,
      code: num(pick(daily.weather_code, index)),
      label: category.label,
      category: category.category,
      tMax: Math.round(num(pick(daily.temperature_2m_max, index))),
      tMin: Math.round(num(pick(daily.temperature_2m_min, index))),
      apparentMax: Math.round(num(pick(daily.apparent_temperature_max, index), pick(daily.temperature_2m_max, index) as number)),
      apparentMin: Math.round(num(pick(daily.apparent_temperature_min, index), pick(daily.temperature_2m_min, index) as number)),
      precipProb: Math.round(num(pick(daily.precipitation_probability_max, index))),
      precipSum: Math.round(num(pick(daily.precipitation_sum, index)) * 10) / 10,
      windMax: Math.round(num(pick(daily.wind_speed_10m_max, index)) * 10) / 10,
      gustMax: Math.round(num(pick(daily.wind_gusts_10m_max, index)) * 10) / 10,
      uvMax: Math.round(num(pick(daily.uv_index_max, index)) * 10) / 10,
      humidityMean: Math.round(num(pick(daily.relative_humidity_2m_mean, index), 70)),
      sunrise: localClock(String(pick(daily.sunrise, index) ?? '')),
      sunset: localClock(String(pick(daily.sunset, index) ?? '')),
    };
  });
}

let memo: { at: number; value: WeatherBundle } | null = null;

/** 付与データを取れない場合の待ち時間上限 */
const OPTIONAL_TIMEOUT_MS = 3_000;

interface MarinePayload {
  current?: Record<string, unknown>;
}

/**
 * 海上の波の高さと海水温を取得する。
 * 補足情報なので取れない場合は null を返し、画面側では項目ごと出し分ける。
 */
async function getSeaState(): Promise<SeaState | null> {
  const query = new URLSearchParams({
    latitude: String(SEA_POINT.latitude),
    longitude: String(SEA_POINT.longitude),
    current: 'wave_height,sea_surface_temperature',
    timezone: 'Asia/Tokyo',
  });

  try {
    const response = await fetch(`${MARINE_ENDPOINT}?${query.toString()}`, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(OPTIONAL_TIMEOUT_MS),
      cf: { cacheEverything: true, cacheTtl: Math.floor(REVALIDATE_MS / 1000) },
    } as RequestInit & { cf?: Record<string, unknown> });
    if (!response.ok) return null;

    const payload = (await response.json()) as MarinePayload;
    const current = payload.current ?? {};
    const wave = num(current.wave_height);
    if (!Number.isFinite(wave) || wave < 0) return null;
    const rawTemp = num(current.sea_surface_temperature, Number.NaN);

    return {
      waveM: Math.round(num(current.wave_height) * 10) / 10,
      surfaceTempC: Number.isFinite(rawTemp) ? Math.round(rawTemp) : null,
      updatedAt: typeof current.time === 'string' ? current.time.slice(11, 16) : null,
    };
  } catch {
    return null;
  }
}

/**
 * 最新の天候を取得する。取得できない場合は直前の値があればそれを、
 * なければ null を返す（表示側で代替案内に切り替える）。
 */
export async function getWeather(): Promise<WeatherBundle | null> {
  const requestedAt = Date.now();
  if (memo && requestedAt - memo.at < REVALIDATE_MS) return memo.value;

  const query = new URLSearchParams({
    latitude: String(attraction.latitude),
    longitude: String(attraction.longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,wind_gusts_10m',
    hourly: 'temperature_2m',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_sum,precipitation_probability_max,uv_index_max,wind_speed_10m_max,wind_gusts_10m_max,relative_humidity_2m_mean,sunrise,sunset',
    timezone: 'Asia/Tokyo',
    forecast_days: '7',
    wind_speed_unit: 'ms',
  });

  try {
    const [response, sea] = await Promise.all([
      fetch(`${ENDPOINT}?${query.toString()}`, {
        headers: { accept: 'application/json' },
        cf: { cacheEverything: true, cacheTtl: Math.floor(REVALIDATE_MS / 1000) },
      } as RequestInit & { cf?: Record<string, unknown> }),
      getSeaState(),
    ]);
    if (!response.ok) throw new Error(`upstream ${response.status}`);

    const payload = (await response.json()) as ForecastPayload;
    const days = buildDays(payload);
    if (days.length === 0) throw new Error('no daily forecast');

    const current = payload.current ?? {};
    const nowCategory = categorize(num(current.weather_code, days[0].code));
    const now: WeatherNow = {
      temp: Math.round(num(current.temperature_2m, days[0].tMax)),
      apparent: Math.round(num(current.apparent_temperature, days[0].tMax)),
      humidity: Math.round(num(current.relative_humidity_2m, days[0].humidityMean)),
      code: num(current.weather_code, days[0].code),
      label: nowCategory.label,
      category: nowCategory.category,
      info: nowCategory,
      windMs: Math.round(num(current.wind_speed_10m) * 10) / 10,
      gustMs: Math.round(num(current.wind_gusts_10m) * 10) / 10,
      isDay: num(current.is_day, 1) === 1,
    };

    const bundle: WeatherBundle = {
      updatedAt: todaysStamp(),
      timezone: payload.timezone ?? 'Asia/Tokyo',
      pointLabel: WEATHER_POINT_LABEL,
      now,
      today: days[0],
      days,
      sea,
    };
    memo = { at: Date.now(), value: bundle };
    return bundle;
  } catch {
    return memo?.value ?? null;
  }
}

/** 天気区分に対応する線画アイコン */
export function iconFor(category: WeatherCategory, isDay = true): string {
  const open =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  const close = '</svg>';
  const cloud =
    '<path d="M7 18.5a4 4 0 0 1 .4-7.97A5.5 5.5 0 0 1 18 11.3a3.4 3.4 0 0 1-.4 7.2z" fill="currentColor" stroke="none"/>';
  const sun =
    '<circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/>';
  const moon = '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor" stroke="none"/>';

  switch (category) {
    case 'clear':
      return `${open}${isDay ? sun : moon}${close}`;
    case 'partly':
      return `${open}<circle cx="8.5" cy="8" r="3.1" fill="currentColor" stroke="none"/><path d="M9 19.5a3.6 3.6 0 0 1 .4-7.16A5 5 0 0 1 19 12.1a3.2 3.2 0 0 1-.5 7.4z" fill="currentColor" stroke="none"/>${close}`;
    case 'fog':
      return `${open}${cloud}<path d="M4 20.5h11" /><path d="M6 22.5h9" />${close}`;
    case 'drizzle':
      return `${open}${cloud}<path d="M9 18.5 8.3 20.5M12.5 18.5l-.7 2M16 18.5l-.7 2"/>${close}`;
    case 'rain':
      return `${open}${cloud}<path d="M8.5 18.5 7.5 21M12 18.5l-1 2.5M15.5 18.5l-1 2.5"/>${close}`;
    case 'snow':
      return `${open}${cloud}<path d="M9 19h.01M12 20.5h.01M15 19h.01M10.5 21.5h.01M13.5 21.5h.01" stroke-width="2"/>${close}`;
    case 'thunder':
      return `${open}${cloud}<path d="M12.5 15l-2.5 4h2l-1 3.2 3.6-4.6h-2.1z" fill="currentColor" stroke="none"/>${close}`;
    default:
      return `${open}${cloud}${close}`;
  }
}
