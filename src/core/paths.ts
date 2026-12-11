/**
 * Every address on the site. English pages sit at the root and Dutch pages under /nl; the
 * address of a page has no slash at the end. JSON has one address for both, beside the
 * English page: /online-casino/sites/betmgm.nl and /nl/online-casino/sites/betmgm.nl
 * share /online-casino/sites/betmgm.nl.json.
 */
import { defaultLocale, locales, type Locale } from '@/i18n';

const prefix = (lang: Locale) => (lang === defaultLocale ? '' : `/${lang}`);
const page = (lang: Locale, ...parts: string[]) => [prefix(lang), ...parts].join('/') || '/';

export const pages = {
  home: (lang: Locale) => page(lang),
  search: (lang: Locale) => page(lang, 'search'),
  project: (lang: Locale, name: ProjectPage) => page(lang, name),
  market: (lang: Locale, market: string) => page(lang, market),
  table: (lang: Locale, market: string, table: string) => page(lang, market, table),
  record: (lang: Locale, market: string, table: string, id: string) => page(lang, market, table, id),
};

export const files = {
  index: () => '/index.json',
  releases: () => '/releases.json',
  search: () => '/search.json',
  market: (market: string) => `/${market}/index.json`,
  table: (market: string, table: string) => `/${market}/${table}.json`,
  schema: (market: string, table: string) => `/${market}/${table}.schema.json`,
  record: (market: string, table: string, id: string) => `/${market}/${table}/${id}.json`,
  snapshot: (release: string, market: string, table: string) => `/releases/${release}/${market}/${table}.json`,
  /** The feed of releases, one per language. */
  feed: (lang: Locale) => `${prefix(lang)}/rss.xml`,
};

export const projectPages = ['about', 'releases', 'api', 'cite', 'legal'] as const;
export type ProjectPage = (typeof projectPages)[number];

/** Top-level names a market can never use as its id. */
export const reserved: string[] = [...locales, 'releases', 'search', 'index', '404', 'assets', ...projectPages];

/**
 * The address a page is published at. A build puts the name of the page's file in
 * `Astro.url` (`/about.html`, `/index.html`); the development server gives the address.
 */
export const address = (pathname: string) => pathname.replace(/\.html$/, '').replace(/\/index$/, '') || '/';

const languagePrefix = new RegExp(`^/(?:${locales.join('|')})(?=/|$)`);

/** The same page in another language: only the language prefix differs. */
export function translate(pathname: string, lang: Locale): string {
  return prefix(lang) + pathname.replace(languagePrefix, '').replace(/^\/$/, '') || '/';
}

/** The page shown for an address that does not exist. It has no language of its own. */
export const isNotFound = (pathname: string) => address(pathname) === '/404';
