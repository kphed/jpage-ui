import { memo, useState, useEffect } from 'react';
import { useContractRead } from 'wagmi';
import { useSelector } from 'react-redux';
import { rumasFrontPageReader } from '../../contracts/constants';
import {
  decodeListingsByAccount,
  idsBufferParser,
  formatListingPrices,
  fetchAttributes,
} from '../../contracts/utils';
import { ownedIdsConfig, listingsByAccountConfig } from '../../contracts/frontPageReader';
import LoadingScreen from '../../components/loading-screen/LoadingScreen';

import { views } from '../../redux/slices/profile';
import Items from '../../components/items';
import NoTokens from './NoTokens';
import Toolbar from './Toolbar';
import ItemsTable from './ItemsTable';

const LoadedConnected = ({ ownedIds, view, listingPrices, attributes, refetch }: any) =>
  ownedIds.length ? (
    <>
      <Toolbar refetch={refetch} />
      {view === views.GRID ? (
        <Items ids={ownedIds} prices={listingPrices} attributes={attributes} />
      ) : (
        <ItemsTable attributes={attributes} listingPrices={listingPrices} />
      )}
    </>
  ) : (
    <NoTokens />
  );

const Connected = ({ address }: { address: `0x${string}` }) => {
  const { view } = useSelector((state: any) => state.profile);
  const [attributes, setAttributes]: any = useState({});
  const {
    data: ownedIdsData,
    isLoading: ownedIdsIsLoading,
    refetch: refetchOwnedIds,
  }: any = useContractRead(ownedIdsConfig(rumasFrontPageReader, address));
  const {
    data: listingsData,
    isLoading: listingsIsLoading,
    refetch: refetchListings,
  }: any = useContractRead(listingsByAccountConfig(rumasFrontPageReader, address));
  const parsedOwnedIds: any = ownedIdsData ? idsBufferParser(ownedIdsData.data) : [];
  const decodedListingsData: any = listingsData ? decodeListingsByAccount(listingsData.data) : [];
  const listingPrices: any = decodedListingsData.length
    ? formatListingPrices(decodedListingsData)
    : {};
  const ownedIds = [...parsedOwnedIds, ...Object.keys(listingPrices)]
    .sort()
    .map((id) => parseInt(id, 10));
  const loadingAttributes = ownedIds.length && !Object.keys(attributes).length;
  const isLoading = ownedIdsIsLoading || listingsIsLoading || loadingAttributes;
  const refetch = () => {
    refetchOwnedIds();
    refetchListings();
  };

  useEffect(() => {
    // Check whether owned IDs and attributes are mismatched before (re)fetching
    const hasMismatchedIds = ownedIds.length && !ownedIds.every((id: any) => attributes[id]);

    if (ownedIds.length && hasMismatchedIds) {
      (async () => {
        setAttributes(await fetchAttributes(ownedIds));
      })();
    }
  }, [ownedIds, attributes]);

  return isLoading ? (
    <LoadingScreen />
  ) : (
    <LoadedConnected
      ownedIds={ownedIds}
      view={view}
      listingPrices={listingPrices}
      attributes={attributes}
      refetch={refetch}
    />
  );
};

export default memo(Connected);
