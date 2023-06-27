import { memo } from 'react';
import { Box, Typography } from '@mui/material';

const styles = {
  noTokensBox: { display: 'flex' },
};

const NoTokens = () => (
  <Box style={styles.noTokensBox} justifyContent="center">
    <Typography align="center">The connected account does not have any J.Page Tokens.</Typography>
  </Box>
);

export default memo(NoTokens);
