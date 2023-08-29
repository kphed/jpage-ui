import { memo, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Grid, Container, Box, Typography, Stack, Divider } from '@mui/material';
import { useContractRead, useContractEvent, useAccount, useNetwork, usePublicClient } from 'wagmi';
import { formatEther } from 'viem/utils';
import Image from '../components/Image';
import Label from '../components/label';
import Header from './PlainHeader';
import Main from '../layouts/Main';
import LoadingScreen from '../components/loading-screen/LoadingScreen';
import QuantityIncrementer from './friend/QuantityIncrementer';
import BuyButton from './friend/BuyButton';
import SellButton from './friend/SellButton';

const BASE_API_URL = 'https://egap.j.page/friend';
const FS_CONTRACT = '0xD3ea793905002DDe94dfD4217A5887720a51e8EC';
const FS_CONTRACT_ABI = [
  {
    inputs: [
      {
        internalType: 'address',
        name: '_protocol',
        type: 'address',
      },
    ],
    stateMutability: 'nonpayable',
    type: 'constructor',
  },
  {
    inputs: [],
    name: 'InsufficientPayment',
    type: 'error',
  },
  {
    inputs: [],
    name: 'InvalidNumItems',
    type: 'error',
  },
  {
    inputs: [],
    name: 'SpotPriceOverflow',
    type: 'error',
  },
  {
    inputs: [],
    name: 'SpotPriceUnderflow',
    type: 'error',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'trader',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'recipient',
        type: 'address',
      },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'shares',
        type: 'uint256',
      },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'value',
        type: 'uint256',
      },
    ],
    name: 'BuyShares',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'trader',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'recipient',
        type: 'address',
      },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'shares',
        type: 'uint256',
      },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'value',
        type: 'uint256',
      },
    ],
    name: 'SellShares',
    type: 'event',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'owner',
        type: 'address',
      },
    ],
    name: 'balanceOf',
    outputs: [
      {
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        internalType: 'uint128',
        name: 'amount',
        type: 'uint128',
      },
      {
        internalType: 'address',
        name: 'recipient',
        type: 'address',
      },
    ],
    name: 'buyShares',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint128',
        name: 'spotPrice',
        type: 'uint128',
      },
      {
        internalType: 'uint256',
        name: 'numItems',
        type: 'uint256',
      },
    ],
    name: 'getBuyInfo',
    outputs: [
      {
        internalType: 'uint128',
        name: 'newSpotPrice',
        type: 'uint128',
      },
      {
        internalType: 'uint256',
        name: 'inputValue',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'userFee',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'protocolFee',
        type: 'uint256',
      },
    ],
    stateMutability: 'pure',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint128',
        name: 'spotPrice',
        type: 'uint128',
      },
      {
        internalType: 'uint256',
        name: 'numItems',
        type: 'uint256',
      },
    ],
    name: 'getSellInfo',
    outputs: [
      {
        internalType: 'uint128',
        name: 'newSpotPrice',
        type: 'uint128',
      },
      {
        internalType: 'uint256',
        name: 'outputValue',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'userFee',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'protocolFee',
        type: 'uint256',
      },
    ],
    stateMutability: 'pure',
    type: 'function',
  },
  {
    inputs: [],
    name: 'protocol',
    outputs: [
      {
        internalType: 'address',
        name: '',
        type: 'address',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        internalType: 'uint128',
        name: 'amount',
        type: 'uint128',
      },
      {
        internalType: 'address',
        name: 'recipient',
        type: 'address',
      },
    ],
    name: 'sellShares',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
    ],
    name: 'users',
    outputs: [
      {
        internalType: 'uint128',
        name: 'supply',
        type: 'uint128',
      },
      {
        internalType: 'uint128',
        name: 'price',
        type: 'uint128',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
];

const styles = {
  container: { paddingBottom: '48px' },
  stack: {
    p: (theme: any) => ({
      md: theme.spacing(0, 5, 0, 2),
    }),
  },
  link: { textDecoration: 'none' },
  collectionTypography: { color: '#2065d1' },
  mintDetails: { textTransform: 'uppercase', mt: 1 },
  divider: { borderStyle: 'dashed' },
  descriptionTypography: { color: 'text.secondary' },
};

const Description1 = () => (
  <>
    <Typography variant="overline" sx={styles.descriptionTypography}>
      BUILT ON FRIENDTECH
    </Typography>
    <Typography paragraph>
      FriendShares is built on FriendTech and uses the same Twitter usernames and wallet addresses
      (fees from FriendShares are sent to FriendTech wallet addresses which can be withdrawn via the
      FriendTech app).
    </Typography>
  </>
);

const Description2 = () => (
  <>
    <Typography variant="overline" sx={styles.descriptionTypography}>
      NEW AND IMPROVED
    </Typography>
    <Typography paragraph>
      FriendShares improves upon FriendTech with more accessible pricing (cheap starting price and
      each share bought or sold only impacts the price by 0.01%), increases the amount earned by
      your friends (they now receive 8% instead of 5%), and refunds excess ETH when buying shares.
    </Typography>
  </>
);

const Description3 = () => (
  <>
    <Typography variant="overline" sx={styles.descriptionTypography}>
      FRIENDS EARN 60% MORE
    </Typography>
    <Typography paragraph>
      8% goes to your friend&lsquo;s FriendTech wallet and 2% goes to us.
    </Typography>
  </>
);

const NoFriend = () => (
  <Box style={{ display: 'flex', marginTop: '24px' }} justifyContent="center">
    <Typography align="center">
      Friend does not have FriendTech account or wrong chain (please use Base).
    </Typography>
  </Box>
);

const HandleNoFriend = ({ hasError }: { hasError: boolean }) =>
  hasError ? <NoFriend /> : <LoadingScreen />;

const Friend = () => {
  const { chain } = useNetwork();
  const { address } = useAccount();
  const { username } = useParams();
  const [hasError, setHasError]: any = useState(false);
  const [friend, setFriend]: any = useState({});
  const [quantity, setQuantity]: any = useState(1);
  const friendExists = Object.keys(friend).length !== 0;
  const { data: user, refetch: refetchUser }: any = useContractRead({
    chainId: 8453,
    address: FS_CONTRACT,
    abi: FS_CONTRACT_ABI,
    functionName: 'users',
    args: [friend.address],
  });
  const [supply, spotPrice]: any = user || [];
  const { data: buyInfo, refetch: refetchBuyInfo }: any = useContractRead({
    chainId: 8453,
    address: FS_CONTRACT,
    abi: FS_CONTRACT_ABI,
    functionName: 'getBuyInfo',
    args: [spotPrice, BigInt(quantity)],
  });
  const { data: sellInfo, refetch: refetchSellInfo }: any = useContractRead({
    chainId: 8453,
    address: FS_CONTRACT,
    abi: FS_CONTRACT_ABI,
    functionName: 'getSellInfo',
    args: [spotPrice, BigInt(quantity)],
  });
  const { data: balance, refetch: refetchBalance }: any = useContractRead({
    chainId: 8453,
    address: FS_CONTRACT,
    abi: FS_CONTRACT_ABI,
    functionName: 'balanceOf',
    args: [friend.address, address],
  });
  const buyPrice = buyInfo ? buyInfo[1] : BigInt(0);
  const sellPrice = sellInfo ? sellInfo[1] : BigInt(0);
  const formattedBuyPrice = buyInfo ? formatEther(buyPrice).substring(0, 10) : '0.000000000';
  const formattedSellPrice = sellInfo ? formatEther(sellPrice).substring(0, 10) : '0.00000000';

  useContractEvent({
    address: FS_CONTRACT,
    abi: FS_CONTRACT_ABI,
    eventName: 'BuyShares',
    chainId: 8453,
    listener: () => {
      refetchUser();
      refetchBuyInfo();
      refetchSellInfo();
    },
  });
  useContractEvent({
    address: FS_CONTRACT,
    abi: FS_CONTRACT_ABI,
    eventName: 'SellShares',
    chainId: 8453,
    listener: () => {
      refetchUser();
      refetchBuyInfo();
      refetchSellInfo();
    },
  });

  useEffect(() => {
    if (!friendExists && !hasError) {
      (async () => {
        try {
          const data = await (await fetch(`${BASE_API_URL}/${username}`)).json();

          setFriend(JSON.parse(data));
        } catch (err) {
          try {
            const data = await (await fetch(`${BASE_API_URL}/by-user/${username}`)).json();

            setFriend(JSON.parse(data));
          } catch (err2) {
            setHasError(true);
          }
        }
      })();
    }
  }, [username, friend, friendExists, hasError]);

  useEffect(() => {
    if (chain && chain.id !== 8453) {
      setHasError(true);
    }
  }, [chain]);

  return hasError || !friendExists ? (
    <HandleNoFriend hasError={hasError} />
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
            <Stack spacing={3} sx={styles.stack}>
              <Stack spacing={2}>
                <Stack>
                  <Typography
                    component="div"
                    sx={styles.collectionTypography}
                    onClick={() =>
                      window.open(`https://twitter.com/${friend.twitterUsername}`, '_blank')
                    }
                  >
                    @{friend.twitterUsername}
                  </Typography>
                  <Typography variant="h3">{friend.twitterName}</Typography>
                  <Stack direction="row">
                    <Label variant="soft" color="info" sx={{ ...styles.mintDetails, mr: 1 }}>
                      {supply ? supply.toString() : '0'} Total Shares
                    </Label>
                    <Label variant="soft" color="success" sx={styles.mintDetails}>
                      {balance ? balance.toString() : '0'} Owned By You
                    </Label>
                  </Stack>
                </Stack>
                <Stack direction="column" spacing={2}>
                  <Typography variant="h5">
                    Current Price: {spotPrice ? formatEther(spotPrice) : '0'} ETH
                  </Typography>
                  <QuantityIncrementer quantity={quantity} setQuantity={setQuantity} />
                </Stack>
              </Stack>
              <Stack direction="column" spacing={2}>
                <BuyButton
                  friendAddress={friend.address}
                  sharesAmount={quantity}
                  sharesValue={buyPrice}
                  buttonText={`Buy (${formattedBuyPrice} ETH)`}
                />
                <SellButton
                  friendAddress={friend.address}
                  sharesAmount={quantity}
                  sharesValue={sellPrice}
                  buttonText={`Sell (${formattedSellPrice} ETH)`}
                />
              </Stack>
              <Divider sx={styles.divider} />
              <Description1 />
              <Divider sx={styles.divider} />
              <Description2 />
              <Divider sx={styles.divider} />
              <Description3 />
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Main>
  );
};

export default memo(Friend);
