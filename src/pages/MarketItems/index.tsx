import { memo, useEffect, useState, useMemo } from 'react';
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

const MarketItemsListings = ({ listedIds, listedPrices, revealedAttributes }: any) =>
  listedIds && listedIds.length ? (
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
                attributes={revealedAttributes ? revealedAttributes[id] : []}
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
  const [revealedAttributes, setRevealedAttributes] = useState({});
  const {
    data: listingsData,
    refetch,
    isLoading: listingsIsLoading,
  }: any = useContractRead(allListingsConfig(rumasFrontPageReader));
  const decodedListingsData: any = useMemo(() => {
    return listingsData && listingsData.data !== '0x' ? decodeAllListings(listingsData.data) : [];
  }, [listingsData]);
  const listedIds: any = useMemo(() => {
    return decodedListingsData.length
      ? decodedListingsData.map(({ id }: { id: bigint }) => Number(id))
      : [];
  }, [decodedListingsData]);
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

  useEffect(() => {
    const fetchAttributes = async () => {
      const listedIdsReq = listedIds.map((id: number) => id - 1).join(',');
      const response = await fetch(`https://egap.j.page/rumas/many/${listedIdsReq}`);
      const data = await response.json();
      const formattedData = data
        ? data.reduce(
            (acc: any, { color, blessing, background, face, shell, hat }: any, index: any) => ({
              ...acc,
              [listedIds[index]]: [
                {
                  trait_type: 'Color',
                  value: color,
                },
                {
                  trait_type: 'Blessing',
                  value: blessing,
                },
                {
                  trait_type: 'Background',
                  value: background,
                },
                {
                  trait_type: 'Face',
                  value: face,
                },
                {
                  trait_type: 'Shell',
                  value: shell,
                },
                {
                  trait_type: 'Hat',
                  value: hat,
                },
              ],
            }),
            {}
          )
        : {};

      return formattedData;
    };

    if (listedIds && listedIds.length && !Object.keys(revealedAttributes).length) {
      (async function () {
        const res = await fetchAttributes();

        setRevealedAttributes(res);
      })();
    }
  }, [listedIds, revealedAttributes]);

  useContractEvent(listEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(editEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(cancelEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(buyEventConfig(rumasFrontPage, eventHandler));

  return listingsIsLoading ? (
    <LoadingScreen />
  ) : (
    <MarketItemsListings
      listedIds={listedIds}
      listedPrices={listedPrices}
      revealedAttributes={revealedAttributes}
    />
  );
};

export default memo(MarketItems);
