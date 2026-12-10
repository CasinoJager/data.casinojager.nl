/** Site-wide constants. The deployed origin itself is `site` in astro.config.mjs. */
export const site = {
  name: 'CasinoJager Data',
  project: 'CasinoJager',
  origin: import.meta.env.SITE.replace(/\/$/, ''),
  repository: 'https://github.com/CasinoJager/data.casinojager.nl',
  jurisdiction: { code: 'NL', name: 'Netherlands' },
  dataLicence: {
    name: 'CC BY 4.0',
    spdx: 'CC-BY-4.0',
    url: 'https://creativecommons.org/licenses/by/4.0/',
  },
  gamblingHelp: { name: 'loketkansspel.nl', url: 'https://www.loketkansspel.nl/' },
} as const;

/** Version of the JSON shapes this code reads and publishes. */
export const SCHEMA_VERSION = 1;
