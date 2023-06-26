import { useState, memo } from 'react';
import { useAccount } from 'wagmi';
import { Container, Box, Stack, Button } from '@mui/material';
import ProfileItems from './ProfileItems';
import NotConnected from './ProfileItems/NotConnected';
import Iconify from '../components/Iconify';

const styles = {
  activeButton: { backgroundColor: 'rgba(145, 158, 171,0.2)' },
  activeButtonIcon: { color: '#FFF' },
  inactiveButtonIcon: { color: '#919eab' },
};

const profileViewOptions = ['grid', 'list'];
const activeButtonProps: any = { color: 'inherit', variant: 'contained', sx: styles.activeButton };

const Profile = () => {
  const { address } = useAccount();
  const [profileView, setProfileView] = useState(profileViewOptions[0]);
  const isGridView = profileView === profileViewOptions[0];
  const isListView = profileView === profileViewOptions[1];

  return (
    <Container maxWidth={false}>
      <Box
        style={{ display: 'flex', height: '48px', paddingRight: '12px' }}
        justifyContent="flex-end"
        alignItems="center"
      >
        <Stack direction="row">
          <Button
            {...(isGridView ? activeButtonProps : {})}
            onClick={() => setProfileView(profileViewOptions[0])}
          >
            <Iconify
              icon="entypo:grid"
              width={24}
              sx={isGridView ? styles.activeButtonIcon : styles.inactiveButtonIcon}
            />
          </Button>
          <Button
            {...(profileView === profileViewOptions[1] ? activeButtonProps : {})}
            onClick={() => setProfileView(profileViewOptions[1])}
          >
            <Iconify
              icon="pepicons-pop:list"
              width={24}
              sx={isListView ? styles.activeButtonIcon : styles.inactiveButtonIcon}
            />
          </Button>
        </Stack>
      </Box>
      {address ? <ProfileItems address={address} /> : <NotConnected />}
    </Container>
  );
};

export default memo(Profile);
