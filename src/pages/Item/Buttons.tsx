import { memo } from 'react';
import { Stack } from '@mui/material';
import ListButton from './buttons/ListButton';
import EditButton from './buttons/EditButton';
import CancelButton from './buttons/CancelButton';
import RedeemButton from './buttons/RedeemButton';
import DepositButton from './buttons/DepositButton';
import BuyButton from './buttons/BuyButton';

const UnlistedButtons = ({ connected }: any) => (
  <Stack direction="row" spacing={2}>
    <ListButton connected={connected} />
    <RedeemButton connected={connected} />
  </Stack>
);

const ListedButtons = ({ connected }: any) => (
  <Stack direction="row" spacing={2}>
    <EditButton connected={connected} />
    <CancelButton connected={connected} />
  </Stack>
);

const UnredeemedButtons = ({ connected, isListed }: any) =>
  isListed ? <ListedButtons connected={connected} /> : <UnlistedButtons connected={connected} />;

const OwnerButtons = ({ connected, isRedeemed, isListed }: any) =>
  isRedeemed ? <DepositButton /> : <UnredeemedButtons connected={connected} isListed={isListed} />;

const Buttons = ({ connected, connectedOwner, isRedeemed, isListed }: any) =>
  connectedOwner ? (
    <OwnerButtons connected={connected} isRedeemed={isRedeemed} isListed={isListed} />
  ) : (
    <BuyButton connected={connected} />
  );

export default memo(Buttons);
