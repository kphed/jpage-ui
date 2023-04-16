// @mui
import { Box, BoxProps } from '@mui/material';
// hooks
import useResponsive from '../../hooks/useResponsive';
// config
import { HEADER } from '../../config-global';

// ----------------------------------------------------------------------

const SPACING = 8;

export default function Main({ children }: BoxProps) {
  const isDesktop = useResponsive('up', 'sm');

  return (
    <Box
      component="main"
      sx={{
        pt: `${HEADER.H_MOBILE + SPACING}px`,
        pb: `${HEADER.H_MOBILE + SPACING}px`,
        ...(isDesktop && {
          px: 2,
          // pt: `${HEADER.H_DASHBOARD_DESKTOP + 80}px`,
          pt: '120px',
          pb: `${HEADER.H_DASHBOARD_DESKTOP + SPACING}px`,
        }),
      }}
    >
      {children}
    </Box>
  );
}
