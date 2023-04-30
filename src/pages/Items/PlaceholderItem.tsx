import { Card, Stack, Skeleton } from '@mui/material';

const PlaceholderItem = ({ ...other }: any) => (
  <Card {...other}>
    <Skeleton variant="rectangular" sx={{ paddingTop: '100%' }} />
    <Stack spacing={2} sx={{ p: 3 }}>
      <Skeleton variant="text" sx={{ width: 0.5 }} />
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack direction="row">
          <Skeleton variant="circular" sx={{ width: 16, height: 16 }} />
          <Skeleton variant="circular" sx={{ width: 16, height: 16 }} />
          <Skeleton variant="circular" sx={{ width: 16, height: 16 }} />
        </Stack>
        <Skeleton variant="text" sx={{ width: 40 }} />
      </Stack>
    </Stack>
  </Card>
);

export default PlaceholderItem;
