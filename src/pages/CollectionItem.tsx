import { memo } from 'react';
import { useParams } from 'react-router-dom';
import { useContractRead } from 'wagmi';
import { Container } from '@mui/material';
import { rumasFrontPage } from '../contracts/constants';
import { nextIdConfig } from '../contracts/frontPage';
import Item from './Item';

const unrevealedAttributes = [
  {
    trait_type: 'Blessing',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Background',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Face',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Glasses',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Hat',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Shell',
    value: 'Unrevealed',
  },
];

const styles = {
  container: { paddingBottom: '48px' },
};

// TODO: Replace with valid check
const isValidCollection = (collectionAddress: string | `0x${string}`) => {
  return collectionAddress.toLowerCase() === rumasFrontPage.toLowerCase();
};

const CollectionItem = () => {
  const { collectionAddress = '0x', tokenId = '0' } = useParams();
  const { data: nextId }: any = useContractRead(nextIdConfig(rumasFrontPage));
  const parsedTokenId = parseInt(tokenId, 10);
  const _isValidCollection = isValidCollection(collectionAddress);
  const _isValidToken = parsedTokenId && BigInt(parsedTokenId) < nextId;
  const isValid = _isValidCollection && _isValidToken;
  const name = _isValidCollection ? 'J.Page Rumas' : 'Invalid Collection';
  const id = _isValidToken ? `#${tokenId}` : 'Invalid Token ID';
  const image = isValid ? '/assets/mint/unrevealed.png' : '/assets/invalid_item.png';
  const attributes = isValid ? unrevealedAttributes : [];

  return (
    <Container maxWidth={false} style={styles.container}>
      <Item name={name} id={id} image={image} attributes={attributes} />
    </Container>
  );
};

export default memo(CollectionItem);
