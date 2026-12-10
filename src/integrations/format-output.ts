/**
 * Formats what the build writes, so the published pages read as if written by hand:
 * one element per line, nested by two spaces, long text wrapped at word boundaries.
 *
 * The build keeps the whitespace of the source (`compressHTML: false`); this step only
 * re-flows it, and never changes what a browser renders:
 *   - a run of whitespace becomes a line break with indentation, or one space;
 *   - whitespace is added or dropped only at the edges of block-level elements, where
 *     it is not rendered;
 *   - where the source has no whitespace between two inline elements, none is added:
 *     they stay together on one line, however long;
 *   - `pre`, `textarea` and scripts are copied as they are; structured data is indented.
 *
 * So the way to get a tidy page is to write a tidy component: put siblings on lines of
 * their own where the space between them is harmless, keep them together where it is not.
 * Every page is checked after formatting; a change beyond whitespace fails the build.
 *
 * Sitemaps and feeds get one element per line. The stylesheet is not minified by the build,
 * so it is published the way it is written.
 */
import type { AstroIntegration } from 'astro';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const WIDTH = 140;
const STEP = '  ';

/** Elements a browser starts on a new line, or does not render, by its default stylesheet. */
const BLOCK = new Set(
  `html head body title meta link base style script noscript template header footer main nav aside section article
   div p h1 h2 h3 h4 h5 h6 ul ol li dl dt dd table caption thead tbody tfoot tr th td form fieldset details summary
   pre figure figcaption blockquote hr address`.split(/\s+/),
);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const VERBATIM = new Set(['pre', 'script', 'style', 'textarea']);

/** Whitespace as HTML defines it. A no-break space is not part of it and is never touched. */
const SPACE = /[ \t\n\r\f]+/;
const SPACES = /[ \t\n\r\f]+/g;

interface Element {
  name: string;
  open: string;
  children: Node[];
  /** Content of an element that is not parsed: script, style, pre, textarea. */
  raw?: string;
  closed: boolean;
  /** Goes on lines of its own: a block-level element, or one that holds a block-level element. */
  block: boolean;
}
type Node = Element | string;
/** Nodes with no whitespace between them. They cannot be separated. */
type Word = Node[];

