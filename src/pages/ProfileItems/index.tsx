import { memo, useEffect, useState } from 'react';
import { useContractRead, useContractEvent } from 'wagmi';
import { formatUnits } from 'viem';
import { Box, Typography } from '@mui/material';
import LoadingScreen from 'src/components/loading-screen';
import ProfileItemsGrid from './ProfileItemsGrid';
import ProfileItemCard from './ProfileItemCard';
import { rumasFrontPage, rumasFrontPageReader } from '../../contracts/constants';
import { decodeListingsByAccount } from '../../contracts/utils';
import {
  mintEventConfig,
  batchMintEventConfig,
  listEventConfig,
  editEventConfig,
  cancelEventConfig,
  buyEventConfig,
} from '../../contracts/frontPage';
import { ownedIdsConfig, listingsByAccountConfig } from '../../contracts/frontPageReader';

const idsBufferParser = (ids: string) => {
  return ids
    .slice(2)
    .match(/.{1,64}/g)
    ?.map((id) => parseInt(id, 16));
};

const NotConnected = () => (
  <Box style={{ display: 'flex' }} justifyContent="center">
    <Typography align="center">Your account is not connected.</Typography>
  </Box>
);

const Connected = ({ ownedIds, listedPrices, revealedAttributes }: any) =>
  ownedIds && ownedIds.length ? (
    <ProfileItemsGrid items={ownedIds}>
      {({ columnIndex, rowIndex, style, data }: any) => {
        const idRow = data[rowIndex];
        const id = idRow && idRow[columnIndex];
        const price = listedPrices && listedPrices[id] ? listedPrices[id] : '0';

        return (
          <div style={{ ...style, padding: 12 }}>
            {id ? (
              <ProfileItemCard
                id={id}
                name="J.Page Rumas"
                image="/assets/mint/unrevealed.png"
                price={price}
                attributes={revealedAttributes[id]}
              />
            ) : null}
          </div>
        );
      }}
    </ProfileItemsGrid>
  ) : (
    <Box style={{ display: 'flex' }} justifyContent="center">
      <Typography align="center">The connected account does not have any J.Page Tokens.</Typography>
    </Box>
  );

const LoadedProfileItems = ({
  accountAddress,
  allOwnedIds,
  listedPrices,
  revealedAttributes,
}: any) =>
  accountAddress ? (
    <Connected
      ownedIds={allOwnedIds}
      listedPrices={listedPrices}
      revealedAttributes={revealedAttributes}
    />
  ) : (
    <NotConnected />
  );

const ProfileItems = ({ accountAddress }: any) => {
  const [revealedAttributes, setRevealedAttributes] = useState({});
  const {
    data: ownedIdsData,
    refetch: refetchOwnedIds,
    isLoading: ownedIdsIsLoading,
  }: any = useContractRead(ownedIdsConfig(rumasFrontPageReader, accountAddress));
  const {
    data: listingsData,
    refetch: refetchListings,
    isLoading: listingsIsLoading,
  }: any = useContractRead(listingsByAccountConfig(rumasFrontPageReader, accountAddress));
  const decodedListingsData: any =
    listingsData && listingsData.data !== '0x' ? decodeListingsByAccount(listingsData.data) : [];
  const ownedIds: any =
    accountAddress && ownedIdsData && ownedIdsData.data !== '0x'
      ? idsBufferParser(ownedIdsData.data)
      : [];
  const listedIds: any = decodedListingsData
    ? decodedListingsData.map(({ id }: { id: bigint }) => Number(id))
    : [];
  const listedPrices: any = decodedListingsData
    ? decodedListingsData.reduce(
        (acc: any, { id, price }: any) => ({
          ...acc,
          [id]: formatUnits(price, 18),
        }),
        {}
      )
    : {};
  const allOwnedIds = [...ownedIds, ...listedIds].sort();
  const eventHandler = () => {
    refetchOwnedIds();
    refetchListings();
  };

  useEffect(() => {
    const fetchAttributes = async () => {
      const allOwnedIdsReq = allOwnedIds.map((id) => id - 1).join(',');
      const response = await fetch(`https://egap.j.page/rumas/many/${allOwnedIdsReq}`);
      const data = await response.json();
      const formattedData = data
        ? data.reduce(
            (acc: any, { color, blessing, background, face, shell, hat }: any, index: any) => ({
              ...acc,
              [allOwnedIds[index]]: [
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

    if (allOwnedIds && allOwnedIds.length && !Object.keys(revealedAttributes).length) {
      (async function () {
        const res = await fetchAttributes();

        setRevealedAttributes(res);
      })();
    }
  }, [allOwnedIds, revealedAttributes]);

  useContractEvent(mintEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(batchMintEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(listEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(editEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(cancelEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(buyEventConfig(rumasFrontPage, eventHandler));

  return ownedIdsIsLoading || listingsIsLoading ? (
    <LoadingScreen />
  ) : (
    <LoadedProfileItems
      accountAddress={accountAddress}
      allOwnedIds={allOwnedIds}
      listedPrices={listedPrices}
      revealedAttributes={revealedAttributes}
    />
  );
};

export default memo(ProfileItems);
