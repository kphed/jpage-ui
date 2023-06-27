import { memo } from 'react';
import { useParams } from 'react-router-dom';
import { useContractRead } from 'wagmi';
import { Container } from '@mui/material';
import { rumasFrontPage } from '../contracts/constants';
import { nextIdConfig } from '../contracts/frontPage';
import Item from './collection-item/Item';
import InvalidItem from './collection-item/InvalidItem';

const styles = {
  container: { paddingBottom: '48px' },
};

// TODO: Replace with valid check
const isValidCollection = (collectionAddress: string | `0x${string}`) => {
  return (
    collectionAddress === '0x' || collectionAddress.toLowerCase() === rumasFrontPage.toLowerCase()
  );
};

const CollectionItem = () => {
  const { collectionAddress = '0x', tokenId = '0' } = useParams();
  const { data: nextId }: any = useContractRead(nextIdConfig(rumasFrontPage));
  const parsedTokenId = parseInt(tokenId, 10);
  const isValid =
    isValidCollection(collectionAddress) &&
    parsedTokenId &&
    !Number.isNaN(parsedTokenId) &&
    BigInt(parsedTokenId) < nextId;

  return (
    <Container maxWidth={false} style={styles.container}>
      {isValid ? <Item id={parsedTokenId} /> : <InvalidItem />}
    </Container>
  );
};

export default memo(CollectionItem);
