import { memo, useEffect, useState } from 'react';
import { useAccount, useContractRead } from 'wagmi';
import { Container } from '@mui/material';
import LoadingScreen from 'src/components/loading-screen';
import { rumasFrontPageReader } from '../contracts/constants';
import {
  decodeListingsByAccount,
  idsBufferParser,
  formatListingPrices,
  fetchAttributes,
} from '../contracts/utils';
import { ownedIdsConfig, listingsByAccountConfig } from '../contracts/frontPageReader';
import Connected from './profile/Connected';
import NotConnected from './profile/NotConnected';

const Profile = () => {
  const {
    address,
    isConnecting: addressIsConnected,
    isReconnecting: addressIsReconnecting,
    isDisconnected,
  } = useAccount();
  const [attributes, setAttributes] = useState({});
  const { data: ownedIdsData, isLoading: ownedIdsIsLoading }: any = useContractRead(
    ownedIdsConfig(rumasFrontPageReader, address)
  );
  const { data: listingsData, isLoading: listingsIsLoading }: any = useContractRead(
    listingsByAccountConfig(rumasFrontPageReader, address)
  );
  const parsedOwnedIds: any = ownedIdsData ? idsBufferParser(ownedIdsData.data) : [];
  const decodedListingsData: any = listingsData ? decodeListingsByAccount(listingsData.data) : [];
  const listingPrices: any = decodedListingsData.length
    ? formatListingPrices(decodedListingsData)
    : {};

  const ownedIds = [...parsedOwnedIds, ...Object.keys(listingPrices)]
    .sort()
    .map((id) => parseInt(id, 10));
  const loadingAttributes = ownedIds.length && !Object.keys(attributes).length;
  const isLoading =
    addressIsConnected ||
    addressIsReconnecting ||
    ownedIdsIsLoading ||
    listingsIsLoading ||
    loadingAttributes;

  useEffect(() => {
    if (ownedIds.length && !Object.keys(attributes).length) {
      (async () => {
        setAttributes(await fetchAttributes(ownedIds));
      })();
    }
  }, [ownedIds, attributes]);

  return isDisconnected ? (
    <NotConnected />
  ) : (
    <Container maxWidth={false}>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <Connected ownedIds={ownedIds} listingPrices={listingPrices} attributes={attributes} />
      )}
    </Container>
  );
};

export default memo(Profile);
