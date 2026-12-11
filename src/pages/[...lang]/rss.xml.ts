/** The feed of releases, one per language: /rss.xml and /nl/rss.xml. An item is a release. */
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { releaseNotes } from '@/core/api';
import { number } from '@/core/format';
import { files, pages } from '@/core/paths';
import { localeOf, localePaths, useMessages } from '@/i18n';
import { marketName } from '@/markets';
import { site } from '@/site';

export const getStaticPaths = localePaths;

export const GET: APIRoute = ({ params }) => {
  const lang = localeOf(params.lang);
  const m = useMessages(lang);
  const r = m.releases;
  const page = site.origin + pages.project(lang, 'releases');

  return rss({
    title: m.feed.title,
    description: m.feed.description,
    site: page,
    // Addresses of pages have no slash at the end.
    trailingSlash: false,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: `<language>${lang}</language><atom:link href="${site.origin + files.feed(lang)}" rel="self" type="application/rss+xml"/>`,
    items: releaseNotes().map((release) => ({
      title: `${m.common.release} ${release.date}`,
      link: `${page}#${release.date}`,
      pubDate: new Date(release.date),
      description: [
        release.markets.map((market) => r.summary(marketName(market.id, lang), market.tables.length)).join('; '),
        `${number(release.records, lang)} ${m.common.records.toLowerCase()}`,
        release.changes ? r.changed(release.changes.added, release.changes.removed, release.changes.changed) : r.first,
      ].join('. '),
    })),
  });
};
