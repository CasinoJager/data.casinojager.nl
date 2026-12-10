/** A table as it was in a dated release, published exactly as it is stored. */
import type { APIRoute } from 'astro';
import { snapshots } from '@/core/api';
import { jsonResponse } from '@/core/json';

export const getStaticPaths = () =>
  snapshots().flatMap((release) =>
    release.markets.flatMap((market) =>
      market.tables.map((table) => ({
        params: { date: release.date, market: market.id, table: table.id },
        props: { text: table.text },
      })),
    ),
  );

export const GET: APIRoute = ({ props }) => jsonResponse(props.text);
