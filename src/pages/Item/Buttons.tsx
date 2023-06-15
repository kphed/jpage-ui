import { memo } from 'react';
import { Stack, Button } from '@mui/material';

const UnlistedButtons = () => {
  return (
    <Stack direction="row" spacing={2}>
      <Button fullWidth size="large" type="submit" variant="contained" onClick={() => null}>
        List
      </Button>
      <Button fullWidth size="large" type="submit" variant="contained" onClick={() => null}>
        Redeem
      </Button>
    </Stack>
  );
};

const ListedButtons = () => {
  return (
    <Stack direction="row" spacing={2}>
      <Button fullWidth size="large" type="submit" variant="contained" onClick={() => null}>
        Edit
      </Button>
      <Button fullWidth size="large" type="submit" variant="contained" onClick={() => null}>
        Cancel
      </Button>
    </Stack>
  );
};

const UnredeemedButtons = ({ isListed }: any) => {
  return isListed ? <ListedButtons /> : <UnlistedButtons />;
};

const Buttons = ({ isRedeemed, isListed }: any) => {
  return isRedeemed ? (
    <Button fullWidth size="large" type="submit" variant="contained" disabled>
      Deposit ERC-721 (Available Soon)
    </Button>
  ) : (
    <UnredeemedButtons isListed={isListed} />
  );
};

export default memo(Buttons);
