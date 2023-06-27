import { memo } from 'react';
import Items from '../../components/items';
import NoTokens from './NoTokens';

const Connected = ({
  ownedIds,
  listingPrices,
  attributes,
}: {
  ownedIds: number[];
  listingPrices: { [key: number]: `${number}` };
  attributes: {
    [key: number]: { trait_type: string; value: string }[];
  };
}) =>
  ownedIds.length ? (
    <Items ids={ownedIds} prices={listingPrices} attributes={attributes} />
  ) : (
    <NoTokens />
  );

export default memo(Connected);
