/** English copy for the frame of the site and the project pages. Market copy lives with each market. */
export default {
  site: {
    tagline: 'Dated records of Dutch gambling licences, their holders and the websites listed in the Ksa register, with observations from public operator pages.',
    home: 'CasinoJager Data, home',
    skip: 'Skip to content',
  },

  nav: {
    site: 'Site',
    markets: 'Markets',
    project: 'Project',
    overview: 'Overview',
    release: 'Release',
    soon: 'soon',
    menu: 'Menu',
    close: 'Close menu',
    language: 'Language',
    breadcrumb: 'Breadcrumb',
  },

  project: {
    about: 'About the data',
    releases: 'Releases',
    api: 'API',
    cite: 'Cite and reuse',
    legal: 'Legal',
  },

  planned: {
    'land-based-casino': 'Land-based casino',
  } as Record<string, string>,

  footer: {
    note: 'No advertising on this site.',
    data: 'Data CC BY 4.0',
    help: '18+ · Gambling can be addictive',
  },

  feed: {
    title: 'CasinoJager Data: releases',
    description: 'New releases of CasinoJager Data: dated records of Dutch gambling licences, their holders and registered websites.',
  },

  status: { published: 'Published', planned: 'Planned' },

  common: {
    table: 'Table',
    tables: 'Tables',
    contents: 'Contents',
    records: 'Records',
    json: 'JSON',
    schema: 'Schema',
    schemas: 'Schemas',
    release: 'Release',
    copy: 'Copy',
    copied: 'Copied',
    copyPath: 'Copy path',
    sameRows: 'Same rows:',
    daysFrom: (date: string) => `Days from ${date}`,
    daysLeft: (days: string, date: string) => `${days} days left as of ${date}`,
    ended: (date: string) => `Ended before ${date}`,
    count: (shown: string, total: string) => `${shown} of ${total}`,
    more: (count: number) => `+${count}`,
  },

  filter: {
    label: 'Filter',
    clear: 'Clear filters',
    empty: 'No rows match these filters.',
    pages: 'Pages',
    previous: 'Previous page',
    next: 'Next page',
  },

  record: {
    fields: 'Fields',
    view: 'View',
    copyJson: 'Copy',
    openJson: 'Open raw JSON',
    schema: 'Schema',
    release: 'release',
  },

  cite: {
    button: 'Cite',
    source: 'Source',
    title: 'Cite this page',
    short: 'Short credit',
    text: 'Text',
    bibtex: 'BibTeX',
    close: 'Close',
  },

  search: {
    title: 'Search',
    label: 'Search',
    placeholder: 'Search sites, operators, licences',
    lead: 'Search covers every published market: sites, operators, licences and payment methods.',
    hint: 'Type at least two characters.',
    loading: 'Loading the search index',
    found: 'records for',
    none: 'No records match',
    all: 'Show all',
    failedTitle: 'The search index did not load',
    failedText: 'Search needs the file below. The tables themselves do not: every row is on its page.',
    retry: 'Try again',
    open: 'Open search.json',
    noScript: 'Search runs in the browser and needs JavaScript. Every table lists all of its rows without it.',
  },

  home: {
    title: 'Licensed gambling in the Netherlands',
    lead: 'Dated records of Dutch gambling licences, their holders and the websites listed in the Ksa register, with observations from public operator pages. Published as pages and JSON, in dated releases.',
    description:
      'Dated records of Dutch gambling licences, their holders and the websites listed in the Ksa register, with observations from public operator pages. Open data as pages and JSON.',
    markets: 'Markets',
    marketsMeta: 'Each market has its own tables',
    market: 'Market',
    status: 'Status',
    latest: 'Latest release',
    contents: (market: string, tables: number, records: string) => `${market}: ${tables} tables, ${records} records`,
    allReleases: 'All releases',
    changes: 'Changes',
    use: 'Use the data',
    useJson: 'lists markets and tables. No key.',
    licence: 'Licence',
    licenceText: 'CC BY 4.0, with credit',
    citeAs: 'Cite as',
    about: 'About the data',
    aboutText:
      'CasinoJager Data keeps dated records of the licensed gambling market in the Netherlands. Values are recorded by hand from public pages and checked before each release.',
    readMore: 'Read more',
  },

  releases: {
    title: 'Releases',
    lead: 'Each release is a dated snapshot of the records in every market. Cite the release you used.',
    all: 'All releases',
    files: 'Files',
    first: 'First release',
    /** Records that changed, came and went since the release before. Parts that are zero are left out. */
    changed: (added: number, removed: number, changed: number) =>
      [changed && `${changed} changed`, added && `${added} added`, removed && `${removed} removed`].filter(Boolean).join(', ') ||
      'No records changed',
    summary: (market: string, tables: number) => `${market}, ${tables} tables`,
    how: 'How releases work',
    rows: [
      ['Current files', 'Paths without a date always hold the latest release.'],
      ['Snapshots', 'Each release is kept under /releases/{date}/ and does not change after its date.'],
      ['Records', 'A record that leaves a table stays in the releases it was in.'],
      ['Corrections', 'A correction is a new release. On the same day it replaces the release of that date; an earlier release stays as it was.'],
      ['Index', '/releases.json lists every release with its tables and counts.'],
    ],
  },

  about: {
    title: 'About the data',
    lead: 'CasinoJager Data keeps dated records of the licensed gambling market in the Netherlands, from our own research of public sources. We look at the market the way a player sees it.',
    sections: [
      {
        title: 'What we look at',
        rows: [
          ['Register', 'Licences, their holders, websites, brands and apps, from the public Ksa register.'],
          ['Decisions', 'The term of each licence as the decision the Ksa publishes states it, beside the register.'],
          ['Operator pages', 'Payment methods and where payouts go, as each site documents them.'],
        ],
      },
      {
        title: 'How',
        rows: [
          ['By hand', 'Values are recorded by hand from public pages and checked before each release.'],
          ['Dates', 'Every value belongs to a dated release. A release does not change after its date.'],
          ['Gaps', 'A dash means not seen or not documented. It does not mean a site lacks it.'],
        ],
      },
      {
        title: 'What we leave out',
        rows: [
          ['Advertising', 'No links to play, no logos of operators, no rankings or recommendations.'],
          ['Offers', 'No bonuses, promotions or odds.'],
          ['Other sites', 'Only sites with a Ksa licence.'],
        ],
      },
    ],
    corrections: 'Corrections and citing',
    correctionsRows: [
      ['Corrections', 'Report an error in the GitHub repository. Fixes appear in the next release.'],
      ['Contact', 'Through the GitHub repository.'],
    ],
    repository: 'GitHub',
    cite: 'Cite',
    citeLink: 'How to cite the data',
  },

  api: {
    title: 'API',
    lead: 'Every page of a market has a JSON twin beside it, one file for both languages. Static files, no key.',
    paths: 'Paths',
    pathsMeta: 'One address for both languages',
    path: 'Path',
    returns: 'Returns',
    endpoints: [
      ['/index.json', 'Markets and their tables'],
      ['/{market}/index.json', 'One market: tables, counts, release'],
      ['/{market}/{table}.json', 'All records of a table'],
      ['/{market}/{table}/{id}.json', 'One record'],
      ['/{market}/{table}.schema.json', 'JSON Schema of a table'],
      ['/releases.json', 'Dated snapshots'],
      ['/releases/{date}/{market}/{table}.json', 'A table as it was on that date'],
      ['/search.json', 'Search index used by the site'],
      ['/rss.xml', 'Releases as an RSS feed'],
    ],
    conventions: 'Conventions',
    rows: {
      base: 'Base URL',
      access: ['Access', 'Static files over HTTPS. GET only, no key.'],
      ids: ['IDs', 'Lowercase identifiers. Sites use the domain, licences the Ksa number.'],
      dates: ['Dates', 'ISO 8601, for example'],
      terms: ['Terms', 'The end of a licence term is the first day the licence no longer runs.'],
      gaps: ['Gaps', 'means not seen or not documented, never “no”.'],
      versions: ['Versions', 'Each file states', 'A breaking change raises it; dated releases keep old files.'],
      licence: ['Licence', 'CC BY 4.0.', 'How to cite'],
    },
    response: 'Response',
    quick: 'Quick start',
    quickMeta: 'curl and jq',
    agents: 'For AI agents',
    agentsRows: [
      ['llms.txt', 'A plain-text map of the site and its JSON, written for language models.'],
      ['Schemas', 'Every table has a JSON Schema that describes each field.'],
      ['Repository', 'AGENTS.md explains how the data is laid out and how to extend it.'],
    ],
  },

  citePage: {
    title: 'Cite and reuse',
    lead: 'The data and texts are open under CC BY 4.0. Table and record pages have a Cite button that gives these formats for that page.',
    licence: 'Licence',
    rows: [
      ['Licence', 'CC BY 4.0. Copy, share and adapt the data, commercially too, with credit.'],
      ['Facts', 'We claim no rights in single facts from public sources, such as a licence number or a date. The licence covers our texts and the compilation.'],
      ['Credit', 'Name CasinoJager Data, link the page, give the release date.'],
      ['Names and marks', 'Names of operators, sites and payment methods belong to their owners.'],
      ['Code', 'The site code is in the GitHub repository with its own licence file.'],
    ],
    short: 'Short credit',
    shortMeta: 'For charts and tables',
    page: 'Cite a page',
    pageMeta: 'Text',
    bibtex: 'BibTeX',
  },

  legal: {
    title: 'Legal',
    lead: 'What this site is and is not, its sources, reuse, privacy and trademarks.',
    rows: [
      ['Not the register', 'This site is not the register of the Kansspelautoriteit (Ksa). A record shows what public sources stated when its release was made. A licence can be changed, suspended or withdrawn after that: the register and the decisions of the Ksa are what counts.'],
      ['No advice', 'Nothing on this site is legal advice, or advice to gamble or to choose an operator.'],
      ['Sources', 'Licence facts come from the public register and the published decisions of the Ksa. Site facts come from pages the operators publish themselves.'],
      ['Disclaimer', 'The data is provided as is, without warranty, and can be out of date or wrong. Report an error through the GitHub repository.'],
      ['No advertising', 'We do not link to gambling sites, show operator logos, rank operators or carry offers.'],
      ['Reuse', 'Our own texts and the compilation are open under CC BY 4.0. We claim no rights in single facts from public sources, such as a licence number or a date.'],
      ['Privacy', 'No accounts, no cookies, no analytics. A language you pick is remembered in your browser and nowhere else. The tables hold companies and sites, not persons. The site is hosted on GitHub Pages; GitHub logs visitor IP addresses for security.'],
      ['Trademarks', 'Names of operators, sites and payment methods belong to their owners and are used here to identify them.'],
      ['Contact', 'Through the GitHub repository. Issues there are public.'],
    ],
    help: 'Gambling help',
    helpText: '18+. Gambling can be addictive. Help and advice:',
  },

  notFound: {
    title: 'No page at this address',
    text: 'Nothing is published at this address.',
    textPath: 'Nothing is published at',
    try: 'Try one of these',
    overview: (market: string) => `${market} overview`,
    releases: 'Releases, for records that left a table',
  },
};
