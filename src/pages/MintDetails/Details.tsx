import { memo } from 'react';
import { Typography } from '@mui/material';
import { details1, details2, details4 } from './data/constants';

const styles = {
  detailsTypography: { color: 'text.secondary' },
};

const Details = () => (
  <>
    <Typography variant="overline" sx={styles.detailsTypography}>
      JPAGE, THE NFT SCALING SOLUTION
    </Typography>
    <Typography paragraph>{details1}</Typography>
    <Typography paragraph>{details2}</Typography>
    <Typography paragraph style={{ fontStyle: 'italic' }}>
      *Benchmarked against <span style={{ textDecoration: 'underline' }}>actual</span> ERC721
      implementations (e.g. ERC721A).
    </Typography>
    <Typography paragraph>{details4}</Typography>
  </>
);

export default memo(Details);
