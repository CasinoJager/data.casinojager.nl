/**
 * The one JSON layout used for every published file: two-space indentation, with a short
 * list or object of plain values kept on a single line. Files under `data/` use the same
 * layout, so a table is served exactly as it is stored.
 */
const LINE = 100;

const isPlain = (value: unknown) => value === null || typeof value !== 'object';

function format(value: unknown, level: number): string {
  if (isPlain(value)) return JSON.stringify(value);
  const pairs = !Array.isArray(value);
  const members: [string | null, unknown][] = pairs
    ? Object.entries(value as object)
    : (value as unknown[]).map((item) => [null, item]);
  if (members.length === 0) return pairs ? '{}' : '[]';

  const label = (name: string | null) => (name === null ? '' : `${JSON.stringify(name)}: `);
  if (members.every(([, item]) => isPlain(item))) {
    const inner = members.map(([name, item]) => label(name) + JSON.stringify(item)).join(', ');
    const line = pairs ? `{ ${inner} }` : `[${inner}]`;
    if ([...line].length <= LINE) return line;
  }
  const pad = '  '.repeat(level + 1);
  const body = members.map(([name, item]) => pad + label(name) + format(item, level + 1));
  return `${pairs ? '{' : '['}\n${body.join(',\n')}\n${'  '.repeat(level)}${pairs ? '}' : ']'}`;
}

export function formatJson(value: unknown): string {
  return `${format(value, 0)}\n`;
}

const HEADERS = { 'Content-Type': 'application/json; charset=utf-8' };

/** A static JSON file. Pass a string to publish stored text unchanged. */
export function jsonResponse(body: unknown): Response {
  return new Response(typeof body === 'string' ? body : formatJson(body), { headers: HEADERS });
}
