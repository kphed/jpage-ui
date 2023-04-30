import { useParams } from 'react-router-dom';
import { Container, Stack } from '@mui/material';
import { useSettingsContext } from '../components/settings';
import Search from './Search';
import Items from './Items';
import collections from '../constants/collections';

const Collections = () => {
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
        <Search />
      </Stack>
      <Items collectionAddress={collectionAddress || collections[0].address} />
    </Container>
  );
};

export default Collections;
