import { memo } from 'react';
import Label from '../../components/label';

const styles = {
  mintDetails: { textTransform: 'uppercase', mt: 1 },
};

const ItemOwner = ({
  address,
  owner,
  isRedeemed,
}: {
  address: `0x${string}` | undefined;
  owner: `0x${string}`;
  isRedeemed: boolean;
}) => {
  const ownerIsConnected = owner === address;
  const ownedByText = `Owned By ${
    ownerIsConnected ? 'You' : `${owner.slice(0, 8)}...${owner.slice(36)}`
  }`;

  return (
    <Label variant="soft" color="success" sx={styles.mintDetails}>
      {isRedeemed ? 'Redeemed' : ownedByText}
    </Label>
  );
};

export default memo(ItemOwner);
