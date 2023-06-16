import { memo } from 'react';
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

const Connected = ({ ownedIds, listedPrices }: any) =>
  ownedIds ? (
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

const LoadedProfileItems = ({ accountAddress, allOwnedIds, listedPrices }: any) =>
  accountAddress ? (
    <Connected ownedIds={allOwnedIds} listedPrices={listedPrices} />
  ) : (
    <NotConnected />
  );

const ProfileItems = ({ accountAddress }: any) => {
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
    />
  );
};

export default memo(ProfileItems);
