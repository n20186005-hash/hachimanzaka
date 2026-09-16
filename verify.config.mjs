// ローカル検証用の一時設定（Cloudflare アダプタを使わず静的出力でビルド確認する）
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://hachimanzaka.com',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
