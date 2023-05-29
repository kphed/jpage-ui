import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Container } from '@mui/material';
import AccountItems from './AccountItems';

const Account = () => {
  const { address } = useAccount();

  return (
    <Container maxWidth={false}>
      <AccountItems accountAddress={address} />
    </Container>
  );
};

export default memo(Account);
