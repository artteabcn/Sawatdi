import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({
      ok: true,
      service: 'sawatdi-api',
      status: 'ready',
      timestamp: new Date().toISOString()
    }),
    {
      status: 200,
      headers: { 'content-type': 'application/json' }
    }
  );
};
