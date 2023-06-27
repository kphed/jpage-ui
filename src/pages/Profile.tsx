import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Container } from '@mui/material';
import ProfileItems from './ProfileItems';
import NotConnected from './ProfileItems/NotConnected';
import ViewToggler from './ProfileItems/ViewToggler';

const Profile = () => {
  const { address } = useAccount();

  return (
    <Container maxWidth={false}>
      <ViewToggler />
      {address ? <ProfileItems address={address} /> : <NotConnected />}
    </Container>
  );
};

export default memo(Profile);
