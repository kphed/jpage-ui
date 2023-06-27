import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Container } from '@mui/material';
import ItemsGrid from './profile/ItemsGrid';
import NotConnected from './profile/NotConnected';
import ViewToggler from './profile/ViewToggler';

const Profile = () => {
  const { address } = useAccount();

  return (
    <Container maxWidth={false}>
      <ViewToggler />
      {address ? <ItemsGrid address={address} /> : <NotConnected />}
    </Container>
  );
};

export default memo(Profile);
