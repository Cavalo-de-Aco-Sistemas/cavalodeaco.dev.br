import drawingsPolicy from '../../content/privacy-policy-desenhos.md?raw';
import wordsPolicy from '../../content/privacy-policy-palavras.md?raw';
import lettersPolicy from '../../content/privacy-policy.md?raw';
import { PRIVACY_ANCHORS } from '../../site';

export interface AppPolicy {
  /** Part after "#" in the address of this policy. */
  anchor: string;
  label: string;
  appName: string;
  markdown: string;
}

/** The first one is what the address shows without an anchor: it is the one in the store. */
export const POLICIES: [AppPolicy, ...AppPolicy[]] = [
  {
    anchor: PRIVACY_ANCHORS.letters,
    label: 'Letras e Números',
    appName: 'Traço & Aprende: Letras e Números',
    markdown: lettersPolicy,
  },
  {
    anchor: PRIVACY_ANCHORS.words,
    label: 'Palavras',
    appName: 'Traço & Aprende: Palavras',
    markdown: wordsPolicy,
  },
  {
    anchor: PRIVACY_ANCHORS.drawings,
    label: 'Desenhos',
    appName: 'Traço & Aprende: Desenhos',
    markdown: drawingsPolicy,
  },
];
