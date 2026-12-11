# Architecture

A static site: `npm run build` turns the files under `data/` and `src/` into `dist/`,
and GitHub Pages serves `dist/`. There is no server and no database.

## From a data file to a page

```
data/releases/<date>/<market>/<table>.json
        │  src/core/releases.ts     finds releases, reads files
        │  src/core/data.ts         validates a table against its schema
        ▼
src/markets/<market>/data.ts        loads the tables, checks references, derives lookups
        ▼
src/markets/<market>/index.ts       a MarketDefinition: tables, copy, components
        ▼
src/markets/index.ts                the registry
        ▼
src/pages/…                         routes render pages and JSON from the definitions
        ▼
src/integrations/format-output.ts   formats and verifies dist/
```

Data is read with `node:fs` and validated with zod at build time, in one synchronous
typed loader. A table that does not match its schema, a reference to a record that does
not exist, a duplicate id, a wrong count or a file that is not in the canonical layout
stops the build with the path and the reason.

## Shared and market-specific

The split is the main rule of the code base.

- **`src/core/`** knows nothing about any market. It has the loader, the addresses
  (`paths.ts`), the JSON layout (`json.ts`), the JSON files built from tables (`api.ts`),
  structured data (`structured.ts`), citations, formatting helpers, and the contract
  (`market.ts`).
- **`src/markets/<market>/`** owns one market: record shapes (`schema.ts`), loaded tables
  and derived values (`data.ts`), names and copy in both languages (`i18n/`), the overview
  panels (`Overview.astro`), and for each table a `List.astro` and a `Record.astro`.
- **`src/pages/`** has one route per kind of page. A route asks the registry for the
  market and the table, renders the shared frame, and hands the body to the component the
  market provides. No route names a market or a table.

So adding a market is adding a folder and one line in the registry; nothing shared
changes. See [extending.md](extending.md).

## Addresses

| Page | JSON |
| --- | --- |
| `/` | `/index.json` |
| `/{market}` | `/{market}/index.json` |
| `/{market}/{table}` | `/{market}/{table}.json`, `/{market}/{table}.schema.json` |
| `/{market}/{table}/{id}` | `/{market}/{table}/{id}.json` |
| `/releases` | `/releases.json`, `/releases/{date}/{market}/{table}.json` |
| `/search` | `/search.json` |
| `/about`, `/api`, `/cite`, `/legal` | |

English pages sit at the root. The Dutch page of each is the same address under `/nl`.
The address of a page has no slash at the end: a page is built as one file, `about.html`,
and the host serves it as `/about`.
JSON has one address for both languages, beside the English page: field names are
English and values are as recorded. Each language has a feed of releases, `/rss.xml` and
`/nl/rss.xml`. `/404.html` is served for every unknown address. A script on it sends an address that was
asked for with a slash at the end on to the page.

One address with a slash does not reach that script. The folder of a market holds
`index.json`, and the host answers `/{market}/` with the index file of the folder. So the
build copies the page of a market into its folder as `index.html`
(`src/integrations/folder-pages.ts`): `/{market}/` shows the same page, and its canonical
address is `/{market}`.

All addresses are built by `pages` and `files` in `src/core/paths.ts`. A page that exists
in both languages is one file in `src/pages/[...lang]/`; the `lang` parameter is left out
for English, and `localeOf` and `localeParam` in `src/i18n/index.ts` convert between the
parameter and the language.

## Pages

`layouts/Base.astro` writes the document head: title, description, canonical address,
`hreflang` alternates, links to the JSON twin and the feed, the image for link previews
(`src/assets/social.png`), and one JSON-LD graph.
`layouts/Page.astro` adds the frame: header, sidebar with the market tree, footer.

Structured data comes from `src/core/structured.ts`: the project and the site on every
page, a `DataCatalog` on the home page, a `Dataset` per market and per table (with
`variableMeasured` taken from the field descriptions of the schema), and a `WebPage` per
record, with an entity of its own when the market provides one. A node is described in
full on its own page; a reference to it from another page carries its type, name and
address beside the `@id`, a dataset also its licence and creator, and the build stops on
a reference that leads nowhere on the page.

## Assets

- CSS is one file, `assets/site.[hash].css`, linked from every page: it is downloaded
  once and cached. It is global and split by purpose in `src/styles/`.
- Fonts (Inter, JetBrains Mono) are self-hosted and declared in `src/styles/fonts.css`.
  The text font is preloaded; both swap in over a local fallback with the same metrics.
- Icons are one SVG sprite, referenced with `<use>` and cached as a file.
- Scripts are ES modules at the end of `<body>`: `language` and `shell` on every page,
  `table` on table pages, `search` on the search page. All rows of a table are in the
  HTML; the script filters, sorts and pages them. Search loads `/search.json` on demand.
- `language` picks the language for a visitor who did not: an English page sends a browser
  that prefers Dutch to the Dutch version of the same page. A language link that was
  followed is kept in `localStorage` and wins over the browser from then on. Dutch
  addresses are never redirected.
- Nothing is requested from another origin.

## Output

`astro.config.mjs` sets `compressHTML: false`, so the build keeps the whitespace of the
components. `format-output` then prints every page with one element per line and two
spaces of indentation, wraps long text at spaces and indents structured data. It only re-flows whitespace that is already there, plus the
edges of block-level elements where whitespace is not rendered. After printing, each page
is parsed again and compared with the original; a difference fails the build.

Sitemaps and feeds get one element per line. The stylesheet is not minified
(`cssMinify: false`), so it is published the way it is written.

JSON is printed by `formatJson`: two spaces of indentation, with a short list or object
of plain values kept on one line.

## Deployment

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` to
GitHub Pages. `public/CNAME` holds the domain.
