/**
 * What a market has to provide. A market is a folder under `src/markets/`: its tables,
 * their schemas, its copy and the components that show its records. Everything else
 * (routing, JSON files, search, structured data, the page frame) is shared and works
 * from these definitions alone.
 */
import type { z } from 'astro/zod';
import type { IconName } from '@/components/ui/icons';
import type { Locale } from '@/i18n';
import type { BaseRecord, TableFile } from './schema';

/** Text with links in it: plain strings and links, in reading order. */
export interface Link {
  text: string;
  href: string;
}
export type Rich = (string | Link)[];

export const plain = (rich: Rich) => rich.map((part) => (typeof part === 'string' ? part : part.text)).join('');

/** An Astro component, as far as a definition needs to know. */
export type View<Props> = (props: Props) => unknown;

export interface TableDefinition<R extends BaseRecord = any> {
  /** Name in every address: /{market}/{id}.json and /{lang}/{market}/{id}/. */
  id: string;
  icon: IconName;
  /** Shape of one record. Also published as JSON Schema. */
  schema: z.ZodType<R>;
  /** The table as it is in the current release. */
  file: TableFile<R>;
  /** Name of the table, what it holds in a few words, and the lead of its page. */
  describe(lang: Locale): { name: string; contents: string; lead: string };
  /** Heading of a record page. */
  describeRecord(record: R, lang: Locale): { title: string; lead: Rich; tag?: string };
  /** What search finds a record by. Language-neutral. */
  searchEntry(record: R): { title: string; keywords: string[] };
  /** The record as a schema.org thing, when one fits. */
  entity?(record: R, lang: Locale): Record<string, unknown>;
  /** Body of the table page. */
  List: View<{ lang: Locale }>;
  /** Fields of a record page. */
  Record: View<{ lang: Locale; record: R }>;
}

export interface MarketDefinition {
  /** Name in every address: /{id}/index.json and /{lang}/{id}/. */
  id: string;
  /** Release the tables come from. */
  release: string;
  tables: TableDefinition[];
  describe(lang: Locale): { name: string; lead: string; description: string; keywords: string[] };
  /** Panels of the overview page, under the list of tables. */
  Overview: View<{ lang: Locale }>;
}
