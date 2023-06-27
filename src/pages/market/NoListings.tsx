import { memo } from 'react';
import { Box, Typography } from '@mui/material';

const NoListings = () => (
  <Box style={{ display: 'flex' }} justifyContent="center">
    <Typography align="center">There are no listed J.Page Tokens.</Typography>
  </Box>
);

export default memo(NoListings);
