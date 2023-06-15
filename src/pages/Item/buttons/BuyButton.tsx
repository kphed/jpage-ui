import { memo } from 'react';
import { Button } from '@mui/material';

const BuyButton = ({ connected, id, isListed }: any) => {
  return (
    <Button
      fullWidth
      size="large"
      type="submit"
      variant="contained"
      disabled={!connected || !isListed}
      onClick={() => null}
    >
      Buy
    </Button>
  );
};

export default memo(BuyButton);
