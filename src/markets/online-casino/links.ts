/** Addresses inside the online casino market. */
import type { Link } from '@/core/market';
import { pages } from '@/core/paths';
import type { Locale } from '@/i18n';
import { MARKET } from './data';

export type TableId = 'licences' | 'operators' | 'sites' | 'payment-methods';

/** Page of a table, or of one of its records. */
export const to = (lang: Locale, table: TableId, id?: string) =>
  id ? pages.record(lang, MARKET, table, id) : pages.table(lang, MARKET, table);

export const link = (lang: Locale, table: TableId, id: string, text: string): Link => ({
  text,
  href: to(lang, table, id),
});
