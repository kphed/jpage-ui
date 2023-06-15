import { memo } from 'react';
import { Button } from '@mui/material';

const RedeemButton = ({ connected, id }: any) => {
  return (
    <Button
      fullWidth
      size="large"
      type="submit"
      variant="contained"
      disabled={!connected}
      onClick={() => null}
    >
      Redeem
    </Button>
  );
};

export default memo(RedeemButton);
