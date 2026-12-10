# The data

## Model

- A **market** is a part of the licensed gambling market, for example `online-casino`.
- A market has **tables**. A table has **records**. Every record has an `id` that is
  unique in its table and stable between releases.
- A **release** is a dated snapshot of every table: `2026-12-10`. A release does not
  change after its date. A correction is a new release; on the same day it replaces the
  release of that date. The current version of a market is its newest release.
- Records point at each other by id. A field described as "Id in the … table" holds the
  `id` of a record there.
- `null` means the value was not seen or not documented. It never means "no" or "zero".
- Dates are ISO 8601 (`YYYY-MM-DD`). Countries are ISO 3166-1 alpha-2.
- Field names and identifiers are English and lowercase. Text copied from a source keeps
  the language and spelling of the source.

## Files

In the repository the data is `data/releases/<date>/<market>/<table>.json`. On the site
the same bytes are served at two addresses:

| Address | Content |
| --- | --- |
| `/{market}/{table}.json` | The table in the current release |
| `/releases/{date}/{market}/{table}.json` | The table in that release |

A table file:

```json
{
  "schema_version": 1,
  "market": "online-casino",
  "table": "licences",
  "release": "2026-12-10",
  "count": 30,
  "records": [{ "id": "1631", "…": "…" }]
}
```

Records are ordered by `id`. `count` equals the length of `records`.

Built from the tables:

| Address | Content |
| --- | --- |
| `/index.json` | Markets, their release and where their tables are |
| `/{market}/index.json` | Tables of the market: name, description, count, paths |
| `/{market}/{table}/{id}.json` | `{ schema_version, market, table, release, record }` |
| `/{market}/{table}.schema.json` | JSON Schema (2020-12) of the table file |
| `/releases.json` | Every release with its tables and counts |
| `/search.json` | `{ market, table, id, title, keywords }` for every record |
| `/llms.txt` | A plain-text map of all of the above |
| `/rss.xml` | Feed with one item per release (Dutch: `/nl/rss.xml`) |

The files are static. There are no query parameters, no pagination and no rate limits
beyond those of the host. To filter, fetch a table and filter it.

## Versions

`schema_version` is the version of the file layout, shared by all files. Adding a field
does not change it. Renaming or removing a field, or changing what a field means, raises
it. Files of older releases keep the layout they were published with: a field added
later is not in them. A schema describes the files of the current release.

## Online casino

Licensed online casinos in the Netherlands. The licence register of the Kansspelautoriteit
(Ksa) gives the licences, their holders and their sites; the decisions the Ksa publishes
give the term of each licence a second time; the pages of each site give the payment
methods it documents.

| Table | A record is | `id` |
| --- | --- | --- |
| `licences` | A Ksa licence for online casino games | Licence number |
| `operators` | A company that holds a licence | From its register page |
| `sites` | A licensed domain | The domain |
| `payment-methods` | A payment method sites document | Short name |

How the tables point at each other:

```
licences.operator ───────────────▶ operators.id
licences.sites[] ────────────────▶ sites.id
operators.licence ───────────────▶ licences.id
operators.websites[].site ───────▶ sites.id        (null: listed, but not a site of this market)
sites.operator ──────────────────▶ operators.id
sites.licence ───────────────────▶ licences.id
sites.deposit_methods[] ─────────▶ payment-methods.id
sites.withdrawal_methods[] ──────▶ payment-methods.id
payment-methods.deposit_sites[] ─▶ sites.id
payment-methods.withdrawal_sites[] ▶ sites.id
```

The build checks every one of these references.

The fields of each table, with their descriptions, are in its schema:
`/online-casino/<table>.schema.json`, generated from
[`src/markets/online-casino/schema.ts`](../src/markets/online-casino/schema.ts). That
file is the single place where a field is defined.

Things worth knowing before using the numbers:

- The end of a term is exclusive. `licences.valid_until` is the first day the licence no
  longer runs, so a licence is in force on a day when
  `valid_from <= day && day < valid_until`. The register shows a term as two dates; the
  decisions word it with an inclusive last day ("tot en met 19 september 2027"), which is
  recorded here as the day after (`2027-09-20`). That way both read alike.
- `licences.decision` is the term in the published decision. It usually equals the term of
  the register. Where it does not, both are published and neither is corrected:
  compare `decision.valid_from` and `decision.valid_until` with the fields of the
  licence. A `null` date means the decision does not state it in full.
- A record shows what its sources stated when the release was made. A licence can be
  changed, suspended or withdrawn afterwards; the register of the Ksa has its present
  status.
- `payment-methods.labels` keeps the names as sites write them; `name` is the shared
  name they are grouped under.
- Payment methods and the payout destination are what a site documents on its own pages.
  `null` means the site does not document it there.

## Examples

```sh
# Licences that end before July 2027
curl -s https://data.casinojager.nl/online-casino/licences.json \
  | jq '.records[] | select(.valid_until < "2027-07-01") | { id, operator, valid_until }'

# Sites with their operator's legal name
curl -s https://data.casinojager.nl/online-casino/operators.json > operators.json
curl -s https://data.casinojager.nl/online-casino/sites.json \
  | jq --slurpfile o operators.json \
      '($o[0].records | INDEX(.id)) as $by | .records[] | { site: .id, operator: $by[.operator].legal_name }'
```

```js
const table = await fetch('https://data.casinojager.nl/online-casino/sites.json').then((r) => r.json());
const documented = table.records.filter((site) => site.deposit_methods !== null);

// Licences in force on a given day, and those whose published decision states another term
const { records } = await fetch('https://data.casinojager.nl/online-casino/licences.json').then((r) => r.json());
const day = '2027-03-15';
const inForce = records.filter((l) => l.valid_from <= day && day < l.valid_until);
const unconfirmed = records.filter(
  (l) => l.decision?.valid_from !== l.valid_from || l.decision?.valid_until !== l.valid_until,
);
```

## Licence and credit

The data is open under [CC BY 4.0](../LICENSE-DATA.md). Credit "CasinoJager Data" and name
the release you used, for example: `Source: CasinoJager Data, data.casinojager.nl,
release 2026-12-10, CC BY 4.0`.
