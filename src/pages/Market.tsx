import { memo, useState, useEffect } from 'react';
import { Container } from '@mui/material';
import { useContractRead, useContractEvent } from 'wagmi';
import LoadingScreen from 'src/components/loading-screen/LoadingScreen';
import { rumasFrontPage, rumasFrontPageReader } from '../contracts/constants';
import { decodeAllListings, formatListingPrices, fetchAttributes } from '../contracts/utils';
import {
  listEventConfig,
  editEventConfig,
  cancelEventConfig,
  buyEventConfig,
} from '../contracts/frontPage';
import { allListingsConfig } from '../contracts/frontPageReader';
import MarketItems from './market/MarketItems';
import Toolbar from './market/Toolbar';

const Market = () => {
  const [attributes, setAttributes] = useState({});
  const {
    data: listingsData,
    refetch,
    isLoading,
  }: any = useContractRead(allListingsConfig(rumasFrontPageReader));
  const decodedListingsData: { id: bigint; price: bigint; seller: `0x${string}` }[] | undefined =
    listingsData ? decodeAllListings(listingsData.data) : [];
  const listedPrices: { [key: number]: `${number}` } =
    decodedListingsData && formatListingPrices(decodedListingsData);
  const listedIds: number[] = Object.keys(listedPrices).map((id: string) => parseInt(id, 10));
  const loadingAttributes = listedIds.length && !Object.keys(attributes).length;
  const eventHandler = () => refetch();

  useEffect(() => {
    if (listedIds.length && !Object.keys(attributes).length) {
      (async () => {
        const res = await fetchAttributes(listedIds);

        setAttributes(res);
      })();
    }
  }, [listedIds, attributes]);

  useContractEvent(listEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(editEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(cancelEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(buyEventConfig(rumasFrontPage, eventHandler));

  return (
    <Container maxWidth={false}>
      {isLoading || loadingAttributes ? (
        <LoadingScreen />
      ) : (
        <>
          <Toolbar />
          <MarketItems listedIds={listedIds} listedPrices={listedPrices} attributes={attributes} />
        </>
      )}
    </Container>
  );
};

export default memo(Market);
