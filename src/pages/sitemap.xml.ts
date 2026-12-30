import type { APIRoute } from 'astro';
import { guides, guidePath } from '../data/nearby-guides';

export const prerender = true;

const paths = [
  '/',
  '/about',
  '/history',
  '/seasons',
  '/weather',
  '/access',
  '/facilities',
  '/food',
  '/nearby',
  '/travel-map/',
  '/photo-spots',
  '/memory-card',
  '/credits',
  '/privacy',
  ...guides.map(guidePath),
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://hachimanzaka.com');
  const urls = paths
    .map((path) => `<url><loc>${new URL(path, base).href}</loc><changefreq>${path === '/' ? 'weekly' : 'monthly'}</changefreq><priority>${path === '/' ? '1.0' : '0.7'}</priority></url>`)
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
