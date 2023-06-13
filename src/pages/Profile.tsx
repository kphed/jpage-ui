import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Container } from '@mui/material';
import ProfileItems from './ProfileItems';

const Profile = () => {
  const { address } = useAccount();

  return (
    <Container maxWidth={false}>
      <ProfileItems accountAddress={address} />
    </Container>
  );
};

export default memo(Profile);
