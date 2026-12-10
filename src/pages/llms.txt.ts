/** /llms.txt: a plain-text map of the site for language models, built from the market definitions. */
import { files, pages } from '@/core/paths';
import { markets } from '@/markets';
import { site } from '@/site';

const url = (path: string) => site.origin + path;
const item = (label: string, path: string, note: string) => `- [${label}](${url(path)}): ${note}`;

export function GET() {
  const text = [
    `# ${site.name}`,
    '',
    `> Dated records of Dutch gambling licences, their holders and the websites listed in the Ksa register, with observations from public operator pages. Every page of a market has a JSON file with the same content. Static files, no key, ${site.dataLicence.name}.`,
    '',
    'How the data is laid out:',
    '',
    '- A market is a part of the gambling market, for example online casino. A market has tables, and a table has records.',
    '- Every record has an `id`. Fields that end in an id of another table hold such ids: follow them to join tables.',
    '- `null` means not seen or not documented. It never means "no".',
    '- Dates are ISO 8601. A release is the date of a snapshot; files under `/releases/{date}/` do not change after that date. A correction is a new release; on the same day it replaces the release of that date.',
    '- The end of a licence term (`valid_until`) is the first day the licence no longer runs: the day before is its last day in force.',
    '- This site is not the register of the Kansspelautoriteit (Ksa). A record shows what public sources stated when its release was made. For the present status of a licence, check the register.',
    '- Table files have the shape `{ schema_version, market, table, release, count, records }`.',
    '- Record files have the shape `{ schema_version, market, table, release, record }`.',
    '- Pages exist in English (at the root) and Dutch (under `/nl/`). JSON has one address for both, beside the English page; its field names and names are English.',
    '',
    '## Start here',
    '',
    item('index.json', files.index(), 'Markets and where their tables are'),
    item('releases.json', files.releases(), 'Every dated release with its tables and counts'),
    item('search.json', files.search(), 'One entry per record: market, table, id, title, keywords'),
    item('rss.xml', files.feed('en'), 'Feed of releases, one item per release'),
    '',
    ...markets.flatMap((market) => {
      const about = market.describe('en');
      return [
        `## ${about.name}`,
        '',
        `${about.description} Release ${market.release}.`,
        '',
        item('index.json', files.market(market.id), 'Tables of this market with counts and paths'),
        ...market.tables.map((table) => {
          const { name, contents } = table.describe('en');
          return item(name, files.table(market.id, table.id), `${contents}. ${table.file.count} records. Schema: ${url(files.schema(market.id, table.id))}. One record: ${url(files.record(market.id, table.id, '{id}'))}`);
        }),
        '',
      ];
    }),
    '## Pages',
    '',
    item('API', pages.project('en', 'api'), 'Paths and conventions of the JSON files'),
    item('About the data', pages.project('en', 'about'), 'What is recorded, how, and what is left out'),
    item('Cite and reuse', pages.project('en', 'cite'), 'Licence and citation formats'),
    item('Releases', pages.project('en', 'releases'), 'How dated releases work'),
    '',
    '## Optional',
    '',
    `- [Repository](${site.repository}): source of the site and the published data, with AGENTS.md for working in it`,
    '',
  ];
  return new Response(text.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
