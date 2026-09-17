# 八幡坂 観光ガイド

函館・元町の八幡坂を紹介する、日本語のみの多ページ観光サイトです。

## 技術構成

- Astro 7.1.6
- Tailwind CSS 4.3.3（`@tailwindcss/vite`）
- TypeScript 6.0.3（strict）
- pnpm 11.18.0
- Cloudflare Workers + `@astrojs/cloudflare` 14.1.7
- データベース、ログイン、CMSなし
- Google Analytics 4: `G-HXM22WWPKP`

## ページ

- `/` ホーム（評価、天気、見どころ、FAQ、出典）
- `/about` 八幡坂の由来、季節、撮影マナー
- `/history` 歴史年表、地形の成り立ち、自然観察、訪問者の責任
- `/seasons` 四半期の戦略表、月ごとの目安、気象・海・生きものの総合分析、目的別プラン、モデルコース
- `/weather` 天気専用ページ（現在値と7日間の予報、服装・持ち物の目安）
- `/access` 交通手段の比較表、JR函館駅からの3ルート比較、空港・駅・新函館北斗・港・温泉・タクシー別の詳しい経路、交通のFAQ
- `/facilities` トイレ・休憩・駐車・食事・宿泊・買い物・給油充電・医療を種類の単位で中立的に案内
- `/food` 周辺グルメ
- `/nearby` 周辺スポットと散策コース
- `/memory-card` 端末内Canvasで作る旅の記念カード
- `/credits` 写真ライセンスと情報出典
- `/privacy` プライバシー

## コンテンツのデータファイル

ページ本文のデータは `src/data/` に分離しています。更新時は該当ファイルだけを差し替えてください。

| ファイル | 内容 |
| --- | --- |
| `entity.ts` | 景点エンティティ設定、Google マップの評価、FAQ、出典（SEO の唯一の設定箇所） |
| `site.ts` | ナビゲーション、周辺スポット、メモリーカードのスタイル |
| `transport.ts` | 交通手段の比較表、起点別の詳しい経路、共通の注意 |
| `facilities.ts` | 施設・サービスの種別データ（店舗名は掲載しない方針） |
| `seasons.ts` | 四半期戦略、月ごとの目安、環境分析、目的別プラン、モデルコース |
| `history.ts` | 歴史年表、地形・自然・町並みの解説、訪問者の責任 |

## 天気モジュール

`/weather` とホーム（コンパクト版）で、サーバー側で取得した最新の天気と予報を表示します。

- `src/lib/weather.ts`：サーバー側で取得。`output: 'server'`（Workers上でのオンデマンド描画）で動作します
  - isolate 内のメモリキャッシュ 30分＋エッジキャッシュ（`cf.cacheTtl`）
  - 取得失敗時は直前の値にフォールバックし、無い場合は代替案内を表示
  - 海上の波の高さ・海水温も補足的に取得します（取れない場合はその項目だけ非表示）
- `src/lib/weatherAdvice.ts`：`src/components/WeatherSection.astro` に渡す提案を生成します
  - 降水確率・降水量・風・気温・紫外線・凍結・波のしきい値から、**服装 / 過ごし方 / 持ち物** の3分類を出力
  - 当てはまらない提案は作らない（晴れの日に傘を出さない、雪の日には傘を出さない）
  - 雷・強雨・強風・猛暑は赤い「警戒情報」として最優先表示。該当時は通常の提案を2件に絞る
  - 専門用語を避け、湿度や紫外線は体感的な日本語に翻訳して表示
- `src/components/WeatherSection.astro`：`compact` 指定で要点のみ表示（ホーム・`/seasons`）。7日カードには日ごとの要点タグを表示
- `/weather` の「提案はどのように決まるか」で、しきい値と出力の対応表を公開しています（独自の目安であり公式の警報ではありません）
- 観測地点の緯度経度は `entity.ts` の `latitude` / `longitude` を利用します

## 単一景点エンティティ設定

`src/data/entity.ts` が、景点を検索エンティティへ束縛するための唯一の設定ファイルです。転用時はここだけを差し替えます。

| 変数 | 現在の値 |
| --- | --- |
| `DOMAIN_NAME` | hachimanzaka.com |
| `ATTRACTION_FULL_NAME` | 八幡坂 / Hachimanzaka Slope |
| `ATTRACTION_SHORT_NAME` | 八幡坂（Hachimanzaka） |
| `CITY_NAME` | 函館市 / Hakodate |
| `STATE_PROVINCE` | 北海道 / Hokkaido |
| `COUNTRY_NAME` | 日本 / Japan（`COUNTRY_CODE_2LETTER`: JP） |
| `POSTAL_CODE` | 040-0054 |
| `LATITUDE` / `LONGITUDE` | 41.7639012 / 140.7118043 |
| `MAPS_SHARE_URL` | https://maps.app.goo.gl/88CN8Rndqwbbamfj6 |
| `NEARBY_LANDMARK_1` / `2` | 旧函館区公会堂 / 函館ハリストス正教会 |
| `GOVT_TOURISM_URL` | 函館市公式観光サイト「はこぶら」 |

構造化データは `BaseLayout.astro` が生成します。

- `TouristAttraction`（`@id`、`image`、`address`、`geo`、`hasMap`、`sameAs`、`containedInPlace`）…全ページ共通
- `FAQPage` …トップページの FAQ ブロックと同一内容
- `BreadcrumbList` …トップページのパンくずと同一内容

Google マップの評価・レビューは JSON-LD には入れず、ページ上にのみ表示します（後述）。

## 評価の引用ポリシー

トップページの評価ブロックは Google マップのユーザー評価を引用しています。スコア・レビュー件数を更新する場合は `src/data/entity.ts` の `googleRating` を書き換えてください。

