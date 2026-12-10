/** The markets on the site. To publish a new one, build its folder and add it here. */
import { reserved } from '@/core/paths';
import type { MarketDefinition, TableDefinition } from '@/core/market';
import type { Locale } from '@/i18n';
import onlineCasino from './online-casino';

export const markets: MarketDefinition[] = [onlineCasino];

/** Markets that are announced but have no tables yet. Their names are in `src/i18n`. */
export const planned = ['land-based-casino'];

for (const { id } of markets) {
  if (reserved.includes(id)) throw new Error(`"${id}" is a reserved address and cannot name a market.`);
}

export function findMarket(id: string | undefined): MarketDefinition {
  const market = markets.find((entry) => entry.id === id);
  if (!market) throw new Error(`Unknown market "${id}".`);
  return market;
}

export function findTable(market: MarketDefinition, id: string | undefined): TableDefinition {
  const table = market.tables.find((entry) => entry.id === id);
  if (!table) throw new Error(`Unknown table "${id}" in the market "${market.id}".`);
  return table;
}

/** The name of a market in a language. A market that was withdrawn keeps its id as its name. */
export const marketName = (id: string, lang: Locale) => markets.find((market) => market.id === id)?.describe(lang).name ?? id;

/** Newest release among the published markets. */
export const latestRelease = markets.map((market) => market.release).sort().at(-1) ?? '';

/** Records across all tables of a market. */
export const recordCount = (market: MarketDefinition) =>
  market.tables.reduce((sum, table) => sum + table.file.count, 0);
