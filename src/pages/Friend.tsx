import { memo, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppBar, Toolbar, Grid, Container, Box, Typography } from '@mui/material';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import MintDetails from './mint/MintDetails';
import Image from '../components/Image';
import Header from './PlainHeader';
import Main from '../layouts/Main';
import LoadingScreen from '../components/loading-screen/LoadingScreen';

const BASE_API_URL = 'https://egap.j.page/friend';

const styles = {
  container: { paddingBottom: '48px' },
};

const NotFriend = () => (
  <Box style={{ display: 'flex' }} justifyContent="center">
    <Typography align="center">Could not find friend.</Typography>
  </Box>
);

const Friend = () => {
  const { username } = useParams();
  const [friend, setFriend]: any = useState({});
  const friendExists = Object.keys(friend).length !== 0;

  useEffect(() => {
    if (!friendExists) {
      (async () => {
        try {
          const data = await (await fetch(`${BASE_API_URL}/${username}`)).json();

          setFriend(JSON.parse(data));
        } catch (err) {
          console.log(err);
        }
      })();
    }
  }, [username, friend, friendExists]);

  return !friendExists ? (
    <LoadingScreen />
  ) : (
    <Main>
      <Container maxWidth={false} style={styles.container}>
        <Header />
        <Grid container spacing={3}>
          <Grid item xs={12} md={6} lg={7}>
            <Image
              alt={`${friend.twitterName}'s profile picture`}
              src={friend.twitterPfpUrl}
              ratio="1/1"
            />
          </Grid>
          <Grid item xs={12} md={6} lg={5}>
            <MintDetails />
          </Grid>
        </Grid>
      </Container>
    </Main>
  );
};

export default memo(Friend);
