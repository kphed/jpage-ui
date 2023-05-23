import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Stack, Divider, Typography } from '@mui/material';
import Header from './Header';
import Attributes from './Attributes';
import Buttons from './buttons';

const MintDetails = ({ id, description, attributes }: any) => {
  const { address }: any = useAccount();

  return (
    <Stack
      spacing={3}
      sx={{
        p: (theme) => ({
          md: theme.spacing(0, 5, 0, 2),
        }),
      }}
    >
      <Header id={id} collectionName="Rumas" collectionAddress="0x" name="Ruma #0" />
      <Buttons address={address} collectionAddress="0x" />
      <Divider sx={{ borderStyle: 'dashed' }} />
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        DESCRIPTION
      </Typography>
      <Typography paragraph>{description || 'N/A'}</Typography>
      <Divider sx={{ borderStyle: 'dashed' }} />
      <Attributes attributes={[]} />
    </Stack>
  );
};

export default memo(MintDetails);
