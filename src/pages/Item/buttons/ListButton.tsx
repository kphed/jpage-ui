import { memo } from 'react';
import { Button } from '@mui/material';

const ListButton = ({ connected, id }: any) => {
  return (
    <Button
      fullWidth
      size="large"
      type="submit"
      variant="contained"
      disabled={!connected}
      onClick={() => null}
    >
      List
    </Button>
  );
};

export default memo(ListButton);
