import { memo } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Card, Stack, Fab, Typography } from '@mui/material';
import Image from '../Image';
import Iconify from '../Iconify';

const styles = {
  card: {
    '&:hover': {
      boxShadow: 20,
    },
    '&:hover .add-cart-btn': {
      opacity: 1,
    },
  },
  box: {
    position: 'relative',
    p: 1,
  },
  fab: {
    right: 16,
    bottom: 16,
    zIndex: 9,
    opacity: 0,
    position: 'absolute',
    transition: (theme: any) =>
      theme.transitions.create('all', {
        easing: theme.transitions.easing.easeInOut,
        duration: theme.transitions.duration.shorter,
      }),
  },
  imageBox: { p: '12px' },
  image: { borderRadius: 1.5 },
  stack: { p: 3, pb: 5 },
};

const CollectionItem = ({ id, name, image, collectionAddress }: any) => (
  <RouterLink to={`/collections/${collectionAddress}/${id}`} style={{ textDecoration: 'none' }}>
    <Card sx={styles.card}>
      <Box sx={styles.box}>
        <Fab
          color="warning"
          size="medium"
          className="add-cart-btn"
          sx={styles.fab}
        >
          <Iconify icon="ic:round-add-shopping-cart" />
        </Fab>
        <Box sx={styles.imageBox}>
          <Image alt={name} src={image} ratio="1/1" sx={styles.image} />
        </Box>
      </Box>
      <Stack sx={styles.stack}>
        <Typography color="inherit" variant="subtitle2" noWrap>
          {name || `#${id}`}
        </Typography>
      </Stack>
    </Card>
  </RouterLink>
);

export default memo(CollectionItem);
