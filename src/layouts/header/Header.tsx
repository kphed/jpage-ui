import { memo, useState, useEffect, useCallback } from 'react';
import { useTheme } from '@mui/material/styles';
import { Stack, AppBar, Toolbar, IconButton, Box } from '@mui/material';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useSelector } from 'react-redux';
import { bgBlur } from '../../utils/cssStyles';
import useResponsive from '../../hooks/useResponsive';
import { HEADER } from '../../config-global';
import Logo from '../../components/logo';
import Iconify from '../../pages/Iconify';
import { NavSectionHorizontal } from '../../components/nav-section';
import navConfig from '../nav/config-navigation';
import { useSnackbar } from '../../components/snackbar';
import Searchbar from './Searchbar';

const styles = {
  logo: { mr: 5 },
  iconButton: { mr: 1, color: 'text.primary' },
  stack: { xs: 0.5, sm: 1.5 },
  toolbar: {
    height: 1,
    px: { lg: 5 },
  },
};

const HeaderContent = memo(({ isDesktop, onOpenNav }: any) => (
  <>
    {isDesktop && (
      <>
        <Logo sx={styles.logo} />
        <NavSectionHorizontal data={navConfig} />
      </>
    )}

    {!isDesktop && (
      <IconButton onClick={onOpenNav} sx={styles.iconButton}>
        <Iconify icon="eva:menu-2-fill" />
      </IconButton>
    )}

    <Box sx={{ ml: 2 }}>
      <Searchbar />
    </Box>

    <Stack
      flexGrow={1}
      direction="row"
      alignItems="center"
      justifyContent="flex-end"
      spacing={styles.stack}
    >
      <ConnectButton />
    </Stack>
  </>
));

const Header = ({ onOpenNav }: any) => {
  const theme = useTheme();
  const isDesktop = useResponsive('up', 'sm');
  const [snackbarKey, setSnackbarKey]: any = useState(null);
  const { text, variant } = useSelector(({ snackbar }: any) => snackbar);
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const styleAppbar = useCallback(() => {
    return {
      boxShadow: 'none',
      height: HEADER.H_MOBILE,
      zIndex: theme.zIndex.appBar + 1,
      ...bgBlur({
        color: theme.palette.background.default,
      }),
      transition: theme.transitions.create(['height'], {
        duration: theme.transitions.duration.shorter,
      }),
      ...(isDesktop && {
        width: 1,
        bgcolor: 'background.default',
        height: HEADER.H_DASHBOARD_DESKTOP_OFFSET,
        borderBottom: `solid 1px ${theme.palette.divider}`,
      }),
    };
  }, [theme, isDesktop]);

  useEffect(() => {
    if (text && !snackbarKey) {
      setSnackbarKey(enqueueSnackbar(text, { variant, persist: true }));
    }

    if (!text && snackbarKey) {
      closeSnackbar(snackbarKey);
      setSnackbarKey(null);
    }
  }, [snackbarKey, setSnackbarKey, closeSnackbar, enqueueSnackbar, text, variant]);

  return (
    <AppBar sx={styleAppbar()}>
      <Toolbar sx={styles.toolbar}>
        <HeaderContent isDesktop={isDesktop} onOpenNav={onOpenNav} />
      </Toolbar>
    </AppBar>
  );
};

export default memo(Header);
