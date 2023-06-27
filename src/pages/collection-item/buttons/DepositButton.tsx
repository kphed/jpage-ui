import { memo } from 'react';
import { Button } from '@mui/material';

const DepositButton = () => {
  return (
    <Button fullWidth size="large" type="submit" variant="contained" disabled>
      Deposit ERC-721 (Available Soon)
    </Button>
  );
};

export default memo(DepositButton);
