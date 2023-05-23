import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Stack, Typography } from '@mui/material';
import { BigNumber } from 'bignumber.js';

const Header = ({ id, collectionName, collectionAddress, name }: any) => {
  const price = 0;
  const formattedPrice = !price ? '0.00' : new BigNumber(price).dividedBy(1e18).toFixed(2);

  return (
    <Stack spacing={2}>
      <Stack>
        <Link to={`/collections/${collectionAddress}`} style={{ textDecoration: 'none' }}>
          <Typography variant="overline" component="div" sx={{ color: '#2065d1' }}>
            {collectionName ? collectionName.toUpperCase() : ''}
          </Typography>
        </Link>
        <Typography variant="h3">{name || `#${id}`}</Typography>
      </Stack>
      <Stack direction="row" alignItems="center" spacing={0.5}>
        <Typography variant="h5">Price: {formattedPrice} ETH</Typography>
      </Stack>
    </Stack>
  );
};

export default memo(Header);
