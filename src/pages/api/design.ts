import type { APIRoute } from 'astro';
import { designIdentity, designRootVariables } from '../../content/design';

export const prerender = false;

const HEADERS: Record<string, string> = {
  'cache-control': 'no-store',
  'content-type': 'application/json; charset=utf-8',
  'x-content-type-options': 'nosniff',
  'x-robots-tag': 'noindex',
  'referrer-policy': 'no-referrer',
};

function methodNotAllowed(): Response {
  return new Response(JSON.stringify({ ok: false, error: 'method_not_allowed' }), {
    status: 405,
    headers: { ...HEADERS, allow: 'GET, HEAD' },
  });
}

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      ok: true,
      identity: designIdentity,
      variables: designRootVariables(),
    }),
    { status: 200, headers: HEADERS },
  );

export const HEAD: APIRoute = () => new Response(null, { status: 200, headers: HEADERS });
export const POST: APIRoute = () => methodNotAllowed();
export const PUT: APIRoute = () => methodNotAllowed();
export const PATCH: APIRoute = () => methodNotAllowed();
export const DELETE: APIRoute = () => methodNotAllowed();
export const OPTIONS: APIRoute = () => methodNotAllowed();
