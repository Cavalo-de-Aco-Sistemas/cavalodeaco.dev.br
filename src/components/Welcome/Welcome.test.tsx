import { render, screen } from '@test-utils';
import { Welcome } from './Welcome';

describe('Welcome component', () => {
  it('shows the company name, its logo and what it does', () => {
    render(<Welcome />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('CAVALO DE AÇO SISTEMAS');
    expect(screen.getByAltText('Logo da Cavalo de Aço Sistemas')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Desenvolvemos aplicativos que ajudam as pessoas a resolver tarefas do dia a dia.'
      )
    ).toBeInTheDocument();
  });
});
