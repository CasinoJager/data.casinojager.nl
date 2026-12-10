# Extending

Recipes for the usual changes. After any of them, run `npm run build`; it must pass.

## Publish a release

1. Add `data/releases/<date>/<market>/<table>.json` for every table of the market. A
   release holds whole tables, not changes.
2. Each file has the envelope `{ schema_version, market, table, release, count, records }`,
   records ordered by `id`, in the layout of `formatJson` (`src/core/json.ts`).
3. Build. The newest release of a market becomes its current version; the pages, the
   JSON files, the release list and the search index follow from the files.

Do not edit the files of a release of an earlier date. A release published again on the
same day replaces the whole folder of that date.

## Add a field to a table

1. Add it to the record shape in `src/markets/<market>/schema.ts` with a `.describe()`
   text. Make it nullable when older releases do not have it and must stay readable; if
   it is required, the files of the current release must contain it.
2. Show it where it belongs: the table's `Record.astro`, and `List.astro` if it earns a
   column. Add its label to the market's `i18n/en.ts` and `i18n/nl.ts`.
3. If search should find records by it, add it to `searchEntry` in the market's
   `index.ts`.

The JSON Schema, `llms.txt` and structured data pick the field up from the schema.

## Add a table to a market

1. `schema.ts`: export the record shape and its type.
2. `data.ts`: load it with `loadTable`, add it to the reference checks, export the lookups
   pages need.
3. `i18n/`: name, short description of its contents, lead, column labels, in both
   languages.
4. `tables/<table>/List.astro` and `Record.astro`. Start from an existing table: a list is
   a `DataTable` in a `Panel`, a record is `Panel`s with `Kv` rows.
5. `index.ts`: add a `TableDefinition` and put it in `tables`.
6. If it needs a new icon, add a `<symbol>` to `src/assets/icons.svg` and its name to
   `src/components/ui/icons.ts`.

Routes, the sidebar, JSON files, the schema file, search and the sitemap need no change.

## Add a market

1. Create `src/markets/<market>/` with the same parts as `online-casino`: `schema.ts`,
   `data.ts`, `i18n/`, `links.ts`, `Overview.astro`, `tables/`, `index.ts` exporting a
   `MarketDefinition` (`src/core/market.ts`).
2. Add its data under `data/releases/<date>/<market>/`.
3. Register it in `src/markets/index.ts`. If it was listed in `planned`, remove it there
   and remove its name from `planned` in `src/i18n/`.

The market id is part of every address and cannot be one of the reserved names in
`src/core/paths.ts`.

## Add a project page

1. Add its name to `projectPages` in `src/core/paths.ts` and its copy to both files in
   `src/i18n/` (`project`, plus a section of its own).
2. Create `src/pages/[...lang]/<name>.astro` from an existing one, for example `legal.astro`.
3. Give it an icon in `Sidebar.astro`.

## Add a language

1. Add the code to `locales` in `src/i18n/index.ts` and to `i18n` and the sitemap options
   in `astro.config.mjs`.
2. Copy `src/i18n/en.ts` and each market's `i18n/en.ts`, translate, and register them
   where the other languages are registered. The types report every missing key.
3. Add its name to the labels in `components/shell/Language.astro` and its `og:locale`
   in `layouts/Base.astro`. Its pages appear under `/<code>/`; English stays at the root.

## Change the look

Colours, sizes and radii are tokens in `src/styles/tokens.css`. Components are in
`src/styles/components.css`, tables in `table.css`, the frame in `shell.css`, the record
page in `record.css`. Prefer changing a token or an existing component over adding a
new one.
