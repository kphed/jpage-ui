import { memo } from 'react';
import { Stack } from '@mui/material';
import ListButton from './buttons/ListButton';
import EditButton from './buttons/EditButton';
import CancelButton from './buttons/CancelButton';
import DepositButton from './buttons/DepositButton';
import BuyButton from './buttons/BuyButton';

const UnlistedButtons = ({ id }: { id: number }) => <ListButton id={id} />;

const ListedButtons = ({ id }: { id: number }) => (
  <Stack spacing={2}>
    <EditButton id={id} />
    <CancelButton id={id} />
  </Stack>
);

const UnredeemedButtons = ({ id, isListed }: { id: number; isListed: boolean }) =>
  isListed ? <ListedButtons id={id} /> : <UnlistedButtons id={id} />;

const OwnerButtons = ({
  id,
  isRedeemed,
  isListed,
}: {
  id: number;
  isRedeemed: boolean;
  isListed: boolean;
}) => (isRedeemed ? <DepositButton /> : <UnredeemedButtons id={id} isListed={isListed} />);

const Buttons = ({
  id,
  connectedOwner,
  isRedeemed,
  isListed,
  listingPrice,
}: {
  id: number;
  connectedOwner: boolean;
  isRedeemed: boolean;
  isListed: boolean;
  listingPrice: string;
}) =>
  connectedOwner ? (
    <OwnerButtons id={id} isRedeemed={isRedeemed} isListed={isListed} />
  ) : (
    <BuyButton id={id} isListed={isListed} listingPrice={listingPrice} />
  );

export default memo(Buttons);
