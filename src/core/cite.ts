/** Ready-made citations for a page of the site. */
import { site } from '@/site';

interface Cited {
  /** What is cited, for example "Online casino: Sites". */
  title: string;
  /** Path of the page. */
  path: string;
  release: string;
  /** The word "Source" in the language of the page. */
  source: string;
}

export function citation({ title, path, release, source }: Cited) {
  const year = release.slice(0, 4);
  const url = site.origin + path;
  const host = new URL(site.origin).host;
  const key = path.replace(/^\/[a-z]{2}\//, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

  return {
    short: `${source}: ${site.name}, ${host}, release ${release}, ${site.dataLicence.name}`,
    text: `${site.project} (${year}). ${title}. ${site.name}, release ${release}. ${url}. ${site.dataLicence.name}.`,
    bibtex: [
      `@misc{casinojager_${year}_${key || 'data'},`,
      `  author       = {{${site.project}}},`,
      `  title        = {${title}},`,
      `  year         = {${year}},`,
      `  howpublished = {${site.name}, release ${release}},`,
      `  url          = {${url}},`,
      `  note         = {${site.dataLicence.name}}`,
      '}',
    ].join('\n'),
  };
}
