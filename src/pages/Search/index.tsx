import { useState } from 'react';
import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';
import { useNavigate } from 'react-router-dom';
import { Link, Typography, Autocomplete, InputAdornment } from '@mui/material';
import collections from '../../constants/collections';
import SearchNotFound from './SearchNotFound';
import CustomTextField from './CustomTextField';
import Image from '../Image';
import Iconify from '../Iconify';

const initialSearchResults = [...collections.slice(0, 10)];

const Search = () => {
  const navigate = useNavigate();
  const [searchProducts, setSearchProducts] = useState('');
  const [searchResults, setSearchResults]: any = useState(initialSearchResults);

  const handleChangeSearch = async (value: string) => {
    try {
      setSearchProducts(value);

      if (value) {
        const results: any = collections.filter(({ name }) => name.match(value));

        setSearchResults(results);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleGotoProduct = (address: string) => {
    navigate(`/collections/${address}`);
  };

  const handleKeyUp = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleGotoProduct(searchProducts);
    }
  };

  return (
    <Autocomplete
      size="small"
      autoHighlight
      popupIcon={null}
      options={searchResults}
      onInputChange={(_, value) => handleChangeSearch(value)}
      getOptionLabel={(product: any) => product.name}
      noOptionsText={<SearchNotFound query={searchProducts} />}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      onChange={(_, value) => {
        if (!value) {
          return setSearchResults(initialSearchResults);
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
        <CustomTextField
          {...params}
          width={280}
          placeholder="Search..."
          onKeyUp={handleKeyUp}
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

export default Search;
