import { memo } from 'react';
import { useContractRead, useContractEvent } from 'wagmi';
import { Box, Typography } from '@mui/material';
import ProfileItemsGrid from './ProfileItemsGrid';
import ProfileItemCard from './ProfileItemCard';
import { mintEventConfig, batchMintEventConfig } from '../../contracts/frontPage';
import { rumasFrontPage, rumasFrontPageReader } from '../../contracts/constants';
import { ownedIdsConfig } from '../../contracts/frontPageReader';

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

const Connected = ({ ownedIds }: any) =>
  ownedIds ? (
    <ProfileItemsGrid items={ownedIds}>
      {({ columnIndex, rowIndex, style, data }: any) => {
        const productRow = data[rowIndex];
        const product = productRow && productRow[columnIndex];

        return (
          <div style={{ ...style, padding: 12 }}>
            {product ? (
              <ProfileItemCard
                id={product}
                name="J.Page Rumas"
                image="/assets/mint/unrevealed.png"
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

const ProfileItems = ({ accountAddress }: any) => {
  const { data: ownedIdsData, refetch }: any = useContractRead(
    ownedIdsConfig(rumasFrontPageReader, accountAddress)
  );
  const ownedIds = accountAddress && ownedIdsData ? idsBufferParser(ownedIdsData.data) : [];
  const onMintEvent = () => refetch();

  useContractEvent(mintEventConfig(rumasFrontPage, onMintEvent));
  useContractEvent(batchMintEventConfig(rumasFrontPage, onMintEvent));

  return accountAddress ? <Connected ownedIds={ownedIds} /> : <NotConnected />;
};

export default memo(ProfileItems);
