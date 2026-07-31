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
