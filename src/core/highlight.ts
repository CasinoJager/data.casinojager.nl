/** Turns formatted JSON text into lines with their nesting depth and coloured tokens. */
const TOKEN = /("(?:[^"\\]|\\.)*")(: )?|\bnull\b/g;
const DEEPEST = 4;

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function jsonLines(text: string): { depth: number; html: string }[] {
  return text
    .trimEnd()
    .split('\n')
    .map((line) => {
      const body = line.trimStart();
      let html = '';
      let end = 0;
      for (const match of body.matchAll(TOKEN)) {
        const [whole, string, colon] = match;
        const kind = !string ? 'n' : colon ? 'k' : 's';
        html += `${escape(body.slice(end, match.index))}<span class="${kind}">${escape(whole)}</span>`;
        end = match.index + whole.length;
      }
      return { depth: Math.min((line.length - body.length) / 2, DEEPEST), html: html + escape(body.slice(end)) };
    });
}
