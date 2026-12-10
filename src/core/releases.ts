/**
 * Published data lives in `data/releases/<date>/<market>/<table>.json`.
 * A release is a dated folder that does not change after its date; the current
 * state of a market is its newest release.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(process.cwd(), 'data', 'releases');
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const folders = (path: string) =>
  readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

/** Release dates, newest first. */
export function releaseDates(): string[] {
  return folders(ROOT)
    .filter((name) => DATE.test(name))
    .reverse();
}

/** Markets published in a release. */
export function releaseMarkets(release: string): string[] {
  return folders(join(ROOT, release));
}

/** Tables a release holds for a market. */
export function releaseTables(release: string, market: string): string[] {
  return readdirSync(join(ROOT, release, market))
    .filter((name) => name.endsWith('.json'))
    .map((name) => name.slice(0, -'.json'.length))
    .sort();
}

/** The newest release that contains the market. */
export function currentRelease(market: string): string {
  const release = releaseDates().find((date) => existsSync(join(ROOT, date, market)));
  if (!release) throw new Error(`No release under data/releases contains the market "${market}".`);
  return release;
}

/** The stored text of one table in one release. */
export function readTable(release: string, market: string, table: string): string {
  return readFileSync(join(ROOT, release, market, `${table}.json`), 'utf8');
}
