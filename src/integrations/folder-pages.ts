/**
 * A workaround for the host. A page is one file, `online-casino.html`, served as
 * `/online-casino`. The folder beside it holds the JSON of that page, `index.json` among
 * it, and a host that looks for an index file answers `/online-casino/` with that JSON.
 *
 * So a folder with an `index.json` gets its page as `index.html` too. It is the same
 * file: its links start at the root and its canonical address is the one without the
 * slash, so nothing in it depends on which of the two addresses it was asked for.
 */
import type { AstroIntegration } from 'astro';
import { existsSync } from 'node:fs';
import { copyFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export default function folderPages(): AstroIntegration {
  return {
    name: 'folder-pages',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const entries = await readdir(fileURLToPath(dir), { withFileTypes: true, recursive: true });
        const folders = entries.filter((entry) => entry.isFile() && entry.name === 'index.json').map((entry) => entry.parentPath);
        let copied = 0;
        for (const folder of folders) {
          const page = `${folder}.html`;
          const index = join(folder, 'index.html');
          if (!existsSync(page) || existsSync(index)) continue;
          await copyFile(page, index);
          copied++;
        }
        logger.info(`pages copied into their folders: ${copied}`);
      },
    },
  };
}
