import { memo, useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Container } from '@mui/material';
import { useAccount, useContractRead, useContractEvent } from 'wagmi';
import { views } from '../redux/slices/market';
import LoadingScreen from '../components/loading-screen/LoadingScreen';
import { rumasFrontPage, rumasFrontPageReader } from '../contracts/constants';
import { decodeAllListings, formatListingPrices, fetchAttributes } from '../contracts/utils';
import {
  listEventConfig,
  editEventConfig,
  cancelEventConfig,
  buyEventConfig,
  batchListEventConfig,
  batchEditEventConfig,
  batchCancelEventConfig,
  batchBuyEventConfig,
} from '../contracts/frontPage';
import { allListingsConfig } from '../contracts/frontPageReader';
import Toolbar from './market/Toolbar';
import MarketItems from './market/MarketItems';
import ItemsTable from './market/ItemsTable';

const LoadedMarket = ({ listingIds, listingPrices, attributes, refetch }: any) => {
  const { address } = useAccount();
  const { view } = useSelector((state: any) => state.market);
  const connectedListView = address && view === views.LIST;

  return (
    <>
      {address ? <Toolbar address={address} refetch={refetch} /> : null}
      {connectedListView ? (
        <ItemsTable listingPrices={listingPrices} attributes={attributes} />
      ) : (
        <MarketItems
          listingIds={listingIds}
          listingPrices={listingPrices}
          attributes={attributes}
        />
      )}
    </>
  );
};

const Market = () => {
  const [attributes, setAttributes]: any = useState({});
  const {
    data: listingsData,
    refetch,
    isLoading,
  }: any = useContractRead(allListingsConfig(rumasFrontPageReader));
  const decodedListingsData: { id: bigint; price: bigint; seller: `0x${string}` }[] | undefined =
    listingsData ? decodeAllListings(listingsData.data) : [];
  const listingPrices: { [key: number]: `${number}` } =
    decodedListingsData && formatListingPrices(decodedListingsData);
  const listingIds: number[] = Object.keys(listingPrices).map((id: string) => parseInt(id, 10));
  const loadingAttributes = listingIds.length && !Object.keys(attributes).length;
  const eventHandler = () => refetch();

  useEffect(() => {
    const hasMismatchedIds = listingIds.length && !listingIds.every((id: any) => attributes[id]);

    if (listingIds.length && hasMismatchedIds) {
      (async () => {
        const res = await fetchAttributes(listingIds);

        setAttributes(res);
      })();
    }
  }, [listingIds, attributes]);

  useContractEvent(listEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(editEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(cancelEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(buyEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(batchListEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(batchEditEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(batchCancelEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(batchBuyEventConfig(rumasFrontPage, eventHandler));

  return (
    <Container maxWidth={false}>
      {isLoading || loadingAttributes ? (
        <LoadingScreen />
      ) : (
        <LoadedMarket
          listingIds={listingIds}
          listingPrices={listingPrices}
          attributes={attributes}
          refetch={refetch}
        />
      )}
    </Container>
  );
};

export default memo(Market);
