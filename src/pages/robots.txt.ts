import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const isProd = import.meta.env.PUBLIC_INDEXABLE === 'true';
  const body = isProd
    ? [
        'User-agent: *',
        'Allow: /',
        'Disallow: /search/',
        '',
        'Sitemap: https://jichangmi.blog/sitemap-index.xml',
      ].join('\n')
    : [
        'User-agent: *',
        'Disallow: /',
      ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
