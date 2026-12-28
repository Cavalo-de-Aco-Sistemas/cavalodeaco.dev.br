import { renderRoute, screen, within } from '@test-utils';

describe('Site layout', () => {
  it.each(['/', '/privacidade', '/endereco-que-nao-existe'])('wraps %s', (address) => {
    renderRoute(address);

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent(
      'Cavalo de Aço Sistemas · CNPJ 51.480.917/0001-71 · suporte@cavalodeaco.dev.br'
    );
    expect(within(footer).getByRole('link', { name: 'Suporte' })).toHaveAttribute(
      'href',
      '/#suporte'
    );

    const navigation = screen.getByRole('navigation', { name: 'Principal' });
    expect(
      within(navigation)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href'))
    ).toEqual(['/#portfolio', '/#suporte', '/privacidade']);
  });

  it('only leaves the site through the favicon credits', () => {
    renderRoute('/');
    const external = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.startsWith('http'));
    expect(external.map((link) => link.textContent)).toEqual(['Cavalo', 'Icons8']);
    external.forEach((link) => expect(link).toHaveAttribute('rel', 'noopener noreferrer'));
  });

  it('explains when the address does not exist', () => {
    renderRoute('/endereco-que-nao-existe');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Página não encontrada');
  });

  it('opens the section in the address, whatever was visited before in the same tab', () => {
    sessionStorage.setItem('react-router-scroll-positions', JSON.stringify({ default: 575 }));
    const scrollIntoView = vi.spyOn(HTMLElement.prototype, 'scrollIntoView');

    renderRoute('/#suporte');

    expect(scrollIntoView.mock.contexts).toEqual([screen.getByRole('region', { name: 'Suporte' })]);
  });
});
