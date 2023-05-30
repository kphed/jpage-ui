import { memo } from 'react';
import { Typography } from '@mui/material';
import { description1, description2 } from './data/constants';

const styles = {
  descriptionTypography: { color: 'text.secondary' },
};

const Description = () => (
  <>
    <Typography variant="overline" sx={styles.descriptionTypography}>
      DESCRIPTION
    </Typography>
    <Typography paragraph>{description1}</Typography>
    <Typography paragraph>{description2}</Typography>
  </>
);

export default memo(Description);
