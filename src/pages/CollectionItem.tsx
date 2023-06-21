import { memo } from 'react';
import { useParams } from 'react-router-dom';
import { useContractRead } from 'wagmi';
import { Container } from '@mui/material';
import { rumasFrontPage } from '../contracts/constants';
import { nextIdConfig } from '../contracts/frontPage';
import Item from './Item';
import InvalidItem from './Item/InvalidItem';
import LoadingScreen from '../components/loading-screen';

const unrevealedAttributes = [
  {
    trait_type: 'Color',
    value: 'Unrevealed',
  },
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
  return (
    collectionAddress === '0x' || collectionAddress.toLowerCase() === rumasFrontPage.toLowerCase()
  );
};

const CollectionItem = () => {
  const { collectionAddress = '0x', tokenId = '0' } = useParams();
  const { data: nextId, isLoading }: any = useContractRead(nextIdConfig(rumasFrontPage));
  const parsedTokenId = parseInt(tokenId, 10);
  const _isValidCollection = isValidCollection(collectionAddress);
  const _isValidToken = parsedTokenId && BigInt(parsedTokenId) < nextId;
  const isValid = _isValidCollection && _isValidToken;

  return isLoading ? (
    <LoadingScreen />
  ) : (
    <Container maxWidth={false} style={styles.container}>
      {isValid ? (
        <Item
          name="J.Page Rumas"
          id={parsedTokenId}
          image="/assets/mint/unrevealed.png"
          attributes={unrevealedAttributes}
        />
      ) : (
        <InvalidItem />
      )}
    </Container>
  );
};

export default memo(CollectionItem);
