import { renderRoute, screen } from '@test-utils';
import policy from '../content/privacy-policy.md?raw';

/** Writes the page back as Markdown, to compare it with the source character by character. */
function toMarkdown(element: Element): string {
  switch (element.tagName) {
    case 'H1':
      return `# ${element.textContent}`;
    case 'H2':
      return `## ${element.textContent}`;
    case 'UL':
      return Array.from(element.children, (item) => `- ${item.textContent}`).join('\n');
    default:
      return element.textContent ?? '';
  }
}

describe('Privacy page', () => {
  it('shows the policy exactly as written in the source file', () => {
    renderRoute('/privacidade');
    const blocks = Array.from(screen.getByRole('article').children, toMarkdown);
    expect(`${blocks.join('\n\n')}\n`).toBe(policy);
  });

  it('has its own title and a way back', () => {
    renderRoute('/privacidade');
    expect(document.title).toBe('Política de privacidade | Cavalo de Aço Sistemas');
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/');
  });
});
