import { Link as RouterLink } from 'react-router-dom';
import { Box, Card, Stack, Fab, Typography } from '@mui/material';
import Image from '../Image';
import Iconify from '../Iconify';

const Item = ({ id, name, image, collectionAddress }: any) => (
  <RouterLink to={`/collections/${collectionAddress}/${id}`} style={{ textDecoration: 'none' }}>
    <Card
      sx={{
        '&:hover': {
          boxShadow: 20,
        },
        '&:hover .add-cart-btn': {
          opacity: 1,
        },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          p: 1,
        }}
      >
        <Fab
          color="warning"
          size="medium"
          className="add-cart-btn"
          onClick={() => {}}
          sx={{
            right: 16,
            bottom: 16,
            zIndex: 9,
            opacity: 0,
            position: 'absolute',
            transition: (theme) =>
              theme.transitions.create('all', {
                easing: theme.transitions.easing.easeInOut,
                duration: theme.transitions.duration.shorter,
              }),
          }}
        >
          <Iconify icon="ic:round-add-shopping-cart" />
        </Fab>
        <Image alt={name} src={image} ratio="1/1" sx={{ borderRadius: 1.5 }} />
      </Box>
      <Stack spacing={2.5} sx={{ p: 3 }}>
        <Typography color="inherit" variant="subtitle2" noWrap>
          {name || `#${id}`}
        </Typography>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Stack direction="row" spacing={0.5} sx={{ typography: 'subtitle1' }} />
        </Stack>
      </Stack>
    </Card>
  </RouterLink>
);

export default Item;
