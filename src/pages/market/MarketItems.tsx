import { memo } from 'react';
import Items from '../../components/items';
import NoListings from './NoListings';

const MarketItems = ({
  listingIds,
  listingPrices,
  attributes,
}: {
  listingIds: number[];
  listingPrices: { [key: number]: `${number}` };
  attributes: {
    [key: number]: { trait_type: string; value: string }[];
  };
}) => {
  return listingIds.length ? (
    <Items ids={listingIds} prices={listingPrices} attributes={attributes} />
  ) : (
    <NoListings />
  );
};

export default memo(MarketItems);
