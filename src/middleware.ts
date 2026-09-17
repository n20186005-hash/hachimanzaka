import { defineMiddleware } from 'astro:middleware';

/**
 * URL を https ＋ apex ドメインへ統一する（検索エンジンには 301 を返す）。
 *
 * 目的は検索評価の分散を防ぐこと。http://hachimanzaka.com と https:// 版、
 * www の有無が別々にインデックスされると表示順が割れるため、正規URLへ集約する。
 *
 * - 対象外：localhost / 127.0.0.1（開発）と Workers のプレビュードメイン
 * - リクエストヘッダーは参照しない（Cloudflare では request.url のスキームで判定できる）
 * - 静的アセットは Cloudflare 側のHTTPSリダイレクトに任せる
 */
const CANONICAL_HOST = 'hachimanzaka.com';

export const onRequest = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  const isCanonicalizable = host === CANONICAL_HOST || host === `www.${CANONICAL_HOST}`;
  if (!isCanonicalizable) return next();

  if (url.protocol === 'https:' && host === CANONICAL_HOST) {
    const response = await next();
    response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    return response;
  }

  const target = new URL(url);
  target.protocol = 'https:';
  target.port = '';
  target.hostname = CANONICAL_HOST;

  return new Response(null, {
    status: 301,
    headers: {
      Location: target.toString(),
      'Cache-Control': 'public, max-age=3600',
    },
  });
});
