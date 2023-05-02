import { memo } from 'react';
import { styled } from '@mui/material/styles';
import { LinearProgress } from '@mui/material';
import useResponsive from '../../hooks/useResponsive';
import { HEADER } from '../../config-global';
import ProgressBar from '../progress-bar';

const StyledRoot = styled('div')(({ theme }) => ({
  right: 0,
  bottom: 0,
  zIndex: 9998,
  width: '100%',
  height: '100%',
  position: 'fixed',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: theme.palette.background.default,
}));

const LoadingScreen = () => {
  const isDesktop = useResponsive('up', 'sm');

  return (
    <>
      <ProgressBar />
      <StyledRoot
        sx={{
          ...(isDesktop
            ? {
                width: `calc(100% - 144px)`,
                height: `calc(100% - ${HEADER.H_DASHBOARD_DESKTOP}px)`,
              }
            : {
                width: 1,
                height: `calc(100% - 144px)`,
              }),
        }}
      >
        <LinearProgress color="inherit" sx={{ width: 1, maxWidth: 360 }} />
      </StyledRoot>
    </>
  );
};

export default memo(LoadingScreen);
