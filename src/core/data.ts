/** Reads the current release of a table and refuses anything the schema does not allow. */
import { z } from 'astro/zod';
import { formatJson } from './json';
import { currentRelease, readTable } from './releases';
import { tableFileSchema, type BaseRecord, type TableFile } from './schema';

export function loadTable<R extends BaseRecord>(
  market: string,
  table: string,
  record: z.ZodType<R>,
): TableFile<R> {
  const release = currentRelease(market);
  const where = `data/releases/${release}/${market}/${table}.json`;
  const text = readTable(release, market, table);
  const parsed = tableFileSchema(market, table, record).safeParse(JSON.parse(text));
  if (!parsed.success) throw new Error(`${where} does not match its schema:\n${z.prettifyError(parsed.error)}`);

  const file = parsed.data as TableFile<R>;
  const ids = new Set(file.records.map((entry) => entry.id));
  if (file.release !== release) throw new Error(`${where} states release ${file.release}.`);
  if (file.count !== file.records.length) throw new Error(`${where} states a wrong record count.`);
  if (ids.size !== file.records.length) throw new Error(`${where} repeats a record id.`);
  if (formatJson(file) !== text) throw new Error(`${where} is not in the published JSON layout.`);
  return file;
}

/** Looks records up by id and fails loudly on a broken reference. */
export function index<R extends BaseRecord>(table: string, records: R[]) {
  const byId = new Map(records.map((entry) => [entry.id, entry]));
  return (key: string): R => {
    const found = byId.get(key);
    if (!found) throw new Error(`No record "${key}" in the table "${table}".`);
    return found;
  };
}
