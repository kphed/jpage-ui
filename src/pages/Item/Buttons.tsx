import { memo } from 'react';
import { Stack } from '@mui/material';
import ListButton from './buttons/ListButton';
import EditButton from './buttons/EditButton';
import CancelButton from './buttons/CancelButton';
import DepositButton from './buttons/DepositButton';
import BuyButton from './buttons/BuyButton';

const UnlistedButtons = ({ id }: any) => <ListButton id={id} />;

const ListedButtons = ({ id }: any) => (
  <Stack spacing={2}>
    <EditButton id={id} />
    <CancelButton id={id} />
  </Stack>
);

const UnredeemedButtons = ({ id, isListed }: any) =>
  isListed ? <ListedButtons id={id} /> : <UnlistedButtons id={id} />;

const OwnerButtons = ({ id, isRedeemed, isListed }: any) =>
  isRedeemed ? <DepositButton /> : <UnredeemedButtons id={id} isListed={isListed} />;

const Buttons = ({ id, connectedOwner, isRedeemed, isListed, listingPrice }: any) =>
  connectedOwner ? (
    <OwnerButtons id={id} isRedeemed={isRedeemed} isListed={isListed} />
  ) : (
    <BuyButton id={id} isListed={isListed} listingPrice={listingPrice} />
  );

export default memo(Buttons);
