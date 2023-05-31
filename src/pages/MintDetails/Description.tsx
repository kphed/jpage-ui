import { memo } from 'react';
import { Typography } from '@mui/material';
import { description } from './data/constants';

const styles = {
  descriptionTypography: { color: 'text.secondary' },
};

const Description = () => (
  <>
    <Typography variant="overline" sx={styles.descriptionTypography}>
      RUMAS, AN INVITATION TO NFT INNOVATION
    </Typography>
    <Typography paragraph>{description}</Typography>
  </>
);

export default memo(Description);
