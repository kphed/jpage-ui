import { memo } from 'react';
import { useSelector } from 'react-redux';
import { views } from '../../redux/slices/profile';
import Items from '../../components/items';
import NoTokens from './NoTokens';
import Toolbar from './Toolbar';
import ItemsTable from './ItemsTable';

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
}) => {
  const { view } = useSelector((state: any) => state.profile);

  return ownedIds.length ? (
    <>
      <Toolbar />
      {view === views.GRID ? (
        <Items ids={ownedIds} prices={listingPrices} attributes={attributes} />
      ) : (
        <ItemsTable attributes={attributes} listingPrices={listingPrices} />
      )}
    </>
  ) : (
    <NoTokens />
  );
};

export default memo(Connected);
