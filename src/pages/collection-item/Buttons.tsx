import { memo } from 'react';
import BuyButton from './buttons/BuyButton';
import OwnerButtons from './buttons/OwnerButtons';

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
