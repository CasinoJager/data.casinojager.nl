/** A table of the current release, published exactly as it is stored. */
import type { APIRoute } from 'astro';
import { jsonResponse } from '@/core/json';
import { readTable } from '@/core/releases';
import { findMarket, findTable, markets } from '@/markets';

export const getStaticPaths = () =>
  markets.flatMap((market) => market.tables.map((table) => ({ params: { market: market.id, table: table.id } })));

export const GET: APIRoute = ({ params }) => {
  const market = findMarket(params.market);
  const table = findTable(market, params.table);
  return jsonResponse(readTable(table.file.release, market.id, table.id));
};
