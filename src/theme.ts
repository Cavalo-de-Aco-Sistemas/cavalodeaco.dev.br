import { createTheme, CSSVariablesResolver } from '@mantine/core';

export const theme = createTheme({
  primaryColor: 'gray',
  primaryShade: { light: 7, dark: 4 },
  cursorType: 'pointer',
});

/** Keeps secondary text at 4.5:1 or more in both color schemes. */
export const cssVariablesResolver: CSSVariablesResolver = ({ colors }) => ({
  variables: {},
  light: {
    '--mantine-color-body': colors.gray[0],
    '--mantine-color-dimmed': colors.gray[7],
    '--site-surface': '#fff',
    '--site-border': colors.gray[4],
  },
  dark: {
    '--mantine-color-dimmed': colors.dark[1],
    '--site-surface': colors.dark[6],
    '--site-border': colors.dark[4],
  },
});
