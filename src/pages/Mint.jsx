import { memo } from 'react';
import { Grid, Container } from '@mui/material';
import MintDetails from './MintDetails';
import Image from './Image';

const Mint = () => {
  return (
    <Container maxWidth={false} style={{ paddingBottom: '48px' }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={7}>
          <Image alt="product" src="/assets/mint/unrevealed.png" ratio="1/1" />
        </Grid>
        <Grid item xs={12} md={6} lg={5}>
          <MintDetails />
        </Grid>
      </Grid>
    </Container>
  );
};

export default memo(Mint);
