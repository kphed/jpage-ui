import { memo } from 'react';
import { Box, Typography } from '@mui/material';

const NotConnected = () => (
  <Box style={{ display: 'flex' }} justifyContent="center">
    <Typography align="center">Your account is not connected.</Typography>
  </Box>
);

export default memo(NotConnected);
