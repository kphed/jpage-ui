import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Container } from '@mui/material';
import LoadingScreen from 'src/components/loading-screen';
import Connected from './profile/Connected';
import NotConnected from './profile/NotConnected';

const Profile = () => {
  const {
    address,
    isConnecting: addressIsConnected,
    isReconnecting: addressIsReconnecting,
  } = useAccount();
  const isLoading = addressIsConnected || addressIsReconnecting;

  return !address ? (
    <NotConnected />
  ) : (
    <Container maxWidth={false}>
      {isLoading ? <LoadingScreen /> : <Connected address={address} />}
    </Container>
  );
};

export default memo(Profile);
