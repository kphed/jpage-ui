import { memo } from 'react';
import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';
import { useNavigate } from 'react-router-dom';
import { Link, Typography, Autocomplete, InputAdornment } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { setQuery, setResults } from '../../redux/slices/collectionSearch';
import collections from '../../constants/collections';
import SearchNotFound from './CollectionNotFound';
import CollectionSearchInput from './CollectionSearchInput';
import Image from '../Image';
import Iconify from '../Iconify';

const CollectionSearch = () => {
  const navigate = useNavigate();
  const { query, results } = useSelector(({ collectionSearch }: any) => collectionSearch);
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

  const handleGotoProduct = (address: string) => navigate(`/collections/${address}`);

  return (
    <Autocomplete
      size="small"
      autoHighlight
      popupIcon={null}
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
      style={{
        paddingLeft: '12px',
      }}
      componentsProps={{
        popper: {
          sx: {
            width: `280px !important`,
          },
        },
        paper: {
          sx: {
            '& .MuiAutocomplete-option': {
              px: `8px !important`,
            },
          },
        },
      }}
      renderInput={(params) => (
        <CollectionSearchInput
          {...params}
          width={280}
          placeholder="Search..."
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" sx={{ ml: 1, color: 'text.disabled' }} />
              </InputAdornment>
            ),
          }}
        />
      )}
      renderOption={(props, product, { inputValue }) => {
        const { name, cover } = product;
        const matches = match(name, inputValue);
        const parts = parse(name, matches);

        return (
          <li {...props}>
            <Image
              alt={cover}
              src={cover}
              sx={{ width: 48, height: 48, borderRadius: 1, flexShrink: 0, mr: 1.5 }}
            />

            <Link underline="none">
              {parts.map((part, index) => (
                <Typography
                  key={index}
                  component="span"
                  variant="subtitle2"
                  color={part.highlight ? 'primary' : 'textPrimary'}
                >
                  {part.text}
                </Typography>
              ))}
            </Link>
          </li>
        );
      }}
    />
  );
};

export default memo(CollectionSearch);
