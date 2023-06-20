import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Container } from '@mui/material';
import ProfileItems from './ProfileItems';
import NotConnected from './ProfileItems/NotConnected';

const Profile = () => {
  const { address } = useAccount();

  return (
    <Container maxWidth={false}>
      { address ? <ProfileItems accountAddress={address} /> : <NotConnected /> }
    </Container>
  );
};

export default memo(Profile);
