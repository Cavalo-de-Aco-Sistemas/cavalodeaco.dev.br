export type MarkdownBlock =
  | { type: 'title' | 'heading' | 'paragraph'; text: string }
  | { type: 'list'; items: string[] };

const LIST_MARKER = '- ';

function parseBlock(source: string): MarkdownBlock {
  if (source.startsWith('# ')) {
    return { type: 'title', text: source.slice(2) };
  }
  if (source.startsWith('## ')) {
    return { type: 'heading', text: source.slice(3) };
  }
  if (source.startsWith(LIST_MARKER)) {
    return {
      type: 'list',
      items: source.split('\n').map((line) => line.slice(LIST_MARKER.length)),
    };
  }
  return { type: 'paragraph', text: source };
}

/** Reads the only Markdown the policy uses: titles, paragraphs and flat lists. */
export function parseMarkdown(markdown: string): MarkdownBlock[] {
  return markdown
    .trim()
    .split(/\n{2,}/)
    .map(parseBlock);
}
