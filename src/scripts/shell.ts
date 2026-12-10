/** Conveniences of the page frame: the "/" shortcut, closing the menu, copy buttons. */

const typing = (target: EventTarget | null) =>
  target instanceof HTMLElement && !!target.closest('input, textarea, select, [contenteditable]');

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && location.hash === '#nav') {
    history.replaceState(null, '', location.pathname + location.search);
    // The menu is open while it is the target of the address; a hash change re-evaluates that.
    location.hash = '';
    history.replaceState(null, '', location.pathname + location.search);
    return;
  }
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || typing(event.target)) return;

  const fields = document.querySelectorAll<HTMLInputElement>('[data-search-form] input, [data-site-search]');
  const field = [...fields].find((input) => input.offsetParent !== null);
  if (!field) return;
  event.preventDefault();
  field.focus();
  field.select();
});

/**
 * `data-copy` holds the text to copy. `data-copy-url` names a file to copy instead; on a
 * record page the same button copies the curl line while that tab is the one shown.
 */
document.addEventListener('click', async (event) => {
  const button = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-copy], [data-copy-url]') : null;
  if (!button) return;

  let text = button.dataset.copy;
  if (text === undefined) {
    const curl = document.querySelector<HTMLInputElement>('#show-curl')?.checked;
    text = curl ? button.dataset.copyCurl : await fetch(button.dataset.copyUrl!).then((response) => response.text());
  }
  await navigator.clipboard.writeText(text ?? '');
  button.dataset.copied = '';
  setTimeout(() => delete button.dataset.copied, 1200);
});
