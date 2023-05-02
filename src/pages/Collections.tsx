import { memo } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Stack } from '@mui/material';
import CollectionSearch from './CollectionSearch';
import CollectionItems from './CollectionItems';
import collections from '../constants/collections';

const Collections = () => {
  const { collectionAddress } = useParams();

  return (
    <Container maxWidth={false}>
      <Stack
        spacing={2}
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ sm: 'center' }}
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <CollectionSearch />
      </Stack>
      <CollectionItems collectionAddress={collectionAddress || collections[0].address} />
    </Container>
  );
};

export default memo(Collections);
