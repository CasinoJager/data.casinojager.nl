/**
 * The folder of a market holds its JSON files, with `index.json` among them. A host that
 * looks for an index file would answer `/{market}/` with that JSON. This file is found
 * first and sends the reader on to the page of the market, `/{market}`.
 */
import type { APIRoute } from 'astro';
import { pages } from '@/core/paths';
import { defaultLocale } from '@/i18n';
import { findMarket, markets } from '@/markets';
import { site } from '@/site';

export const getStaticPaths = () => markets.map((market) => ({ params: { market: market.id } }));

export const GET: APIRoute = ({ params }) => {
  const market = findMarket(params.market);
  const page = pages.market(defaultLocale, market.id);
  const html = `<!doctype html>
<html lang="${defaultLocale}">
  <head>
    <meta charset="utf-8">
    <title>${market.describe(defaultLocale).name} · ${site.name}</title>
    <meta name="robots" content="noindex">
    <link rel="canonical" href="${site.origin + page}">
    <meta http-equiv="refresh" content="0; url=${page}">
  </head>
  <body>
    <a href="${page}">${page}</a>
  </body>
</html>
`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};
