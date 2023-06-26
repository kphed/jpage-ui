import { memo, useEffect, useState } from 'react';
import { useContractRead } from 'wagmi';
import LoadingScreen from 'src/components/loading-screen';
import { rumasFrontPageReader } from '../../contracts/constants';
import {
  decodeListingsByAccount,
  idsBufferParser,
  formatListingPrices,
  fetchAttributes,
} from '../../contracts/utils';
import { ownedIdsConfig, listingsByAccountConfig } from '../../contracts/frontPageReader';
import Connected from './Connected';

const ProfileItems = ({ address }: { address: `0x${string}` }) => {
  const [attributes, setAttributes] = useState({});
  const { data: ownedIdsData, isLoading: ownedIdsIsLoading }: any = useContractRead(
    ownedIdsConfig(rumasFrontPageReader, address)
  );
  const { data: listingsData, isLoading: listingsIsLoading }: any = useContractRead(
    listingsByAccountConfig(rumasFrontPageReader, address)
  );
  const parsedOwnedIds: any = ownedIdsData ? idsBufferParser(ownedIdsData.data) : [];
  const decodedListingsData: any = listingsData ? decodeListingsByAccount(listingsData.data) : [];
  const listingPrices: any = decodedListingsData.length && formatListingPrices(decodedListingsData);
  const ownedIds = [...parsedOwnedIds, ...Object.keys(listingPrices)]
    .sort()
    .map((id) => parseInt(id, 10));
  const loadingAttributes = ownedIds.length && !Object.keys(attributes).length;
  const isLoading = ownedIdsIsLoading || listingsIsLoading || loadingAttributes;

  useEffect(() => {
    if (ownedIds.length && !Object.keys(attributes).length) {
      (async () => {
        setAttributes(await fetchAttributes(ownedIds));
      })();
    }
  }, [ownedIds, attributes]);

  return isLoading ? (
    <LoadingScreen />
  ) : (
    <Connected ownedIds={ownedIds} listingPrices={listingPrices} attributes={attributes} />
  );
};

export default memo(ProfileItems);
