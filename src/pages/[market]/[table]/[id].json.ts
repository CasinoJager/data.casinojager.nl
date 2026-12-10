import type { APIRoute } from 'astro';
import { recordFile } from '@/core/api';
import { jsonResponse } from '@/core/json';
import { findMarket, findTable, markets } from '@/markets';

export const getStaticPaths = () =>
  markets.flatMap((market) =>
    market.tables.flatMap((table) =>
      table.file.records.map((record) => ({
        params: { market: market.id, table: table.id, id: record.id },
        props: { record },
      })),
    ),
  );

export const GET: APIRoute = ({ params, props }) => {
  const market = findMarket(params.market);
  return jsonResponse(recordFile(market, findTable(market, params.table), props.record));
};
