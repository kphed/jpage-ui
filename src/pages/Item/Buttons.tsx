import { memo } from 'react';
import { Stack } from '@mui/material';
import ListButton from './buttons/ListButton';
import EditButton from './buttons/EditButton';
import CancelButton from './buttons/CancelButton';
import RedeemButton from './buttons/RedeemButton';
import DepositButton from './buttons/DepositButton';

const UnlistedButtons = () => (
  <Stack direction="row" spacing={2}>
    <ListButton />
    <RedeemButton />
  </Stack>
);

const ListedButtons = () => (
  <Stack direction="row" spacing={2}>
    <EditButton />
    <CancelButton />
  </Stack>
);

const UnredeemedButtons = ({ isListed }: any) =>
  isListed ? <ListedButtons /> : <UnlistedButtons />;

const Buttons = ({ isRedeemed, isListed }: any) =>
  isRedeemed ? <DepositButton /> : <UnredeemedButtons isListed={isListed} />;

export default memo(Buttons);
