/** Helpers shared by the page scripts. */

/** Text without case and accents, to compare with what was typed. */
export const fold = (text: string) => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();

/** Creates an element with its properties and children in one call. */
export function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  properties: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: (Node | string)[]
) {
  const node = Object.assign(document.createElement(tag), properties);
  node.append(...children);
  return node;
}
