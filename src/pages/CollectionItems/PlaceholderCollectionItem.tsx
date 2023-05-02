import { memo } from 'react';
import { Card, Stack, Skeleton } from '@mui/material';

const styles = {
  stack: { p: 3 },
  skeleton: { width: 0.5 },
  circular: { width: 16, height: 16 },
  text: { width: 40 },
};

const PlaceholderCollectionItem = () => (
  <Card>
    <Skeleton variant="rectangular" sx={{ paddingTop: '100%' }} />
    <Stack spacing={2} sx={styles.stack}>
      <Skeleton variant="text" sx={styles.skeleton} />
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack direction="row">
          <Skeleton variant="circular" sx={styles.circular} />
          <Skeleton variant="circular" sx={styles.circular} />
          <Skeleton variant="circular" sx={styles.circular} />
        </Stack>
        <Skeleton variant="text" sx={styles.text} />
      </Stack>
    </Stack>
  </Card>
);

export default memo(PlaceholderCollectionItem);
