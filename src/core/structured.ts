/**
 * schema.org descriptions of the site, for search engines and other programs. A page
 * passes the nodes it needs to its layout, which prints them as one JSON-LD graph.
 */
import { z } from 'astro/zod';
import { country } from './format';
import type { Link, MarketDefinition, TableDefinition } from './market';
import { files, pages } from './paths';
import { locales, useMessages, type Locale } from '@/i18n';
import { markets } from '@/markets';
import { site } from '@/site';

type Node = Record<string, unknown>;

const url = (path: string) => site.origin + path;
const PROJECT = url('/#project');
const WEBSITE = url('/#website');
const catalogId = (lang: Locale) => `${url(pages.home(lang))}#catalog`;
const marketId = (lang: Locale, market: string) => `${url(pages.market(lang, market))}#dataset`;
const tableId = (lang: Locale, market: string, table: string) => `${url(pages.table(lang, market, table))}#dataset`;

/*
 * A node is described in full on its own page. Other pages refer to it with its type,
 * name and address beside the `@id`, so that every page can be read on its own: a bare
 * `@id` is only used for a node that is part of the same page. A dataset is mentioned
 * with its licence and creator as well: a reader of structured data takes every mention
 * for a dataset and expects both.
 */
const credit = { license: site.dataLicence.url, creator: { '@id': PROJECT } };

const catalogRef = (lang: Locale): Node => ({
  '@type': 'DataCatalog',
  '@id': catalogId(lang),
  name: site.name,
  url: url(pages.home(lang)),
});

const marketRef = (lang: Locale, market: MarketDefinition): Node => {
  const about = market.describe(lang);
  return {
    '@type': 'Dataset',
    '@id': marketId(lang, market.id),
    name: `${about.name} (${country(site.jurisdiction.code, lang)})`,
    description: about.description,
    url: url(pages.market(lang, market.id)),
    ...credit,
  };
};

const tableRef = (lang: Locale, market: MarketDefinition, table: TableDefinition): Node => {
  const about = table.describe(lang);
  return {
    '@type': 'Dataset',
    '@id': tableId(lang, market.id, table.id),
    name: `${market.describe(lang).name}: ${about.name}`,
    description: about.lead,
    url: url(pages.table(lang, market.id, table.id)),
    ...credit,
  };
};

/**
 * A page's graph has to stand on its own: a reference that gives nothing but an `@id`
 * must point at a node of the same page. The build stops on one that does not.
 */
export function assertSelfContained(graph: Node[], page: string) {
  const described = new Set(graph.map((node) => node['@id']));
  const check = (value: unknown, field: string): void => {
    if (Array.isArray(value)) return value.forEach((item) => check(item, field));
    if (!value || typeof value !== 'object') return;
    const entries = Object.entries(value);
    const [only] = entries;
    if (entries.length === 1 && only![0] === '@id' && !described.has(only![1]))
      throw new Error(`Structured data of ${page}: "${field}" refers to ${only![1]}, which is not described on the page.`);
    entries.forEach(([key, item]) => check(item, key));
  };
  graph.forEach((node) => check(node, '@graph'));
}

/** The publisher and the site. Part of every page. */
export function publisher(lang: Locale): Node[] {
  return [
    { '@type': 'Organization', '@id': PROJECT, name: site.project, url: url('/') },
    {
      '@type': 'WebSite',
      '@id': WEBSITE,
      name: site.name,
      description: useMessages(lang).site.tagline,
      url: url('/'),
      inLanguage: [...locales],
      publisher: { '@id': PROJECT },
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${url(pages.search(lang))}?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
  ];
}

/** Where the page sits in the site. The last item is the page itself. */
export function breadcrumbs(items: Link[]): Node {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, position) => ({
      '@type': 'ListItem',
      position: position + 1,
      name: item.text,
      item: url(item.href),
    })),
  };
}

/** A plain page of the site. */
export function webPage(lang: Locale, path: string, name: string, description: string, more: Node = {}): Node {
  return {
    '@type': 'WebPage',
    '@id': url(path),
    url: url(path),
    name,
    description,
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE },
    ...more,
  };
}

/** What every dataset on the site shares. */
const open = (lang: Locale, release: string): Node => ({
  inLanguage: lang,
  isAccessibleForFree: true,
  publisher: { '@id': PROJECT },
  spatialCoverage: country(site.jurisdiction.code, lang),
  version: release,
  dateModified: release,
});

const download = (path: string): Node => ({
  '@type': 'DataDownload',
  encodingFormat: 'application/json',
  contentUrl: url(path),
});

/** The home page: the catalogue of markets. */
export function catalog(lang: Locale): Node {
  const m = useMessages(lang);
  return {
    ...catalogRef(lang),
    description: m.home.description,
    inLanguage: lang,
    license: site.dataLicence.url,
    publisher: { '@id': PROJECT },
    dataset: markets.map((market) => ({ '@id': marketId(lang, market.id) })),
  };
}

/** A market as a dataset made of its tables. */
export function marketDataset(lang: Locale, market: MarketDefinition): Node {
  return {
    ...marketRef(lang, market),
    keywords: market.describe(lang).keywords,
    ...open(lang, market.release),
    includedInDataCatalog: catalogRef(lang),
    distribution: [download(files.market(market.id))],
    hasPart: market.tables.map((table) => tableRef(lang, market, table)),
  };
}

/** A table as a dataset, with its fields and its JSON file. */
export function tableDataset(lang: Locale, market: MarketDefinition, table: TableDefinition): Node {
  const fields = (z.toJSONSchema(table.schema) as { properties?: Record<string, { description?: string }> }).properties ?? {};
  return {
    ...tableRef(lang, market, table),
    ...open(lang, market.release),
    isPartOf: marketRef(lang, market),
    distribution: [download(files.table(market.id, table.id))],
    variableMeasured: Object.entries(fields).map(([name, field]) => ({
      '@type': 'PropertyValue',
      name,
      description: field.description,
    })),
  };
}

/** A record page: the page, the table it belongs to, and the thing it describes when one fits. */
export function recordPage(
  lang: Locale,
  market: MarketDefinition,
  table: TableDefinition,
  record: { id: string },
  name: string,
  description: string,
): Node {
  const entity = table.entity?.(record, lang);
  return webPage(lang, pages.record(lang, market.id, table.id, record.id), name, description, {
    dateModified: market.release,
    about: tableRef(lang, market, table),
    ...(entity ? { mainEntity: entity } : {}),
  });
}
