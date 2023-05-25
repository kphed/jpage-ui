import { memo } from 'react';
import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { alpha, styled } from '@mui/material/styles';
import {
  Box,
  Slide,
  Popper,
  InputBase,
  PopperProps,
  Autocomplete,
  InputAdornment,
  ClickAwayListener,
  Stack,
} from '@mui/material';
import { setOpen, setClose, setQuery, setResults } from '../../redux/slices/collectionSearch';
import { bgBlur } from '../../utils/cssStyles';
import Iconify from '../../pages/Iconify';
import { IconButtonAnimate } from '../../components/animate';
import SearchNotFound from '../../components/search-not-found';
import collections from '../../constants/collections';
import Image from '../../pages/Image';

const APPBAR_MOBILE = 64;
const APPBAR_DESKTOP = 92;

const StyledSearchbar = styled('div')(({ theme }) => ({
  ...bgBlur({ color: theme.palette.background.default }),
  top: 0,
  left: 0,
  zIndex: 99,
  width: '100%',
  display: 'flex',
  position: 'absolute',
  alignItems: 'center',
  height: APPBAR_MOBILE,
  padding: theme.spacing(0, 3),
  boxShadow: theme.customShadows.z8,
  [theme.breakpoints.up('md')]: {
    height: APPBAR_DESKTOP,
    padding: theme.spacing(0, 5),
  },
}));

const StyledPopper = styled((props: PopperProps) => <Popper {...props} />)(({ theme }) => ({
  left: `8px !important`,
  top: `${APPBAR_MOBILE + 8}px !important`,
  width: 'calc(100% - 16px) !important',
  transform: 'none !important',
  [theme.breakpoints.up('md')]: {
    top: `${APPBAR_DESKTOP + 8}px !important`,
  },
  '& .MuiAutocomplete-paper': {
    padding: theme.spacing(1, 0),
  },
  '& .MuiListSubheader-root': {
    '&.MuiAutocomplete-groupLabel': {
      ...bgBlur({ color: theme.palette.background.neutral }),
      ...theme.typography.overline,
      top: 0,
      margin: 0,
      lineHeight: '48px',
      borderRadius: theme.shape.borderRadius,
    },
  },
  '& .MuiAutocomplete-listbox': {
    '& .MuiAutocomplete-option': {
      padding: theme.spacing(0.5, 2),
      margin: 0,
      display: 'block',
      borderBottomColor: theme.palette.divider,
      '&:last-of-type': {
        borderBottomColor: 'transparent',
      },
      '&:hover': {
        borderColor: theme.palette.primary.main,
        backgroundColor: alpha(theme.palette.primary.main, theme.palette.action.hoverOpacity),
      },
    },
  },
}));

const Searchbar = () => {
  const navigate = useNavigate();
  const { open, query, results } = useSelector(({ collectionSearch }: any) => collectionSearch);
  const dispatch = useDispatch();

  const handleChangeSearch = (value: string) => {
    dispatch(setQuery(value));

    if (value) {
      const _results: any = collections.filter(({ name }) => {
        const _name = name.toLowerCase();
        const _value = value.toLowerCase();

        return _name.match(_value);
      });

      dispatch(setResults(_results));
    }
  };

  const handleGotoProduct = (address: string) => {
    dispatch(setClose());

    navigate(`/collections/${address}`);
  };

  const handleOpen = () => {
    if (open) return;

    dispatch(setOpen());
  };

  const handleClose = () => {
    if (!open) return;

    dispatch(setClose());
  };

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <div>
        {!open && (
          <IconButtonAnimate onClick={handleOpen}>
            <Iconify icon="eva:search-fill" />
          </IconButtonAnimate>
        )}

        {open && (
          <Slide direction="down" in={open} mountOnEnter unmountOnExit>
            <StyledSearchbar>
              <Autocomplete
                sx={{ width: 1, height: 1 }}
                autoHighlight
                disablePortal
                disableClearable
                popupIcon={null}
                PopperComponent={StyledPopper}
                options={results}
                onInputChange={(_, value) => handleChangeSearch(value)}
                getOptionLabel={(product: any) => product.name}
                noOptionsText={<SearchNotFound query={query} />}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                onChange={(_, value) => {
                  if (!value) {
                    return null;
                  }

                  return handleGotoProduct(value.address);
                }}
                renderInput={(params) => (
                  <InputBase
                    {...params.InputProps}
                    inputProps={params.inputProps}
                    fullWidth
                    autoFocus
                    placeholder="Search for a collection"
                    startAdornment={
                      <InputAdornment position="start">
                        <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                      </InputAdornment>
                    }
                    sx={{ height: 1, typography: 'h6' }}
                  />
                )}
                renderOption={(props, product, { inputValue }) => {
                  const { name, cover } = product;
                  const matches = match(name, inputValue);
                  const parts = parse(name, matches);

                  return (
                    <Box
                      component="li"
                      {...props}
                      onClick={() => handleGotoProduct(product.address)}
                    >
                      <Stack
                        direction="row"
                        spacing={2}
                        sx={{ paddingTop: '16px', paddingBottom: '16px' }}
                      >
                        <div>
                          <Image
                            alt={cover}
                            src={cover}
                            sx={{ width: 48, height: 48, borderRadius: 1, flexShrink: 0, mr: 1.5 }}
                          />
                        </div>
                        <div>
                          {parts.map((part, index) => {
                            return (
                              <Box
                                key={index}
                                component="span"
                                sx={{
                                  fontSize: '32px',
                                  textTransform: 'capitalize',
                                  color: part.highlight ? 'primary.main' : 'text.primary',
                                }}
                              >
                                {part.text}
                              </Box>
                            );
                          })}
                        </div>
                      </Stack>
                    </Box>
                  );
                }}
              />
            </StyledSearchbar>
          </Slide>
        )}
      </div>
    </ClickAwayListener>
  );
};

export default memo(Searchbar);
