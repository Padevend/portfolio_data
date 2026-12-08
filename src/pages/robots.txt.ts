import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ? site.toString().replace(/\/$/, '') : 'https://pavelmbahndam.vercel.app';
  const body = `User-agent: *
Allow: /
Disallow: /keystatic
Disallow: /api/

Sitemap: ${baseUrl}/sitemap-index.xml
`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
