import { memo } from 'react';
import { Container } from '@mui/material';
import MarketItems from './MarketItems';

const Market = () => (
  <Container maxWidth={false}>
    <MarketItems />
  </Container>
);

export default memo(Market);
