import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Stack, Typography } from '@mui/material';
import { BigNumber } from 'bignumber.js';
import MarketplaceIcons from './MarketplaceIcons';

const Header = ({ id, collectionName, collectionAddress, name, userIsOwner, owner }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const [price, setPrice] = useState(new BigNumber(0));
  const truncatedAddress = `${owner.slice(0, 6)}...${owner.slice(owner.length - 6)}`;
  const formattedPrice = price.isZero() ? '0.00' : price.dividedBy(1e18).toFixed(2);

  useEffect(() => {
    if (!isLoading && price.isZero()) {
      setIsLoading(true);

      (async () => {
        const response = await fetch(
          `${
            process.env.REACT_APP_BACKEND_API || 'http://localhost:3001'
          }/listings/1/${collectionAddress}/${id}`
        );
        const { orders } = await response.json();

        setPrice(new BigNumber(orders[0].current_price));
        setIsLoading(false);
      })();
    }
  }, [isLoading, price, setIsLoading, setPrice, collectionAddress, id]);

  return (
    <Stack spacing={2}>
      <Stack>
        <Link to={`/collections/${collectionAddress}`} style={{ textDecoration: 'none' }}>
          <Typography variant="overline" component="div" sx={{ color: '#2065d1' }}>
            {collectionName ? collectionName.toUpperCase() : ''}
          </Typography>
        </Link>
        <Typography variant="h3">{name || `#${id}`}</Typography>
        <Typography variant="caption" component="div" sx={{ color: 'text.secondary' }}>
          Owned by {userIsOwner ? 'you' : truncatedAddress}
        </Typography>
      </Stack>
      <MarketplaceIcons
        jpage={false}
        opensea={!price.isZero()}
        id={id}
        collectionAddress={collectionAddress}
      />
      <Stack direction="row" alignItems="center" spacing={0.5}>
        <Typography variant="h5">Price: {formattedPrice} ETH</Typography>
      </Stack>
    </Stack>
  );
};

export default Header;
