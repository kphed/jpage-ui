import { memo } from 'react';
import { Button } from '@mui/material';

const CancelButton = ({ connected, id }: any) => {
  return (
    <Button fullWidth size="large" type="submit" variant="contained" disabled={!connected} onClick={() => null}>
      Cancel
    </Button>
  );
};

export default memo(CancelButton);
