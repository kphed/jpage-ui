import { memo } from 'react';
import { Stack } from '@mui/material';
import EditButton from './EditButton';
import CancelButton from './CancelButton';

const ListedButtons = ({ id }: { id: number }) => (
  <Stack spacing={2}>
    <EditButton id={id} />
    <CancelButton id={id} />
  </Stack>
);

export default memo(ListedButtons);
