import { memo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Stack, Typography } from '@mui/material';
import { BigNumber } from 'bignumber.js';
import { setItemPrice } from '../../redux/slices/collectionItem';
import MarketplaceIcons from './MarketplaceIcons';

const CollectionItemDetailsHeader = ({
  id,
  collectionName,
  collectionAddress,
  name,
  userIsOwner,
  owner,
}: any) => {
  const { price } = useSelector(({ collectionItem }: any) => collectionItem);
  const dispatch = useDispatch();
  const truncatedAddress = `${owner.slice(0, 6)}...${owner.slice(owner.length - 6)}`;
  const formattedPrice = !price ? '0.00' : new BigNumber(price).dividedBy(1e18).toFixed(2);

  useEffect(() => {
    if (!price) {
      (async () => {
        const response = await fetch(
          `${
            process.env.REACT_APP_BACKEND_API || 'http://localhost:3001'
          }/listings/1/${collectionAddress}/${id}`
        );
        const { orders } = await response.json();
        const [latestOrder] = orders || [];
        const latestPrice = new BigNumber(latestOrder ? latestOrder.current_price : 0).toFixed(0);

        dispatch(setItemPrice(latestPrice));
      })();
    }
  }, [price, collectionAddress, dispatch, id]);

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
        opensea={!!price}
        id={id}
        collectionAddress={collectionAddress}
      />
      <Stack direction="row" alignItems="center" spacing={0.5}>
        <Typography variant="h5">Price: {formattedPrice} ETH</Typography>
      </Stack>
    </Stack>
  );
};

export default memo(CollectionItemDetailsHeader);
