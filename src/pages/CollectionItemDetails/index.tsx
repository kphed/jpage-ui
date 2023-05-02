import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Stack, Divider, Typography, Button } from '@mui/material';
import CollectionItemDetailsHeader from './CollectionItemDetailsHeader';
import CollectionItemDetailsAttributes from './CollectionItemDetailsAttributes';

const CollectionItemDetails = ({
  id,
  collectionAddress,
  owner,
  collectionName,
  name,
  description,
  attributes,
}: any) => {
  const { address }: any = useAccount();
  const userIsOwner = address && owner ? address.toLowerCase() === owner.toLowerCase() : false;

  return (
    <Stack
      spacing={3}
      sx={{
        p: (theme) => ({
          md: theme.spacing(0, 5, 0, 2),
        }),
      }}
    >
      <CollectionItemDetailsHeader
        id={id}
        collectionName={collectionName}
        collectionAddress={collectionAddress}
        name={name}
        userIsOwner={userIsOwner}
        owner={owner}
      />
      {/* <Buttons
        id={id}
        owner={owner}
        collectionAddress={collectionAddress}
        userIsOwner={userIsOwner}
      /> */}
      <Button fullWidth size="large" type="submit" variant="contained" disabled>
        Coming Soon
      </Button>
      <Divider sx={{ borderStyle: 'dashed' }} />
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        DESCRIPTION
      </Typography>
      <Typography paragraph>{description || 'N/A'}</Typography>
      <Divider sx={{ borderStyle: 'dashed' }} />
      <CollectionItemDetailsAttributes attributes={attributes} />
    </Stack>
  );
};

export default memo(CollectionItemDetails);
