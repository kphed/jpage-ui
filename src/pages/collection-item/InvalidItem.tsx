import { memo } from 'react';
import { Stack, Typography, Grid } from '@mui/material';
import Image from '../../components/Image';

const styles = {
  stack: {
    p: (theme: any) => ({
      md: theme.spacing(0, 5, 0, 2),
    }),
  },
  collectionTypography: { color: '#2065d1' },
};

const InvalidItem = () => (
  <Grid container spacing={3}>
    <Grid item xs={12} md={6} lg={7}>
      <Image alt="Invalid collection/token ID" src="/assets/invalid_item.png" ratio="1/1" />
    </Grid>
    <Grid item xs={12} md={6} lg={5}>
      <Stack spacing={3} sx={styles.stack}>
        <Stack spacing={2}>
          <Stack>
            <Typography variant="overline" component="div" sx={styles.collectionTypography}>
              Invalid
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Grid>
  </Grid>
);

export default memo(InvalidItem);
