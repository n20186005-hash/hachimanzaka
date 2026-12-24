export const forecastUrl = "https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=017000";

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

