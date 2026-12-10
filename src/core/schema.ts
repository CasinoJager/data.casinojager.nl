/** Building blocks shared by every table schema. */
import { z } from 'astro/zod';
import { SCHEMA_VERSION } from '@/site';

/** Lowercase identifier: letters and digits, separated by single dots or hyphens. */
export const id = z.string().regex(/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/);

/** Calendar date, ISO 8601. */
export const date = z.iso.date();

export interface BaseRecord {
  id: string;
}

export interface TableFile<R extends BaseRecord = BaseRecord> {
  schema_version: number;
  market: string;
  table: string;
  release: string;
  count: number;
  records: R[];
}

/** Fields that surround the records of a table file. */
export function tableFileSchema<R extends BaseRecord>(
  market: string,
  table: string,
  record: z.ZodType<R>,
) {
  return z.strictObject({
    schema_version: z.literal(SCHEMA_VERSION).describe('Version of this file layout.'),
    market: z.literal(market).describe('Market the table belongs to.'),
    table: z.literal(table).describe('Table name.'),
    release: date.describe('Release the records belong to, named by its date.'),
    count: z.int().nonnegative().describe('Number of records in the file.'),
    records: z.array(record).describe('All records of the table, ordered by id.'),
  });
}
