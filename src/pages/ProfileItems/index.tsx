import { memo } from 'react';
import { useContractRead } from 'wagmi';
import { Box, Typography } from '@mui/material';
import { makeOwnedIdsConfig, idsBufferParser } from './data/contracts';

const ProfileItems = ({ accountAddress }: any) => {
  const { data: ownedIdsData }: any = useContractRead(makeOwnedIdsConfig(accountAddress));
  const ownedIds = ownedIdsData ? idsBufferParser(ownedIdsData.data) : [];

  return ownedIds ? (
    <Box />
  ) : (
    <Box style={{ display: 'flex' }} justifyContent="center">
      <Typography align="center">The connected account does not have any J.Page Tokens.</Typography>
    </Box>
  );
};

export default memo(ProfileItems);
