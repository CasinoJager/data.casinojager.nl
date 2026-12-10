import type { APIRoute } from 'astro';
import { marketIndex } from '@/core/api';
import { jsonResponse } from '@/core/json';
import { findMarket, markets } from '@/markets';

export const getStaticPaths = () => markets.map((market) => ({ params: { market: market.id } }));

export const GET: APIRoute = ({ params }) => jsonResponse(marketIndex(findMarket(params.market)));
