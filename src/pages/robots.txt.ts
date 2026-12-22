import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(import.meta.env.SITE_URL || 'https://advegen.vercel.app');
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /waitlist/',
    'Disallow: /thanks/',
    'Disallow: /easter-egg/',
    'Disallow: /api/',
    '',
    `Sitemap: ${new URL('/sitemap.xml', base).toString()}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
