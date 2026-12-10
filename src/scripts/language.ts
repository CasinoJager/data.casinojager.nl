/**
 * Language of the page for a visitor who did not pick one. The page that `x-default`
 * points at sends a browser that prefers another published language to that version.
 * Following a language link is a choice: it is kept in the browser and wins from then on.
 * The 404 page and pages kept out of search have no alternates and are left as they are.
 */
const KEY = 'language';

/** Address of this page per language, from the alternates in the head. */
const versions = new Map(
  [...document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')].map((link) => [
    link.hreflang,
    new URL(link.href).pathname,
  ]),
);

/** The language that was picked before, or the first published one the browser asks for. */
function preferred() {
  let choice: string | null = null;
  try {
    choice = localStorage.getItem(KEY);
  } catch {
    // Storage is switched off: only the browser's languages count.
  }
  if (choice && versions.has(choice)) return choice;
  const asked = navigator.languages?.length ? navigator.languages : [navigator.language];
  return asked.map((tag) => tag.toLowerCase().split('-')[0]!).find((code) => versions.has(code));
}

const language = preferred();
const address = language && versions.get(language);
if (address && address !== location.pathname && versions.get('x-default') === location.pathname) {
  location.replace(address + location.search + location.hash);
}

/** A click on a language link, also one that opens a new tab, is remembered. */
for (const type of ['click', 'auxclick']) {
  document.addEventListener(type, (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-language]') : null;
    if (!link) return;
    try {
      localStorage.setItem(KEY, link.dataset.language!);
    } catch {
      // Storage is switched off: the link still leads to the page in that language.
    }
  });
}
