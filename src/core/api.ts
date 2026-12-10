/**
 * The JSON files of the site, built from the market definitions. Table files are not
 * built here: they are published exactly as they are stored under `data/releases/`.
 */
import { z } from 'astro/zod';
import type { MarketDefinition, TableDefinition } from './market';
import { files } from './paths';
import { releaseDates, releaseMarkets, releaseTables, readTable } from './releases';
import { tableFileSchema } from './schema';
import { markets, recordCount } from '@/markets';
import { SCHEMA_VERSION, site } from '@/site';

/** Names in the JSON are English, like the field names. */
const LANG = 'en';

/** /index.json: where everything is. */
export function siteIndex() {
  return {
    schema_version: SCHEMA_VERSION,
    name: site.name,
    licence: site.dataLicence.spdx,
    markets: markets.map((market) => ({
      id: market.id,
      name: market.describe(LANG).name,
      release: market.release,
      tables: market.tables.length,
      records: recordCount(market),
      path: files.market(market.id),
    })),
    releases: files.releases(),
    search: files.search(),
    guide: '/llms.txt',
  };
}

/** /{market}/index.json: the tables of a market. */
export function marketIndex(market: MarketDefinition) {
  const about = market.describe(LANG);
  return {
    schema_version: SCHEMA_VERSION,
    market: market.id,
    name: about.name,
    description: about.description,
    release: market.release,
    tables: market.tables.map((table) => ({
      id: table.id,
      name: table.describe(LANG).name,
      description: table.describe(LANG).contents,
      count: table.file.count,
      path: files.table(market.id, table.id),
      schema: files.schema(market.id, table.id),
      record: files.record(market.id, table.id, '{id}'),
    })),
  };
}

/** /{market}/{table}/{id}.json: one record, with the same surrounding fields as its table. */
export function recordFile(market: MarketDefinition, table: TableDefinition, record: { id: string }) {
  return {
    schema_version: SCHEMA_VERSION,
    market: market.id,
    table: table.id,
    release: table.file.release,
    record,
  };
}

/** /{market}/{table}.schema.json: JSON Schema of a table file. */
export function tableSchema(market: MarketDefinition, table: TableDefinition) {
  const { $schema, ...shape } = z.toJSONSchema(tableFileSchema(market.id, table.id, table.schema), {
    // Left out: the regex that repeats `format: date`, and the largest safe integer as an upper bound.
    override: ({ jsonSchema }) => {
      if (jsonSchema.format === 'date') delete jsonSchema.pattern;
      if (jsonSchema.maximum === Number.MAX_SAFE_INTEGER) delete jsonSchema.maximum;
    },
  });
  return {
    $schema,
    $id: site.origin + files.schema(market.id, table.id),
    title: `${market.describe(LANG).name}: ${table.describe(LANG).name}`,
    description: table.describe(LANG).contents,
    ...shape,
  };
}

/** Every stored table of every release, newest release first. */
export function snapshots() {
  return releaseDates().map((date) => ({
    date,
    markets: releaseMarkets(date).map((market) => ({
      id: market,
      tables: releaseTables(date, market).map((table) => {
        const text = readTable(date, market, table);
        const { count, records } = JSON.parse(text) as { count: number; records: { id: string }[] };
        return { id: table, count, records: new Map(records.map((record) => [record.id, JSON.stringify(record)])), text };
      }),
    })),
  }));
}

/** /releases.json: every release with its tables and counts. */
export function releaseIndex() {
  return {
    schema_version: SCHEMA_VERSION,
    releases: snapshots().map((release) => ({
      date: release.date,
      markets: release.markets.map((market) => ({
        id: market.id,
        tables: market.tables.map((table) => ({
          id: table.id,
          count: table.count,
          path: files.snapshot(release.date, market.id, table.id),
        })),
      })),
    })),
  };
}

/** Records added, removed and changed in each release of a market, compared with its previous release. */
export function releaseChanges(market: string) {
  const history = snapshots()
    .filter((release) => release.markets.some((entry) => entry.id === market))
    .reverse();
  const records = (release: (typeof history)[number]) =>
    new Map(
      release.markets
        .find((entry) => entry.id === market)!
        .tables.flatMap((table) => [...table.records].map(([id, content]) => [`${table.id}/${id}`, content] as const)),
    );

  return new Map(
    history.map((release, position) => {
      const previous = history[position - 1];
      if (!previous) return [release.date, null] as const;
      const [before, after] = [records(previous), records(release)];
      const kept = [...after].filter(([key]) => before.has(key));
      return [
        release.date,
        {
          added: after.size - kept.length,
          removed: before.size - kept.length,
          changed: kept.filter(([key, content]) => before.get(key) !== content).length,
        },
      ] as const;
    }),
  );
}

/** Every release, newest first, with its record total and the records that came, went and changed since the one before. */
export function releaseNotes() {
  return snapshots().map((release) => {
    const changes = release.markets.map((market) => releaseChanges(market.id).get(release.date)).filter((change) => !!change);
    return {
      ...release,
      records: release.markets.flatMap((market) => market.tables).reduce((sum, table) => sum + table.count, 0),
      /** Empty for a first release, which has nothing to be compared with. */
      changes:
        changes.length > 0
          ? {
              added: changes.reduce((sum, change) => sum + change.added, 0),
              removed: changes.reduce((sum, change) => sum + change.removed, 0),
              changed: changes.reduce((sum, change) => sum + change.changed, 0),
            }
          : null,
    };
  });
}

/** /search.json: what the search page looks through. */
export function searchIndex() {
  const entries = markets.flatMap((market) =>
    market.tables.flatMap((table) =>
      table.file.records.map((record) => ({ market: market.id, table: table.id, id: record.id, ...table.searchEntry(record) })),
    ),
  );
  return { schema_version: SCHEMA_VERSION, count: entries.length, entries };
}
