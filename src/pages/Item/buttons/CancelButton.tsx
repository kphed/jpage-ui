import { memo } from 'react';
import { Button } from '@mui/material';

const CancelButton = () => {
  return (
    <Button fullWidth size="large" type="submit" variant="contained" onClick={() => null}>
      Cancel
    </Button>
  );
};

export default memo(CancelButton);
