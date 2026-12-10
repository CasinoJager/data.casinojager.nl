/**
 * Filtering, sorting and paging for tables. Every row is already in the page, so this
 * only decides which rows are shown and in what order. Markup: see DataTable.astro.
 */
import { element, fold } from './dom';

const collator = new Intl.Collator(document.documentElement.lang, { numeric: true, sensitivity: 'base' });
const fill = (template: string, shown: string | number, total: string | number) =>
  template.replace('{shown}', String(shown)).replace('{total}', String(total));

/** Page numbers to offer: the first, the last, and those around the current one. */
function pageList(current: number, count: number): (number | null)[] {
  const wanted = [...new Set([0, current - 1, current, current + 1, count - 1])]
    .filter((page) => page >= 0 && page < count)
    .sort((a, b) => a - b);
  return wanted.flatMap((page, position) => (position > 0 && page - wanted[position - 1]! > 1 ? [null, page] : [page]));
}

function setUp(root: HTMLElement) {
  const body = root.querySelector('tbody');
  const filter = root.querySelector<HTMLInputElement>('[data-filter]');
  const toggles = [...root.querySelectorAll<HTMLButtonElement>('[data-flag]')];
  const headers = [...root.querySelectorAll<HTMLTableCellElement>('th[data-sort]')];
  const count = root.querySelector<HTMLElement>('[data-count]');
  const empty = root.querySelector<HTMLElement>('[data-empty]');
  const pager = root.querySelector<HTMLElement>('[data-pager]');
  if (!body || (!filter && !headers.length && !pager)) return;

  const rows = [...body.rows];
  const size = Number(root.dataset.pageSize) || Infinity;
  const whole = count?.textContent?.trim() ?? '';
  let shown = rows;
  let page = 0;

  function draw() {
    const query = fold(filter?.value.trim() ?? '');
    const flags = toggles.filter((toggle) => toggle.getAttribute('aria-pressed') === 'true').map((toggle) => toggle.dataset.flag!);
    shown = rows.filter(
      (row) =>
        fold(row.dataset.search ?? row.textContent ?? '').includes(query) &&
        flags.every((flag) => (row.dataset.flags ?? '').split(' ').includes(flag)),
    );
    const pages = Math.ceil(shown.length / size);
    page = Math.max(Math.min(page, pages - 1), 0);
    const visible = new Set(shown.slice(page * size, (page + 1) * size));
    for (const row of rows) row.hidden = !visible.has(row);

    if (count) count.textContent = shown.length === rows.length ? whole : fill(count.dataset.some!, shown.length, rows.length);
    if (empty) empty.hidden = shown.length > 0;
    if (pager) drawPager(pager, pages);
  }

  function drawPager(pager: HTMLElement, pages: number) {
    pager.hidden = pages <= 1;
    if (pages <= 1) return;
    const go = (target: number) => () => {
      page = target;
      draw();
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView();
    };
    const step = (label: string, target: number, text: string) =>
      element('button', { type: 'button', ariaLabel: label, disabled: target < 0 || target >= pages, onclick: go(target) }, text);
    const numbers = pageList(page, pages).map((entry) =>
      entry === null
        ? element('span', { className: 'pager__gap' }, '…')
        : element('button', { type: 'button', ariaCurrent: entry === page ? 'page' : null, onclick: go(entry) }, String(entry + 1)),
    );
    const last = Math.min((page + 1) * size, shown.length);
    pager.replaceChildren(
      element('span', {}, fill(pager.dataset.range!, `${page * size + 1}–${last}`, shown.length)),
      element(
        'span',
        { className: 'pager__pages' },
        step(pager.dataset.previous!, page - 1, '‹'),
        ...numbers,
        step(pager.dataset.next!, page + 1, '›'),
      ),
    );
  }

  function sortBy(header: HTMLTableCellElement) {
    const numeric = header.dataset.sort === 'number';
    const current = header.getAttribute('aria-sort');
    const direction = current ? (current === 'ascending' ? 'descending' : 'ascending') : numeric ? 'descending' : 'ascending';
    const sign = direction === 'ascending' ? 1 : -1;
    const value = (row: HTMLTableRowElement) => {
      const cell = row.cells[header.cellIndex];
      const text = (cell?.dataset.value ?? cell?.textContent ?? '').trim();
      return text === '–' ? '' : text;
    };

    rows.sort((a, b) => {
      const [left, right] = [value(a), value(b)];
      // Rows without a value stay at the end in either direction.
      if (!left || !right) return Number(!left) - Number(!right);
      const order = numeric
        ? Number(left.replace(/[^\d-]/g, '')) - Number(right.replace(/[^\d-]/g, ''))
        : collator.compare(left, right);
      return order * sign;
    });
    for (const other of headers) other.removeAttribute('aria-sort');
    header.setAttribute('aria-sort', direction);
    body!.append(...rows);
    page = 0;
    draw();
  }

  for (const header of headers) {
    const button = element('button', { type: 'button', onclick: () => sortBy(header) }, ...header.childNodes);
    header.append(button);
  }
  filter?.addEventListener('input', () => {
    page = 0;
    draw();
  });
  for (const toggle of toggles) {
    toggle.addEventListener('click', () => {
      toggle.setAttribute('aria-pressed', String(toggle.getAttribute('aria-pressed') !== 'true'));
      page = 0;
      draw();
    });
  }
  root.querySelector('[data-clear]')?.addEventListener('click', () => {
    if (filter) filter.value = '';
    for (const toggle of toggles) toggle.setAttribute('aria-pressed', 'false');
    draw();
  });

  root.dataset.ready = '';
  draw();
}

document.querySelectorAll<HTMLElement>('[data-table]').forEach(setUp);
