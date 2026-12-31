import { renderRoute, screen, within } from '@test-utils';

const getSection = (name: string) => screen.getByRole('region', { name });

describe('Home page', () => {
  beforeEach(() => {
    renderRoute('/');
  });

  it('has a single main title', () => {
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('shows the logos of the five projects', () => {
    const logos = within(getSection('Nossos projetos')).getAllByRole('img');
    expect(logos.map((logo) => logo.getAttribute('alt'))).toEqual([
      'Logo do Traço & Aprende: Letras e Números',
      'Logo do Traço & Aprende: Palavras',
      'Logo do Sofer',
      'Logo do Talanton',
      'Logo do Yovel',
    ]);
  });

  it('describes only the two Traço & Aprende apps', () => {
    const portfolio = within(getSection('Nossos projetos'));
    const [letters, words, ...rest] = portfolio.getAllByRole('article');
    expect(letters).toHaveTextContent('traçando letras e números');
    expect(words).toHaveTextContent('traçando palavras inteiras');
    expect(rest).toHaveLength(0);

    const others = portfolio.getAllByRole('listitem').map((item) => item.textContent);
    expect(others).toEqual(['Sofer', 'Talanton', 'Yovel']);
  });

  it('marks only Palavras as in development and links each app to its policy', () => {
    const [letters, words] = within(getSection('Nossos projetos')).getAllByRole('article');
    expect(letters).not.toHaveTextContent('Em desenvolvimento');
    expect(words).toHaveTextContent('Em desenvolvimento');
    const policyLink = (card: HTMLElement) =>
      within(card).getByRole('link', { name: 'Política de privacidade' });
    expect(policyLink(letters)).toHaveAttribute('href', '/privacidade');
    expect(policyLink(words)).toHaveAttribute('href', '/privacidade#palavras');
  });

  it('offers support by e-mail', () => {
    const support = getSection('Suporte');
    expect(support).toHaveAttribute('id', 'suporte');
    expect(
      within(support).getByRole('link', { name: 'suporte@cavalodeaco.dev.br' })
    ).toHaveAttribute('href', 'mailto:suporte@cavalodeaco.dev.br');
  });

  it('gives support for every app and keeps the Traço & Aprende notes apart', () => {
    const support = within(getSection('Suporte'));
    expect(support.getByText(/em um dos nossos aplicativos\?/)).toBeInTheDocument();
    expect(
      support.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)
    ).toEqual(['Para ajudarmos mais rápido', 'No Traço & Aprende']);

    const [general, traco] = support.getAllByRole('list');
    expect(general).not.toHaveTextContent(/criança|iPad|Traço/);
    expect(traco).toHaveTextContent('Exportar informações técnicas');
    expect(traco).toHaveTextContent('Não mande o backup');
    expect(traco).not.toHaveTextContent('Letras e Números');
    expect(support.getByText(/de cada aplicativo Traço & Aprende/)).toBeInTheDocument();
    expect(support.getByRole('link', { name: /privacidade/ })).toHaveAttribute(
      'href',
      '/privacidade'
    );
  });

  it('keeps the portfolio address', () => {
    expect(getSection('Nossos projetos')).toHaveAttribute('id', 'portfolio');
  });
});
