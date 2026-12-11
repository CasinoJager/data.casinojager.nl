/** On the 404 page: name the address that was asked for and offer its last part as a search. */
const line = document.querySelector<HTMLElement>('[data-lost]');
if (line) {
  const address = document.createElement('code');
  address.textContent = location.pathname;
  line.replaceChildren(`${line.dataset.text} `, address, '.');
}

const field = document.querySelector<HTMLInputElement>('[data-lost-query]');
const last = location.pathname.split('/').filter(Boolean).at(-1);
if (field && last) field.value = decodeURIComponent(last).replace(/\.json$/, '');
