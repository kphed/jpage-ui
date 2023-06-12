import { memo } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Typography, Link } from '@mui/material';
import { details1, details2 } from './data/constants';

const styles = {
  detailsTypography: { color: 'text.secondary' },
};

const Details = () => (
  <>
    <Typography variant="overline" sx={styles.detailsTypography}>
      JPAGE, THE NFT SCALING SOLUTION
    </Typography>
    <Typography paragraph>{details1}</Typography>
    <Typography paragraph>
      Our gas benchmarks can be viewed{' '}
      <Link
        component={RouterLink}
        to="https://docs.j.page/j.page-overlay-jpo/gas-benchmarks"
        target="_blank"
        rel="noopener noreferrer"
        sx={{ display: 'contents' }}
      >
        here
      </Link>{' '}
      (with more on the way) to see how JPO stacks up against the most popular and efficient ERC-721 implementations (e.g. ERC721A).
    </Typography>
    <Typography paragraph>{details2}</Typography>
  </>
);

export default memo(Details);
