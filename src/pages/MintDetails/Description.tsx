import { memo } from 'react';
import { Typography } from '@mui/material';

const styles = {
  descriptionTypography: { color: 'text.secondary' },
};

const Description = () => (
  <>
    <Typography variant="overline" sx={styles.descriptionTypography}>
      RUMAS, AN INVITATION TO NFT INNOVATION
    </Typography>
    <Typography paragraph>
      Dive into Rumas, a technicolor collection where each blessed talisman is an invitation to join
      our team on a journey to make NFTs more efficient, composable, and extensible. Acquire 1 or
      all 7 colors, and anticipate on-chain blessings when we launch on our production release on
      mainnet.
    </Typography>
  </>
);

export default memo(Description);
