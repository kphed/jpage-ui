import { memo } from 'react';
import { useParams } from 'react-router-dom';
import { Container } from '@mui/material';
import AccountItems from './AccountItems';
import collections from '../constants/collections';

const Account = () => {
  const { collectionAddress } = useParams();

  return (
    <Container maxWidth={false}>
      <AccountItems collectionAddress={collectionAddress || collections[0].address} />
    </Container>
  );
};

export default memo(Account);
