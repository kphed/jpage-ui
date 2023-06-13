import { memo } from 'react';
import { useContractRead } from 'wagmi';
import { Box, Typography } from '@mui/material';
import ProfileItemsGrid from './ProfileItemsGrid';
import ProfileItem from './ProfileItem';
import { makeOwnedIdsConfig, idsBufferParser } from './data/contracts';

const ProfileItems = ({ accountAddress }: any) => {
  const { data: ownedIdsData }: any = useContractRead(makeOwnedIdsConfig(accountAddress));
  const ownedIds = ownedIdsData ? idsBufferParser(ownedIdsData.data) : [];

  return ownedIds ? (
    <ProfileItemsGrid items={ownedIds}>
      {({ columnIndex, rowIndex, style, data }: any) => {
        const productRow = data[rowIndex];
        const product = productRow && productRow[columnIndex];

        return (
          <div style={{ ...style, padding: 12 }}>
            {product ? (
              <ProfileItem
                id={product}
                name={`J.Page Rumas #${product}`}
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
};

export default memo(ProfileItems);
