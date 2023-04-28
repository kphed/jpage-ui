import { useParams } from 'react-router-dom';
import { Container, Stack } from '@mui/material';
import { useSettingsContext } from '../components/settings';
import { ShopProductSearch } from '../sections/@dashboard/e-commerce/shop';
import ShopProductList from './ShopProductList';
import collections from '../constants/collections';

const CollectionItems = () => {
  const { collectionAddress } = useParams();
  const { themeStretch } = useSettingsContext();

  return (
    <Container maxWidth={themeStretch ? false : 'lg'}>
      <Stack
        spacing={2}
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ sm: 'center' }}
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <ShopProductSearch />
      </Stack>
      <ShopProductList collectionAddress={collectionAddress || collections[0].address} />
    </Container>
  );
};

export default CollectionItems;
