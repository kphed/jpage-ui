import { memo } from 'react';
import { Button } from '@mui/material';
import CustomConnectButton from './CustomConnectButton';

const Buttons = ({ address }: any) => {
  return !address ? (
    <CustomConnectButton />
  ) : (
    <Button fullWidth size="large" type="submit" variant="contained" disabled>
      Coming Soon
    </Button>
  );
};

export default memo(Buttons);
