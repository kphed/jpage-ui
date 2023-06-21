import { memo } from 'react';
import { Button } from '@mui/material';

const RedeemButton = ({ id }: any) => {
  return (
    <Button fullWidth size="large" type="submit" variant="contained" onClick={() => null}>
      Redeem
    </Button>
  );
};

export default memo(RedeemButton);
