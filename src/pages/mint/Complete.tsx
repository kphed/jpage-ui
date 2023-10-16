import { memo } from 'react';
import { Typography } from '@mui/material';

const styles = {
  descriptionTypography: { color: 'text.secondary' },
};

const Complete = () => (
  <>
    <Typography variant="overline" sx={styles.descriptionTypography}>
      THE{' '}
      <span
        style={{
          textDecoration: 'line-through',
        }}
      >
        END
      </span>{' '}
      BEGINNING.
    </Typography>
    <Typography paragraph>
      Thank you to every single person who has supported us with your time and energy, to say that
      &quot;we&apos;re looking forward to building and growing alongside you in the coming
      years&quot; is an understatement.
    </Typography>
    <Typography paragraph>
      The Rumas NFT mint has now ended and any mints that occur after Ethereum mainnet block
      #18360406 will not be included in our token distribution. Please reach out to our Twitter
      account (@jpvge) if you have any questions.
    </Typography>
  </>
);

export default memo(Complete);
