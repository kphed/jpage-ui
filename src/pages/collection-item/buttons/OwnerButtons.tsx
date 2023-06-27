import { memo } from 'react';
import DepositButton from './DepositButton';
import UnredeemedButtons from './UnredeemedButtons';

const OwnerButtons = ({
  id,
  isRedeemed,
  isListed,
}: {
  id: number;
  isRedeemed: boolean;
  isListed: boolean;
}) => (isRedeemed ? <DepositButton /> : <UnredeemedButtons id={id} isListed={isListed} />);

export default memo(OwnerButtons);
