import { memo } from 'react';
import { Button } from '@mui/material';

const ListButton = () => {
  return (
    <Button fullWidth size="large" type="submit" variant="contained" onClick={() => null}>
      List
    </Button>
  );
};

export default memo(ListButton);