const TOKEN = /<!--[\s\S]*?-->|<!doctype[^>]*>|<\/([a-z][\w:-]*)\s*>|<([a-z][\w:-]*)(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/giy;

function parse(html: string): Node[] {
  const root: Element = { name: '', open: '', children: [], closed: false, block: true };
  const stack = [root];
  const lower = html.toLowerCase();
  TOKEN.lastIndex = 0;

  while (TOKEN.lastIndex < html.length) {
    const at = TOKEN.lastIndex;
    const match = TOKEN.exec(html);
    if (!match) throw new Error(`unexpected "<" at offset ${at}`);
    const [token, closing, opening] = match;
    const parent = stack.at(-1)!;

    if (closing) {
      if (parent.name !== closing.toLowerCase()) throw new Error(`</${closing}> closes <${parent.name}>`);
      parent.closed = true;
      stack.pop();
      if (parent.block) for (const ancestor of stack) ancestor.block = true;
    } else if (opening) {
      const name = opening.toLowerCase();
      const element: Element = { name, open: token, children: [], closed: false, block: BLOCK.has(name) };
      parent.children.push(element);
      if (VERBATIM.has(name)) {
        const end = lower.indexOf(`</${name}`, TOKEN.lastIndex);
        if (end < 0) throw new Error(`<${name}> is not closed`);
        element.raw = html.slice(TOKEN.lastIndex, end);
        element.closed = true;
        TOKEN.lastIndex = html.indexOf('>', end) + 1;
      } else if (!VOID.has(name) && !token.endsWith('/>')) {
        stack.push(element);
      } else if (element.block) {
        for (const ancestor of stack) ancestor.block = true;
      }
    } else if (token.startsWith('<!')) {
      // A doctype stands alone; a comment stays where it is in the text.
      parent.children.push({ name: '!', open: token, children: [], closed: false, block: !token.startsWith('<!--') });
    } else {
      parent.children.push(token);
    }
  }
  if (stack.length > 1) throw new Error(`<${stack.at(-1)!.name}> is not closed`);
  return root.children;
}

const isElement = (node: Node): node is Element => typeof node !== 'string';
const isBlock = (node: Node): node is Element => isElement(node) && node.block;
const closing = (element: Element) => (element.closed ? `</${element.name}>` : '');

/** Inline content on one line: every run of whitespace is one space. */
const flat = (nodes: Node[]): string =>
  nodes
    .map((node) => (isElement(node) ? node.open + (node.raw ?? flat(node.children)) + closing(node) : node.replace(SPACES, ' ')))
    .join('');

/** Splits inline content where it has whitespace of its own, not inside the elements it holds. */
function words(nodes: Node[]): Word[] {
  const list: Word[] = [];
  let joined = false;
  const add = (node: Node) => {
    if (joined) list.at(-1)!.push(node);
    else list.push([node]);
    joined = true;
  };
  for (const node of nodes) {
    if (isElement(node)) add(node);
    else {
      node.split(SPACE).forEach((part, position) => {
        if (position > 0) joined = false;
        if (part) add(part);
      });
    }
  }
  return list;
}

/** Splits at every whitespace, also inside the elements held: for text too long for a line. */
function pieces(nodes: Node[]): string[] {
  const list = [''];
  const walk = (level: Node[]) => {
    for (const node of level) {
      if (isElement(node)) {
        list[list.length - 1] += node.open;
        if (node.raw !== undefined) list[list.length - 1] += node.raw;
        else walk(node.children);
        list[list.length - 1] += closing(node);
      } else {
        const parts = node.split(SPACE);
        list[list.length - 1] += parts[0];
        list.push(...parts.slice(1));
      }
    }
  };
  walk(nodes);
  return list.filter(Boolean);
}

/** An inline element written over several lines: its content starts and ends with whitespace. */
const isOpen = (node: Node): node is Element => {
  if (!isElement(node) || node.raw !== undefined) return false;
  const [first, last] = [node.children[0], node.children.at(-1)];
  return typeof first === 'string' && typeof last === 'string' && /^[ \t\n\r\f]/.test(first) && /[ \t\n\r\f]$/.test(last);
};

function print(html: string, width: number): string {
  const out: string[] = [];

  /** Inline content, at the start of a line and with the line to itself. */
  function run(nodes: Node[], depth: number): void {
    const pad = STEP.repeat(depth);
    const room = width - pad.length;
    const list = words(nodes);
    // Nothing but elements, each written apart from the next: a row of items, not a sentence.
    const row = list.length > 1 && list.every((word) => word.every(isElement));
    let line = '';
    const flush = () => {
      if (line) out.push(pad + line);
      line = '';
    };

    for (const word of list) {
      const text = flat(word);
      if (row) flush();
      if (text.length > room && word.some(isOpen)) {
        flush();
        for (const node of word) {
          if (!isOpen(node)) {
            line += flat([node]);
            continue;
          }
          out.push(pad + line + node.open);
          run(node.children, depth + 1);
          line = closing(node);
        }
        flush();
        continue;
      }
      for (const piece of text.length > room ? pieces(word) : [text]) {
        if (line && line.length + 1 + piece.length > room) flush();
        line = line ? `${line} ${piece}` : piece;
      }
    }
    flush();
  }

  function block(element: Element, depth: number): void {
    const pad = STEP.repeat(depth);
    const inner = pad + STEP;
    const { open, raw, children } = element;
    const close = closing(element);

    if (element.name === 'script' && open.includes('application/ld+json')) {
      // Structured data arrives indented from its own first column; it is moved as a whole.
      const lines = raw!.split('\n').filter((line) => line.trim());
      const margin = Math.min(...lines.map((line) => line.search(/\S/)));
      out.push(pad + open, ...lines.map((line) => inner + line.slice(margin).trimEnd()), pad + close);
    } else if (raw !== undefined) {
      out.push(pad + open + raw + close);
    } else if (children.some(isBlock)) {
      out.push(pad + open);
      content(children, depth + 1);
      if (close) out.push(pad + close);
    } else {
      const line = pad + open + flat(children).trim() + close;
      if (line.length <= width || pieces(children).length < 2) {
        out.push(line);
      } else {
        out.push(pad + open);
        run(children, depth + 1);
        out.push(pad + close);
      }
    }
  }

  /** Content of a block-level element: its block-level children, and the inline content between them. */
  function content(nodes: Node[], depth: number): void {
    let inline: Node[] = [];
    for (const node of nodes) {
      if (!isBlock(node)) {
        inline.push(node);
        continue;
      }
      run(inline, depth);
      inline = [];
      block(node, depth);
    }
    run(inline, depth);
  }

  content(parse(html), 0);
  return `${out.join('\n')}\n`;
}

export function formatHtml(html: string): string {
  const formatted = print(html, WIDTH);
  // The same page with no line limit: equal for both, or the formatting moved more than whitespace.
  const reduced = (text: string) => print(text, Infinity).replace(SPACES, ' ');
  const bare = (text: string) => text.replace(SPACES, '');
  if (reduced(formatted) !== reduced(html) || bare(formatted) !== bare(html)) {
    throw new Error('formatting changed more than whitespace');
  }
  return formatted;
}

/** One element per line. A sitemap or a feed has no mixed content, so this is all it takes. */
export function formatXml(xml: string): string {
  const out: string[] = [];
  let depth = 0;
  for (const [token] of xml.matchAll(/<[^>]+>[^<]+<\/[^>]+>|<[^>]+>/g)) {
    if (token.startsWith('</')) depth--;
    out.push(STEP.repeat(depth) + token);
    if (!/^<[?!/]|\/>$|<\//.test(token)) depth++;
  }
  return `${out.join('\n')}\n`;
}

async function filesIn(folder: string): Promise<string[]> {
  const entries = await readdir(folder, { withFileTypes: true, recursive: true });
  return entries.filter((entry) => entry.isFile()).map((entry) => join(entry.parentPath, entry.name));
}

export default function formatOutput(): AstroIntegration {
  return {
    name: 'format-output',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const files = await filesIn(fileURLToPath(dir));
        const formatters = [
          { extension: '.html', format: formatHtml },
          { extension: '.xml', format: formatXml },
        ];
        for (const { extension, format } of formatters) {
          const matching = files.filter((file) => file.endsWith(extension));
          for (const file of matching) {
            try {
              await writeFile(file, format(await readFile(file, 'utf8')));
            } catch (error) {
              throw new Error(`${file}: ${(error as Error).message}`);
            }
          }
          logger.info(`formatted ${matching.length} ${extension} files`);
        }
      },
    },
  };
}
