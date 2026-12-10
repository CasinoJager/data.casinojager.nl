# CasinoJager Data

Dated records of Dutch gambling licences, their holders and the websites listed in the Ksa
register, with observations from public operator pages. Published as pages and as JSON:
<https://data.casinojager.nl>

The site takes the side of a player: who is behind a site, under which licence it runs and
until when, and what its public pages document. Values are recorded by hand from public
pages and checked before each release.

This repository holds the site and the published data. It is a static site built with
[Astro](https://astro.build) and served by GitHub Pages.

## Use the data

Every page of a market has a JSON file beside it, one file for both languages. The files are static,
need no key and can be fetched from any origin.

| File | Holds |
| --- | --- |
| [`/index.json`](https://data.casinojager.nl/index.json) | Markets and where their tables are |
| `/{market}/index.json` | Tables of a market with counts and paths |
| `/{market}/{table}.json` | All records of a table |
| `/{market}/{table}/{id}.json` | One record |
| `/{market}/{table}.schema.json` | JSON Schema of a table, with a description of every field |
| [`/releases.json`](https://data.casinojager.nl/releases.json) | Every dated release |
| `/releases/{date}/{market}/{table}.json` | A table as it was in that release |
| [`/search.json`](https://data.casinojager.nl/search.json) | One entry per record: market, table, id, title, keywords |
| [`/llms.txt`](https://data.casinojager.nl/llms.txt) | The same map as plain text, for language models |
| [`/rss.xml`](https://data.casinojager.nl/rss.xml) | Feed of releases (Dutch: `/nl/rss.xml`) |

```sh
curl -s https://data.casinojager.nl/online-casino/licences.json | jq '.records[] | select(.valid_until < "2027-07-01")'
```

The same files are in this repository under [`data/releases/`](data/releases), so a clone
is a full copy of every release. [docs/data.md](docs/data.md) describes the model.

## Run the site

Node.js 22.23.4 or newer (the repository pins 24 in `.nvmrc`).

```sh
npm ci
npm run dev      # local server with reload
npm run check    # types of every .astro and .ts file
npm run build    # check types, validate the data, build to dist/, format and verify the pages
npm run preview  # serve dist/
```

## Layout

```
data/releases/<date>/<market>/<table>.json   the published data, one folder per release
src/core/                                    shared mechanisms: loading, addresses, JSON, structured data
src/markets/<market>/                        one market: schemas, data, copy, pages of its tables
src/components/                              the design system: ui, data, shell
src/layouts/, src/pages/                     page frame and thin routes
src/styles/, src/scripts/                    global CSS and progressive enhancement
src/i18n/                                    site copy, English and Dutch
src/integrations/                            build step that formats the output
docs/                                        how it works and how to extend it
```

- [docs/data.md](docs/data.md): markets, tables, records, releases, the JSON contract
- [docs/architecture.md](docs/architecture.md): how the site is put together
- [docs/extending.md](docs/extending.md): add a release, a field, a table, a market, a language
- [AGENTS.md](AGENTS.md): rules for AI agents and other contributors

## Corrections

Found an error? [Open an issue](https://github.com/CasinoJager/data.casinojager.nl/issues).
Fixes appear in the next release; a release does not change after its date.

## Licence

- The data under `data/` and the texts of the site: [CC BY 4.0](LICENSE-DATA.md).
  Credit "CasinoJager Data" with the release date; [CITATION.cff](CITATION.cff) and the
  [Cite and reuse](https://data.casinojager.nl/cite/) page have ready formats.
- The code: [MIT](LICENSE).
- Names of operators, sites and payment methods, and the CasinoJager name and logo,
  belong to their owners and are not covered by these licences.
- The site is not the register of the Kansspelautoriteit. For the present status of a
  licence, check the register.

18+. Gambling can be addictive: <https://www.loketkansspel.nl/>
