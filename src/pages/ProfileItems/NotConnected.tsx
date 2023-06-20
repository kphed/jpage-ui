import { memo } from 'react';
import { Box, Typography } from '@mui/material';

const styles = {
  box: { display: 'flex' },
};

const NotConnected = () => (
  <Box style={styles.box} justifyContent="center">
    <Typography align="center">Your account is not connected.</Typography>
  </Box>
);

export default memo(NotConnected);
