import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Container } from '@mui/material';
import ProfileItems from './ProfileItems';
import NotConnected from './ProfileItems/NotConnected';

const BatchProfile = () => {
  const { address } = useAccount();

  return (
    <Container maxWidth={false}>
      { address ? <ProfileItems address={address} /> : <NotConnected /> }
    </Container>
  );
};

export default memo(BatchProfile);