- 評価：4.4 / 5
- レビュー件数：3,833 件
- 同期時期：2026 年 9 月
- レビュー本文は転載せず、Google マップへのリンクのみ提示
- 出典明記：「Google マップのユーザー評価より同期（同期時期：2026 年 9 月）。掲載している評価・レビューの著作権は各投稿者および Google マップに帰属します。」
- 参考：`/credits` の「主な確認先」にも同じ出典・同期時期を掲載

## SEO 運用メモ

検索流入の多くが「アクセス」「行き方」系の日本語クエリのため、次の前提で運用します。

**タイトルと説明文**

- 各ページは `BaseLayout.astro` の `<BaseLayout seoTitle="..." description="...">` で検索結果用の文言を指定します（`seoTitle` なしの場合は自動生成のタイトル）
- 目安：タイトル 30〜40文字（主要語を前に置く）、説明 110〜120文字
- 主要ページの現在の狙い
  - `/`：八幡坂（はちまんざか）観光ガイド｜函館・元町の絶景坂道と行き方
  - `/access`：八幡坂へのアクセス完全ガイド｜函館駅・市電「末広町」からの行き方と徒歩時間
  - `/about`：読み方・名前の由来
  - `/facilities`：駐車場・トイレ・休憩所

**コンテンツの対応キーワード**

| クエリ意図 | 対応箇所 |
| --- | --- |
| `函館駅から八幡坂` / `徒歩` / `行き方` | `/access` の「JR函館駅から八幡坂へ｜市電・徒歩・タクシーの3ルート」と FAQ |
| `八幡坂 市電` / `最寄り駅` | `/access` 上部の案内表示・ステップ、FAQ「最寄り駅（停留場）」 |
| `八幡坂 駐車場` | `/access` の「BY CAR」→ `/facilities#parking`、`/facilities` の駐車種別 |
| `八幡坂 読み方` | ホームのヒーローと本文、`/about` の導入、`entity.ts` の FAQ |

**構造化データ**

- 全ページ：`TouristAttraction`（`@id`、`image`、`address`、`geo`、`hasMap`、`sameAs`、`containedInPlace`）
- トップページ：`FAQPage`（FAQブロックと同一内容）＋ `BreadcrumbList`
- `/access`：`FAQPage`（このページ専用の質問。追加スキーマは `access.astro` の `extraSchemas`）
- 追加方法は `BaseLayout.astro` の `extraSchemas` 配列

**URL の正規化（https・www有無の統一）**

- `src/middleware.ts`：`http` → `https`、`www.hachimanzaka.com` → `hachimanzaka.com` を 301 で返します（localhost とプレビュードメインは対象外）。https の応答には HSTS ヘッダーを付与します
- `public/_headers`：静的アセット向けに `Strict-Transport-Security` を設定
- デプロイ先の Cloudflare でも「Always Use HTTPS」と HSTS を有効にしてください（二重の保険）

## PWA

オフライン閲覧とホーム画面追加に対応しています。

- `public/manifest.webmanifest`：アプリ名、テーマカラー、アイコン、ショートカット
- `public/sw.js`：Service Worker（`hachimanzaka-v1`）
  - ページ遷移はネットワーク優先、失敗時にキャッシュ、最終的に `/offline.html`
  - `/_astro/`、`/images/`、`/icons/` は stale-while-revalidate
- `public/icons/`：192・512・maskable 512・apple-touch-icon 180（元SVGから生成）
- Service Worker は `BaseLayout.astro` で登録しています

アイコンを差し替える場合は `public/icons/icon.svg` と `public/icons/maskable.svg` を編集し、同寸法の PNG を再出力してください。

## ローカル起動

Node.js 22.12以上を使用します。

```bash
corepack enable
corepack prepare pnpm@11.18.0 --activate
pnpm install
pnpm typecheck
pnpm dev
```

## ビルド

公開URLはページ本文に直書きせず、ビルド時の `SITE_URL` で設定します。

```bash
SITE_URL=https://hachimanzaka.com pnpm build
```

## Cloudflare Workersへデプロイ

```bash
pnpm wrangler login
SITE_URL=https://hachimanzaka.com pnpm deploy
```

手動デプロイの場合は、`pnpm build` で生成された `dist/` をWorkersの静的アセットとして配置します。`.gitignore` で依存・ビルド成果物・ローカル状態を除外しているため、リポジトリには配布に必要なソースのみが入ります。

Cloudflare Workers Buildsを使う場合：

- Build command: `pnpm build`
- Deploy command: `pnpm wrangler deploy`
- Build variable: `SITE_URL=https://hachimanzaka.com`
- Node.js: 22.12以上

`wrangler.jsonc` はオンデマンドレンダリング用Workerエントリ、静的アセット、Observabilityを設定済みです。

## 旅の記念カード

`/memory-card` はブラウザ標準のFile API・Object URL・Canvas APIのみで動作します。

- カメラ、前面カメラ、写真アルバムに対応
- 1:1（1080×1080）
- ポストカード縦（1200×1776）
- 9:16（1080×1920）
- 港青、雪灯り、レトロ煉瓦の3スタイル
- 場所名と日付を編集可能
- ドラッグ移動とズームに対応
- PNGを端末へ保存
- 写真・文字・完成画像をアップロードしない

## 写真

実景写真は `public/images/` にWebPで保存済みです。著作者、原典、CC BY-SA 4.0の表示は `/credits` にまとめています。写真を差し替える場合も、ライセンス条件を確認してクレジットを更新してください。

## 更新時の注意

交通、駐車場、飲食店、施設公開、冬季イルミネーションは変更されます。公開前と定期更新時に、函館市および各施設の公式情報で再確認してください。
