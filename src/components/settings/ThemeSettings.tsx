import { memo } from 'react';
import merge from 'lodash/merge';
import { CssBaseline } from '@mui/material';
import { alpha, ThemeProvider, createTheme, useTheme } from '@mui/material/styles';
import palette from '../../theme/palette';

const themePalette = palette('dark');

const defaultPreset = {
  name: 'default',
  ...themePalette.primary,
};

const ThemeSettings = ({ children }: any) => {
  const outerTheme = useTheme();
  const themeOptions = {
    palette: {
      primary: defaultPreset,
    },
    customShadows: {
      primary: `0 8px 16px 0 ${alpha(defaultPreset.main, 0.24)}`,
    },
  };
  const theme = createTheme(merge(outerTheme, themeOptions));

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default memo(ThemeSettings);
