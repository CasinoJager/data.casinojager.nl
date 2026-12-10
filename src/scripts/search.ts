/**
 * The search page. Loads /search.json once, then matches as you type: a record is found
 * by its title or by one of its keywords. Markup and copy come from search.astro.
 */
import { element, fold } from './dom';

interface Entry {
  market: string;
  table: string;
  id: string;
  title: string;
  keywords: string[];
}
interface Table {
  key: string;
  name: string;
  market: string;
}

const FIRST = 8;

/** The text with the matched part marked. Folding keeps the length, so offsets line up. */
function marked(text: string, query: string): (Node | string)[] {
  const at = fold(text).indexOf(query);
  if (at < 0 || fold(text).length !== text.length) return [text];
  return [text.slice(0, at), element('mark', {}, text.slice(at, at + query.length)), text.slice(at + query.length)];
}

function start(root: HTMLElement, form: HTMLFormElement) {
  const input = form.elements.namedItem('q') as HTMLInputElement;
  const tables: Table[] = JSON.parse(root.dataset.tables!);
  const copy: Record<string, string> = JSON.parse(root.dataset.strings!);
  const address = root.dataset.record!;
  const index = root.dataset.index!;
  let entries: Entry[] | null = null;

  const note = (text: string) => element('p', { className: 'meta note' }, text);

  function results(query: string, found: Entry[]) {
    const quoted = `“${input.value.trim()}”`;
    if (!found.length) return [note(`${copy.none} ${quoted}.`)];

    const panels = tables.flatMap((table) => {
      const group = found.filter((entry) => `${entry.market}/${entry.table}` === table.key);
      if (!group.length) return [];

      const row = (entry: Entry) =>
        element(
          'li',
          {},
          element(
            'a',
            { className: 'result', href: address.replace('{market}', entry.market).replace('{table}', entry.table).replace('{id}', entry.id) },
            element('span', {}, ...marked(entry.title, query)),
            element('span', {}, ...entry.keywords.slice(0, 4).flatMap((word, at) => [at ? ' · ' : '', ...marked(word, query)])),
          ),
        );
      const list = element('ul', { className: 'rows rows--lined' }, ...group.slice(0, FIRST).map(row));
      const panel = element(
        'section',
        { className: 'panel' },
        element(
          'div',
          { className: 'panel__head' },
          element('h2', {}, `${table.name} `, element('span', { className: 'count' }, String(group.length))),
          element('span', { className: 'meta' }, table.market),
        ),
        list,
      );
      if (group.length > FIRST) {
        const more = element('button', { type: 'button', className: 'action' }, `${copy.all} ${group.length}`);
        const foot = element('div', { className: 'panel__foot' }, more);
        more.onclick = () => {
          list.append(...group.slice(FIRST).map(row));
          foot.remove();
        };
        panel.append(foot);
      }
      return [panel];
    });
    return [note(`${found.length} ${copy.found} ${quoted}`), ...panels];
  }

  function draw() {
    const query = fold(input.value.trim());
    if (query.length < 2) return root.replaceChildren(note(copy.hint!));
    if (!entries) return;

    const rank = (entry: Entry) => {
      const title = fold(entry.title);
      if (title.startsWith(query)) return 0;
      if (title.includes(query)) return 1;
      return entry.keywords.some((word) => fold(word).includes(query)) ? 2 : -1;
    };
    const found = entries
      .map((entry) => ({ entry, rank: rank(entry) }))
      .filter((match) => match.rank >= 0)
      .sort((a, b) => a.rank - b.rank || a.entry.title.localeCompare(b.entry.title))
      .map((match) => match.entry);
    root.replaceChildren(...results(query, found));
  }

  async function load() {
    root.replaceChildren(
      element('div', { className: 'progress' }, element('span')),
      element('p', { className: 'meta note', role: 'status' }, copy.loading!),
    );
    try {
      const response = await fetch(index);
      if (!response.ok) throw new Error(String(response.status));
      entries = ((await response.json()) as { entries: Entry[] }).entries;
      draw();
    } catch {
      root.replaceChildren(
        element(
          'section',
          { className: 'panel panel--notice' },
          element(
            'div',
            { className: 'notice', role: 'alert' },
            element(
              'div',
              { className: 'notice__text' },
              element('span', {}, copy.failedTitle!),
              element('span', {}, copy.failedText!),
            ),
            element('button', { type: 'button', className: 'button button--quiet', onclick: load }, copy.retry!),
            element('a', { className: 'button button--quiet', href: index }, copy.open!),
          ),
        ),
      );
    }
  }

  form.addEventListener('submit', (event) => event.preventDefault());
  input.addEventListener('input', () => {
    const query = input.value.trim();
    history.replaceState(null, '', query ? `?q=${encodeURIComponent(query)}` : location.pathname);
    draw();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    input.value = '';
    input.dispatchEvent(new Event('input'));
  });

  input.value = new URLSearchParams(location.search).get('q') ?? '';
  input.focus();
  load();
}

const root = document.querySelector<HTMLElement>('[data-search-results]');
const form = document.querySelector<HTMLFormElement>('[data-search-form]');
if (root && form) start(root, form);
