# AGENTS.md

Guidance for AI agents and other contributors working in this repository.

This is the source of <https://data.casinojager.nl>: a static Astro site that publishes
dated records of Dutch gambling licences, their holders and registered websites, with
observations from public operator pages, as pages (English and Dutch) and as JSON. The
published data is in `data/releases/`.

Only want to read the data? Start at [`/llms.txt`](https://data.casinojager.nl/llms.txt)
or [docs/data.md](docs/data.md). Nothing below is needed for that.

## Commands

```sh
npm ci           # install, Node >= 22.23.4
npm run dev      # local server
npm run check    # type check, must report 0 errors
npm run build    # type check, then validate data, build dist/, format and verify every page
npm run preview  # serve dist/
```

A change is done when `npm run build` passes. The build is the test suite: it stops on data that does not match its schema, on a broken reference between
tables, on a file that is not in the canonical JSON layout, and on a page the formatter
cannot verify.

## Where things are

| Path | What it is |
| --- | --- |
| `data/releases/<date>/<market>/<table>.json` | The published data. One folder per release. |
| `src/site.ts` | Name, origin, licence, `SCHEMA_VERSION`. |
| `src/core/` | Shared mechanisms. No market-specific code. |
| `src/core/market.ts` | The contract a market implements. Read this first. |
| `src/markets/index.ts` | Registry of markets. |
| `src/markets/<market>/` | Everything one market owns: `schema.ts`, `data.ts`, `i18n/`, `Overview.astro`, `tables/<table>/{List,Record}.astro`. |
| `src/components/{ui,data,shell}/` | Design system: primitives, data views, page frame. |
| `src/layouts/`, `src/pages/` | Page frame and routes. Routes are thin: they read definitions and render. Pages in both languages are the files in `src/pages/[...lang]/`. |
| `src/i18n/{en,nl}.ts` | Site-wide copy. `nl.ts` is typed against `en.ts`. |
| `src/styles/` | Global CSS, published as one file. `tokens.css` holds every colour and size. |
| `src/scripts/` | Small scripts, loaded at the end of `<body>`. |
| `src/integrations/format-output.ts` | Formats the built pages, sitemaps and feeds. |
| `src/integrations/folder-pages.ts` | Copies every page into a folder of its name, so the address with a slash shows it too. |

[docs/architecture.md](docs/architecture.md) explains how these fit together;
[docs/extending.md](docs/extending.md) has step-by-step recipes.

## Rules

### Data

- `data/releases/` is the only source of what the site shows. Pages add no facts of their
  own: no values, names or judgements that are not in a table.
- A release does not change after its date. New data is a new dated folder; a release
  published again on the same day replaces the folder of that date. The current
  version of a market is its newest release.
- Do not write or "correct" values yourself. The values are recorded by the maintainers;
  a suspected error is reported as an issue, not fixed in place.
- `null` means "not seen" or "not documented", never "no". Pages show it as a dash.
- Game lists are not published.
- No personal data. Records describe companies, sites and products; names and contact
  details of persons in a source are not copied.
- The end of a term is exclusive: `valid_until` is the first day a licence no longer
  runs. Code that compares dates treats it that way.
- Files use one layout (`formatJson` in `src/core/json.ts`) and are served byte for byte.

### The JSON contract

- The shapes in `src/markets/<market>/schema.ts` are the contract. They are strict: an
  unknown field fails the build.
- Every field has a `.describe()` text. It is published in the JSON Schema and in
  structured data, so write it for a reader who has never seen the site.
- Adding an optional or nullable field is compatible. Renaming or removing a field, or
  changing its meaning, raises `SCHEMA_VERSION`.
- JSON files carry content only: no build times, tool names, internal identifiers or
  debug fields.

### Copy

- The site publishes data: dated "records" in "releases". "Research" names the method and
  is used on the About page only; the home page and metadata say "data". The site takes
  the side of a player and stays factual.
- No rankings, ratings, recommendations or words like "best" and "safe". No bonuses,
  promotions or odds. No advertising.
- No links to gambling sites and no operator logos. A domain is shown as text. Outside
  links go to the public register and the published decisions of the regulator, and to
  help with gambling problems.
- The site is not the register. A status such as "valid" or "licensed" is stated for the
  date of the release, never as a present fact, and a licence fact names its source.
- Every visible string comes from `src/i18n/` or from a market's `i18n/`, in both
  languages. Dutch uses the terms of the register (vergunning, vergunninghouder).

### Design

- Use the tokens in `src/styles/tokens.css` and the existing components. Colour carries
  meaning: blue for where you are, green for a valid status, red for something that needs
  attention, grey for data.
- CSS is global and lives in `src/styles/`; components have no `<style>` blocks. Class
  names follow `block__part--variant`.
- Every page works on a phone and on a desktop as a layout of its own. Tables become
  cards through the cell classes described in `DataTable.astro`.
- Pages work without JavaScript, apart from search. Scripts only enhance what is already
  in the HTML.
- No external requests: fonts, icons and scripts are served from the site. No analytics,
  trackers or embeds.

### Markup and the formatter

The build keeps the whitespace of the source and `format-output` re-flows it, so the
published HTML is as tidy as the component it came from. It never adds whitespace
between inline elements, because that could change what is rendered.

- Put sibling elements on lines of their own when the space between them is harmless
  (inside flex and grid containers, between blocks).
- Keep inline elements on one line when a space between them would show
  (`<a>…</a><span>…</span>` inside running text).
- Items produced by `.map()` have no whitespace between them. Use list markup
  (`<ul><li>`) for them, as the chip lists do.

### Structure

- Market-specific code stays in the market's folder. `src/core/`, `src/components/` and
  `src/pages/` must work for any market that follows `src/core/market.ts`.
- Addresses are built with `pages` and `files` from `src/core/paths.ts`, never by hand.
  English pages sit at the root and Dutch pages under `/nl`; the address of a page has no
  slash at the end. JSON has one address for both, beside the English page.
- Code, comments, documentation and commit messages are in English.

## Not in this repository

The repository holds the site and the published data. Notes and working files of the
research are kept elsewhere and are not needed to build, extend or use anything here.
