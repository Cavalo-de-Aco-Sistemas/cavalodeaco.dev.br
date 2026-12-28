import { parseMarkdown } from './parseMarkdown';

describe('parseMarkdown', () => {
  it('reads titles, headings, paragraphs and lists in order', () => {
    expect(parseMarkdown('# Título\n\nLinha 1\nLinha 2\n\n## Seção\n\n- um\n- dois\n')).toEqual([
      { type: 'title', text: 'Título' },
      { type: 'paragraph', text: 'Linha 1\nLinha 2' },
      { type: 'heading', text: 'Seção' },
      { type: 'list', items: ['um', 'dois'] },
    ]);
  });
});
