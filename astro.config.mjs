// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { basename } from 'node:path';
import folderPages from './src/integrations/folder-pages.ts';
import formatOutput from './src/integrations/format-output.ts';

const SITE = 'https://data.casinojager.nl';
const ASSETS = 'assets';

/**
 * Scripts keep the name of their source file: src/scripts/table.ts becomes assets/table.[hash].js.
 * @param {{ moduleIds?: string[] }} chunk
 */
const scriptName = (chunk) => {
  const source = chunk.moduleIds?.find((id) => id.replaceAll('\\', '/').includes('/src/scripts/'));
  return `${ASSETS}/${source ? basename(source, '.ts') : '[name]'}.[hash].js`;
};

/**
 * The stylesheet is one file for the whole site and is named so; other assets keep their own name.
 * @param {{ names: string[] }} asset
 */
const assetName = (asset) => `${ASSETS}/${asset.names.some((name) => name.endsWith('.css')) ? 'site' : '[name]'}.[hash][extname]`;

export default defineConfig({
  site: SITE,
  // A page is built as one file, about.html, and its address has no slash at the end: /about.
  trailingSlash: 'never',
  // The whitespace of the source is kept; `formatOutput` re-flows it into tidy pages.
  compressHTML: false,
  devToolbar: { enabled: false },

  // Styles are one file that every page links, so it is downloaded once and cached.
  build: { format: 'file', inlineStylesheets: 'never', assets: ASSETS },

  i18n: {
    locales: ['en', 'nl'],
    defaultLocale: 'en',
    // English pages sit at the root, Dutch pages under /nl.
    routing: { prefixDefaultLocale: false },
  },

  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', nl: 'nl' } },
      namespaces: { news: false, image: false, video: false },
      filter: (page) => !page.endsWith('/search'),
    }),
    formatOutput(),
    // After formatting, so a folder gets the page as it is published.
    folderPages(),
  ],

  vite: {
    build: {
      // Scripts stay external files, so the HTML carries content only and scripts are cached.
      assetsInlineLimit: 0,
      // The stylesheet is published the way it is written, like the pages.
      cssMinify: false,
      rolldownOptions: { output: { assetFileNames: assetName } },
    },
    environments: {
      client: {
        build: { rolldownOptions: { output: { entryFileNames: scriptName, chunkFileNames: scriptName } } },
      },
    },
    server: { watch: { ignored: ['**/research/**'] } },
  },
});
