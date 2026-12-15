import type { APIRoute } from 'astro';

export const prerender = true;

const publicRoutes = [
  '/',
  '/meet-advegen/',
  '/meet-advegen/muhammad-ali/',
  '/meet-advegen/tooba-sheikh/',
  '/meet-advegen/abdul-hadi/',
  '/work/',
  '/services/',
  '/services/branding/',
  '/services/seo/',
  '/services/content/',
  '/contact/',
  '/brandvegen/',
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://advegen.com');
  const entries = publicRoutes
    .map((route) => `  <url><loc>${new URL(route, base).toString()}</loc></url>`)
    .join('\n');
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
