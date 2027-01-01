export const COMPANY = {
  name: 'Cavalo de Aço Sistemas',
  cnpj: '51.480.917/0001-71',
  supportEmail: 'suporte@cavalodeaco.dev.br',
} as const;

export const SECTION_IDS = {
  portfolio: 'portfolio',
  support: 'suporte',
} as const;

/**
 * Part after "#" of each app's policy inside `PATHS.privacy`. They are direct addresses: changing
 * one breaks the links already shared.
 */
export const PRIVACY_ANCHORS = {
  letters: 'letras-e-numeros',
  words: 'palavras',
  drawings: 'desenhos',
} as const;

/** Public addresses: `privacy` and `support` are recorded in the app and in its store listing. */
export const PATHS = {
  home: '/',
  portfolio: `/#${SECTION_IDS.portfolio}`,
  support: `/#${SECTION_IDS.support}`,
  privacy: '/privacidade',
  wordsPrivacy: `/privacidade#${PRIVACY_ANCHORS.words}`,
  drawingsPrivacy: `/privacidade#${PRIVACY_ANCHORS.drawings}`,
} as const;
