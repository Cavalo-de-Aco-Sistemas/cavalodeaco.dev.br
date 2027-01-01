import { act, renderRoute, screen, toMarkdown, userEvent } from '@test-utils';
import drawingsPolicy from '../content/privacy-policy-desenhos.md?raw';
import wordsPolicy from '../content/privacy-policy-palavras.md?raw';
import policy from '../content/privacy-policy.md?raw';

const getTab = (name: string) => screen.getByRole('tab', { name });
const getPolicyTitle = () => screen.getByRole('heading', { level: 1 });

describe('Privacy page', () => {
  it.each(['/privacidade', '/privacidade#letras-e-numeros', '/privacidade#outro'])(
    'shows the Letras e Números policy at %s, exactly as written in the source file',
    (address) => {
      renderRoute(address);

      expect(getTab('Letras e Números')).toHaveAttribute('aria-selected', 'true');
      expect(toMarkdown(screen.getByRole('article'))).toBe(policy);
    }
  );

  it('shows the Palavras policy by its own address, exactly as written in the source file', () => {
    renderRoute('/privacidade#palavras');

    expect(getTab('Palavras')).toHaveAttribute('aria-selected', 'true');
    expect(getPolicyTitle()).toHaveTextContent(
      'Traço & Aprende: Palavras — Política de privacidade'
    );
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(toMarkdown(screen.getByRole('article'))).toBe(wordsPolicy);
  });

  it('shows the Desenhos policy by its own address, exactly as written in the source file', () => {
    renderRoute('/privacidade#desenhos');

    expect(getTab('Desenhos')).toHaveAttribute('aria-selected', 'true');
    expect(getPolicyTitle()).toHaveTextContent(
      'Traço & Aprende: Desenhos — Política de privacidade'
    );
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(toMarkdown(screen.getByRole('article'))).toBe(drawingsPolicy);
  });

  it('changes the policy and the address by click', async () => {
    const { router } = renderRoute('/privacidade');

    await userEvent.click(getTab('Palavras'));

    expect(router.state.location.pathname).toBe('/privacidade');
    expect(router.state.location.hash).toBe('#palavras');
    expect(getPolicyTitle()).toHaveTextContent('Palavras');
  });

  it('changes the policy with the keyboard', async () => {
    const { router } = renderRoute('/privacidade#palavras');

    act(() => getTab('Palavras').focus());
    await userEvent.keyboard('{ArrowLeft}');

    expect(getTab('Letras e Números')).toHaveFocus();
    expect(router.state.location.hash).toBe('#letras-e-numeros');
    expect(getPolicyTitle()).toHaveTextContent('Letras e Números');
  });

  it('follows the address while the page is open', async () => {
    const { router } = renderRoute('/privacidade#palavras');

    await act(() => router.navigate('/privacidade'));

    expect(getTab('Letras e Números')).toHaveAttribute('aria-selected', 'true');
  });

  it('has its own title and a way back', () => {
    renderRoute('/privacidade');
    expect(document.title).toBe('Política de privacidade | Cavalo de Aço Sistemas');
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/');
  });
});
