import { memo, useState, useEffect, useCallback } from 'react';
import { useTheme } from '@mui/material/styles';
import { Stack, AppBar, Toolbar, IconButton, Box, Typography } from '@mui/material';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useSelector, useDispatch } from 'react-redux';
import { clearSnackbar } from 'src/redux/slices/snackbar';
import { bgBlur } from '../cssStyles';
import useResponsive from '../hooks/useResponsive';
import { HEADER } from '../config-global';
import Logo from '../components/logo';
import Iconify from '../components/Iconify';
import { useSnackbar } from '../components/snackbar';
import { NavSectionHorizontal } from '../components/nav-section';
import navConfig from './config-navigation';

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
    <Stack
      flexGrow={1}
      direction="row"
      alignItems="center"
      justifyContent="flex-end"
      spacing={styles.stack}
    >
      <ConnectButton chainStatus="none" />
    </Stack>
  </>
));

const Header = ({ onOpenNav }: any) => {
  const theme = useTheme();
  const isDesktop = useResponsive('up', 'sm');
  const [snackbarKey, setSnackbarKey]: any = useState(null);
  const [cachedSnackbar, setCachedSnackbar]: any = useState('');
  const { text, variant, externalLink, externalLinkText } = useSelector(
    ({ snackbar }: any) => snackbar
  );
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const dispatch = useDispatch();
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
    const snackbar = JSON.stringify({ text, variant });

    // If the snackbar text has been cleared, the intent is to close the snackbar
    if (!text) {
      closeSnackbar(snackbarKey);
      setCachedSnackbar('');
      setSnackbarKey(null);
    }

    // If the snackbar text is present and the snackbar has changed, update the snackbar
    if (text && snackbar !== cachedSnackbar) {
      closeSnackbar(snackbarKey);
      setCachedSnackbar(snackbar);
      setSnackbarKey(
        enqueueSnackbar(text, {
          variant,
          persist: true,
          ...(externalLink
            ? {
                action: () => {
                  return (
                    <Stack direction="row" spacing={0.5}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <Typography variant="subtitle2">{externalLinkText}</Typography>
                      </Box>
                      <IconButton
                        onClick={() => {
                          window.open(externalLink, '_blank');

                          dispatch(clearSnackbar());
                        }}
                      >
                        <Iconify icon="gg:external" />
                      </IconButton>
                      <IconButton onClick={() => dispatch(clearSnackbar())}>
                        <Iconify icon="eva:close-fill" />
                      </IconButton>
                    </Stack>
                  );
                },
              }
            : {}),
        })
      );
    }
  }, [
    snackbarKey,
    setSnackbarKey,
    closeSnackbar,
    enqueueSnackbar,
    text,
    variant,
    externalLink,
    externalLinkText,
    cachedSnackbar,
    setCachedSnackbar,
    dispatch,
  ]);

  return (
    <AppBar sx={styleAppbar()}>
      <Toolbar sx={styles.toolbar}>
        <HeaderContent isDesktop={isDesktop} onOpenNav={onOpenNav} />
      </Toolbar>
    </AppBar>
  );
};

export default memo(Header);
