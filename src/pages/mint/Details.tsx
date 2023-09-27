import { memo } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Typography, Link } from '@mui/material';

const styles = {
  detailsTypography: { color: 'text.secondary' },
};

const Details = () => (
  <>
    <Typography variant="overline" sx={styles.detailsTypography}>
      JPAGE, THE NFT SCALING SOLUTION
    </Typography>
    <Typography paragraph>
      {`Rumas is more than just our official NFT collection, it's also the first to use J.Page
      Overlay: contracts which mint ERC-721 mirrored and secured tokens to achieve gas cost savings
      of up to 80%.`}
    </Typography>
    <Typography paragraph>
      NOTE: J.Page Overlay has been renamed to WERC721 (Wrapped ERC721). You can learn more {' '}
      <Link
        component={RouterLink}
        to="https://docs.j.page/werc721"
        target="_blank"
        rel="noopener noreferrer"
        sx={{ display: 'contents' }}
      >
        here
      </Link>.
    </Typography>
    <Typography paragraph>
      Witness the future, today, by minting and/or trading Rumas via our NFT marketplace on June 16
      and be a part of our production launch!
    </Typography>
  </>
);

export default memo(Details);
