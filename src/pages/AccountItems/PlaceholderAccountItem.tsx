import { memo } from 'react';
import { Card, Stack, Skeleton } from '@mui/material';

const styles = {
  stack: { p: 3, paddingTop: '31px', paddingBottom: '31px' },
  skeleton: { width: 0.5 },
  circular: { width: 16, height: 16 },
  text: { width: 40 },
};

const PlaceholderAccountItem = () => (
  <Card>
    <Skeleton variant="rectangular" sx={{ paddingTop: '100%' }} />
    <Stack spacing={2} sx={styles.stack}>
      <Skeleton variant="text" sx={styles.skeleton} />
    </Stack>
  </Card>
);

export default memo(PlaceholderAccountItem);
