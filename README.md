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

- `/` ホーム
- `/about` 八幡坂の由来、季節、撮影マナー
- `/access` 市電・駅・空港・車・冬季の詳しい交通
- `/food` 周辺グルメ
- `/nearby` 周辺スポットと散策コース
- `/memory-card` 端末内Canvasで作る旅の記念カード
- `/credits` 写真ライセンスと情報出典
- `/privacy` プライバシー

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
