import { memo, useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { Stack, Divider, Typography } from '@mui/material';
import CollectionItemDetailsHeader from './CollectionItemDetailsHeader';
import CollectionItemDetailsAttributes from './CollectionItemDetailsAttributes';
import Buttons from './buttons';

const CollectionItemDetails = ({
  id,
  collectionAddress,
  owner,
  collectionName,
  name,
  description,
  attributes,
}: any) => {
  const [contractExists, setContractExists]: any = useState(null);
  const { address }: any = useAccount();
  const userIsOwner = address && owner ? address.toLowerCase() === owner.toLowerCase() : false;

  useEffect(() => {
    if (contractExists === null) {
      (async () => {
        const data = await fetch(
          `${
            process.env.REACT_APP_BACKEND_API || 'http://localhost:3001'
          }/contracts/factory/1/${collectionAddress}`
        );
        const { address: pageAddress } = await data.json();

        setContractExists(pageAddress !== '0x0000000000000000000000000000000000000000');
      })();
    }
  }, [contractExists, setContractExists, collectionAddress]);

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
      <Buttons
        address={address}
        collectionAddress={collectionAddress}
        contractExists={contractExists}
      />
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
