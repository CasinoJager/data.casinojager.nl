/** Languages of the site. Page copy lives in one file per language. */
import en from './en';
import nl from './nl';

export const locales = ['en', 'nl'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export type Messages = typeof en;

const messages: Record<Locale, Messages> = { en, nl };

export const useMessages = (lang: Locale): Messages => messages[lang];

/**
 * Pages of the default language sit at the root, the others under their code: /about/
 * and /nl/about/. Their routes are the files in `src/pages/[...lang]/`, where the
 * parameter is left out for the default language.
 */
export const localeParam = (lang: Locale) => (lang === defaultLocale ? undefined : lang);
export const localeOf = (param: string | undefined) => (param ?? defaultLocale) as Locale;

/** `getStaticPaths` entries for a page that exists once per language. */
export const localePaths = () => locales.map((lang) => ({ params: { lang: localeParam(lang) } }));
