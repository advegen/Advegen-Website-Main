import type { APIRoute } from 'astro';

export const prerender = true;

const publicRoutes = [
  '/',
  '/why-work-with-us/',
  '/services/',
  '/brands-built-on-strategy/',
  '/team/',
  '/team/fatima/',
  '/team/kanza/',
  '/team/awais-fahad/',
  '/team/uzair-ahmad/',
  '/team/syed-imad-alam/',
  '/brandvegen/',
  '/process/',
  '/who-we-work-with/',
  '/partners/',
  '/brand-analyzer/',
  '/resources/',
  '/contact/',
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(import.meta.env.SITE_URL || 'https://advegen.vercel.app');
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
