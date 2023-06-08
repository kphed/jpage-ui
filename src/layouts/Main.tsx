import { memo } from 'react';
import { Box } from '@mui/material';
import useResponsive from '../hooks/useResponsive';

const Main = ({ children }: any) => {
  const isDesktop = useResponsive('up', 'sm');

  return (
    <Box
      component="main"
      sx={{
        px: isDesktop ? 2 : 0,
        pt: isDesktop ? '58px' : '36px',
      }}
    >
      {children}
    </Box>
  );
};

export default memo(Main);
