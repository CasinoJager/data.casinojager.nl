import type { APIRoute } from 'astro';
import { tableSchema } from '@/core/api';
import { jsonResponse } from '@/core/json';
import { findMarket, findTable, markets } from '@/markets';

export const getStaticPaths = () =>
  markets.flatMap((market) => market.tables.map((table) => ({ params: { market: market.id, table: table.id } })));

export const GET: APIRoute = ({ params }) => {
  const market = findMarket(params.market);
  return jsonResponse(tableSchema(market, findTable(market, params.table)));
};
