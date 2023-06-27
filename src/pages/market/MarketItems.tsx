import { memo } from 'react';
import Items from '../../components/items';
import NoListings from './NoListings';

const MarketItems = ({
  listedIds,
  listedPrices,
  attributes,
}: {
  listedIds: number[];
  listedPrices: { [key: number]: `${number}` };
  attributes: {
    [key: number]: { trait_type: string; value: string }[];
  };
}) => {
  return listedIds.length ? (
    <Items ids={listedIds} prices={listedPrices} attributes={attributes} />
  ) : (
    <NoListings />
  );
};

export default memo(MarketItems);
