import { memo } from 'react';
import { useParams } from 'react-router-dom';
import { Container } from '@mui/material';
import CollectionItems from './CollectionItems';
import collections from '../constants/collections';

const Collections = () => {
  const { collectionAddress } = useParams();

  return (
    <Container maxWidth={false}>
      <CollectionItems collectionAddress={collectionAddress || collections[0].address} />
    </Container>
  );
};

export default memo(Collections);
