import { memo } from 'react';
import { useContractRead, useContractEvent } from 'wagmi';
import { formatUnits } from 'viem';
import { Box, Typography } from '@mui/material';
import LoadingScreen from 'src/components/loading-screen/LoadingScreen';
import MarketItemsGrid from './MarketItemsGrid';
import MarketItemCard from './MarketItemCard';
import { rumasFrontPage, rumasFrontPageReader } from '../../contracts/constants';
import { decodeAllListings } from '../../contracts/utils';
import {
  listEventConfig,
  editEventConfig,
  cancelEventConfig,
  buyEventConfig,
} from '../../contracts/frontPage';
import { allListingsConfig } from '../../contracts/frontPageReader';

const MarketItemsListings = ({ listedIds, listedPrices }: any) =>
  listedIds ? (
    <MarketItemsGrid items={listedIds}>
      {({ columnIndex, rowIndex, style, data }: any) => {
        const idRow = data[rowIndex];
        const id = idRow && idRow[columnIndex];
        const price = listedPrices && listedPrices[id] ? listedPrices[id] : '0';

        return (
          <div style={{ ...style, padding: 12 }}>
            {id ? (
              <MarketItemCard
                id={id}
                name="J.Page Rumas"
                image="/assets/mint/unrevealed.png"
                price={price}
              />
            ) : null}
          </div>
        );
      }}
    </MarketItemsGrid>
  ) : (
    <Box style={{ display: 'flex' }} justifyContent="center">
      <Typography align="center">There are no listed J.Page Tokens.</Typography>
    </Box>
  );

const MarketItems = () => {
  const {
    data: listingsData,
    refetch,
    isLoading: listingsIsLoading,
  }: any = useContractRead(allListingsConfig(rumasFrontPageReader));
  const decodedListingsData: any =
    listingsData && listingsData.data !== '0x' ? decodeAllListings(listingsData.data) : [];
  const listedIds: any = decodedListingsData.length
    ? decodedListingsData.map(({ id }: { id: bigint }) => Number(id))
    : [];
  const listedPrices: any = decodedListingsData.length
    ? decodedListingsData.reduce(
        (acc: any, { id, price }: any) => ({
          ...acc,
          [id]: formatUnits(price, 18),
        }),
        {}
      )
    : {};
  const eventHandler = () => refetch();

  useContractEvent(listEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(editEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(cancelEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(buyEventConfig(rumasFrontPage, eventHandler));

  return listingsIsLoading ? (
    <LoadingScreen />
  ) : (
    <MarketItemsListings listedIds={listedIds} listedPrices={listedPrices} />
  );
};

export default memo(MarketItems);
