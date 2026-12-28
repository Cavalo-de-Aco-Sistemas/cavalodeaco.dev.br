export const COMPANY = {
  name: 'Cavalo de Aço Sistemas',
  cnpj: '51.480.917/0001-71',
  supportEmail: 'suporte@cavalodeaco.dev.br',
} as const;

export const SECTION_IDS = {
  portfolio: 'portfolio',
  support: 'suporte',
} as const;

/** Public addresses: `privacy` and `support` are recorded in the app and in its store listing. */
export const PATHS = {
  home: '/',
  portfolio: `/#${SECTION_IDS.portfolio}`,
  support: `/#${SECTION_IDS.support}`,
  privacy: '/privacidade',
} as const;
