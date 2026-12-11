/**
 * A workaround for the host. A page is one file, `about.html`, served as `/about`. The
 * host has no redirects: asked for `/about/`, it looks for the index file of a folder,
 * finds none and answers "not found", or finds the `index.json` of a market and shows
 * that instead of the page.
 *
 * So every page is copied into a folder of its own name as `index.html`, and both
 * addresses show it. It is the same file: its links start at the root and its canonical
 * address is the one without the slash, so nothing in it depends on which of the two
 * addresses it was asked for. Sitemaps and links only ever name the address without it.
 */
import type { AstroIntegration } from 'astro';
import { copyFile, mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** The home page is the index of the root already; the 404 page has no address of its own. */
const SKIPPED = new Set(['index.html', '404.html']);

export default function folderPages(): AstroIntegration {
  return {
    name: 'folder-pages',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const entries = await readdir(fileURLToPath(dir), { withFileTypes: true, recursive: true });
        const pages = entries.filter((entry) => entry.isFile() && entry.name.endsWith('.html') && !SKIPPED.has(entry.name));
        for (const page of pages) {
          const folder = join(page.parentPath, page.name.slice(0, -'.html'.length));
          await mkdir(folder, { recursive: true });
          await copyFile(join(page.parentPath, page.name), join(folder, 'index.html'));
        }
        logger.info(`pages copied into their folders: ${pages.length}`);
      },
    },
  };
}
