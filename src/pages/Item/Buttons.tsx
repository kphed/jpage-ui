import { memo } from 'react';
import { Stack } from '@mui/material';
import ListButton from './buttons/ListButton';
import EditButton from './buttons/EditButton';
import CancelButton from './buttons/CancelButton';
import DepositButton from './buttons/DepositButton';
import BuyButton from './buttons/BuyButton';

const UnlistedButtons = ({ connected, id }: any) => <ListButton connected={connected} id={id} />;

const ListedButtons = ({ connected, id }: any) => (
  <Stack spacing={2}>
    <EditButton connected={connected} id={id} />
    <CancelButton connected={connected} id={id} />
  </Stack>
);

const UnredeemedButtons = ({ connected, id, isListed }: any) =>
  isListed ? (
    <ListedButtons connected={connected} id={id} />
  ) : (
    <UnlistedButtons connected={connected} id={id} />
  );

const OwnerButtons = ({ id, connected, isRedeemed, isListed }: any) =>
  isRedeemed ? (
    <DepositButton />
  ) : (
    <UnredeemedButtons connected={connected} id={id} isListed={isListed} />
  );

const Buttons = ({ id, connected, connectedOwner, isRedeemed, isListed, listingPrice }: any) =>
  connectedOwner ? (
    <OwnerButtons id={id} connected={connected} isRedeemed={isRedeemed} isListed={isListed} />
  ) : (
    <BuyButton connected={connected} id={id} isListed={isListed} listingPrice={listingPrice} />
  );

export default memo(Buttons);
