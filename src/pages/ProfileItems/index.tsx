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

const ProfileItems = ({ accountAddress }: { accountAddress: `0x${string}` }) => {
  const [revealedAttributes, setRevealedAttributes] = useState({});
  const { data: ownedIdsData, isLoading: ownedIdsIsLoading }: any = useContractRead(
    ownedIdsConfig(rumasFrontPageReader, accountAddress)
  );
  const { data: listingsData, isLoading: listingsIsLoading }: any = useContractRead(
    listingsByAccountConfig(rumasFrontPageReader, accountAddress)
  );
  const parsedOwnedIds: any = ownedIdsData ? idsBufferParser(ownedIdsData.data) : [];
  const decodedListingsData: any = listingsData ? decodeListingsByAccount(listingsData.data) : [];
  const listingPrices: any = decodedListingsData && formatListingPrices(decodedListingsData);
  const ownedIds = [...parsedOwnedIds, ...Object.keys(listingPrices)].sort();
  const isLoading = ownedIdsIsLoading || listingsIsLoading;

  useEffect(() => {
    if (ownedIds && ownedIds.length && !Object.keys(revealedAttributes).length) {
      (async () => {
        setRevealedAttributes(await fetchAttributes(ownedIds));
      })();
    }
  }, [ownedIds, revealedAttributes]);

  return isLoading ? (
    <LoadingScreen />
  ) : (
    <Connected
      ownedIds={ownedIds}
      listingPrices={listingPrices}
      revealedAttributes={revealedAttributes}
    />
  );
};

export default memo(ProfileItems);
