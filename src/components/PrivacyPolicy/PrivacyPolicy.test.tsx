import { render, screen, toMarkdown } from '@test-utils';
import wordsPolicy from '../../content/privacy-policy-palavras.md?raw';
import lettersPolicy from '../../content/privacy-policy.md?raw';
import { hasUnfilledFields } from './hasUnfilledFields';
import { PrivacyPolicy } from './PrivacyPolicy';

const DRAFT = '# App — Política de privacidade\n\nVigência: [data de vigência]\n\nTexto.\n';
const COMPLETE = '# App — Política de privacidade\n\nVigência: 1º de janeiro\n\nTexto.\n';

describe('hasUnfilledFields', () => {
  it.each([DRAFT, 'as de [faixa de idade], com', 'sobrou [um lado', 'sobrou o outro]'])(
    'holds back %j',
    (markdown) => {
      expect(hasUnfilledFields(markdown)).toBe(true);
    }
  );

  it('releases a text with everything filled in', () => {
    expect(hasUnfilledFields(COMPLETE)).toBe(false);
  });

  it('finds nothing to fill in the Letras e Números policy, which is in the store', () => {
    expect(hasUnfilledFields(lettersPolicy)).toBe(false);
  });
});

describe('PrivacyPolicy', () => {
  it('shows a notice instead of a text with fields to fill in', () => {
    render(<PrivacyPolicy appName="App" markdown={DRAFT} />);

    expect(toMarkdown(screen.getByRole('article'))).toBe(
      '# App — Política de privacidade\n\nA política do App será publicada aqui antes do lançamento do aplicativo.\n'
    );
  });

  it('shows the text as soon as the fields are filled in', () => {
    render(<PrivacyPolicy appName="App" markdown={COMPLETE} />);

    expect(toMarkdown(screen.getByRole('article'))).toBe(COMPLETE);
  });

  it('can show the whole Palavras policy once its fields are filled in', () => {
    const filled = wordsPolicy.replace(/\[[^\]]*\]/g, 'preenchido');

    render(<PrivacyPolicy appName="App" markdown={filled} />);

    expect(toMarkdown(screen.getByRole('article'))).toBe(filled);
  });
});
