import guides from './nearby-guides.json';

export { guides };

export function guidePath({ slug }: { slug: string }) {
  return `/nearby/${slug}/`;
}

export function mapUrl({ name, address }: { name: string; address: string }) {
  const params = new URLSearchParams({ api: '1', query: `${name} ${address}` });
  return `https://www.google.com/maps/search/?${params}`;
}
