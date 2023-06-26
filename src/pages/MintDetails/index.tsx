import { memo, useState } from 'react';
import BigNumber from 'bignumber.js';
import { useAccount, useContractRead, useContractEvent } from 'wagmi';
import { Stack, Divider, Typography, Button } from '@mui/material';
import LoadingScreen from 'src/components/loading-screen/LoadingScreen';
import Label from '../../components/label';
import Details from './Details';
import Description from './Description';
import Attributes from './Attributes';
import MintButton from './MintButton';
import QuantityIncrementer from './QuantityIncrementer';
import {
  rumasFrontPage,
  rumasFrontPageReader,
  mintPrice,
  maxSupply,
} from '../../contracts/constants';
import { decodeListingsByAccount } from '../../contracts/utils';
import { nextIdConfig, mintEventConfig, batchMintEventConfig } from '../../contracts/frontPage';
import { balanceOfConfig, listingsByAccountConfig } from '../../contracts/frontPageReader';

const styles = {
  stack: {
    p: (theme: any) => ({
      md: theme.spacing(0, 5, 0, 2),
    }),
  },
  link: { textDecoration: 'none' },
  collectionTypography: { color: '#2065d1' },
  mintDetails: { textTransform: 'uppercase', mt: 1 },
  divider: { borderStyle: 'dashed' },
};

const MintDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const { address } = useAccount();
  const {
    data: nextId,
    refetch: nextIdRefetch,
    isLoading: nextIdIsLoading,
  }: any = useContractRead(nextIdConfig(rumasFrontPage));
  const {
    data: balance,
    refetch: balanceOfRefetch,
    isLoading: balanceIsLoading,
  }: any = useContractRead(balanceOfConfig(rumasFrontPageReader, address));
  const {
    data: listings,
    refetch: listingsRefetch,
    isLoading: listingsIsLoading,
  }: any = useContractRead(listingsByAccountConfig(rumasFrontPageReader, address));
  const price = new BigNumber(mintPrice).multipliedBy(quantity).toFixed();
  const minted = !Number(nextId) ? '0' : (Number(nextId) - 1).toLocaleString();
  const totalSupply = parseInt(maxSupply, 10).toLocaleString();
  const listingsCount: any =
    listings && listings.data !== '0x' ? decodeListingsByAccount(listings.data)?.length : 0;
  const balanceOf = address ? (Number(balance) + listingsCount).toLocaleString() : '0';
  const onMintEvent = () => {
    nextIdRefetch();
    balanceOfRefetch();
    listingsRefetch();
  };

  useContractEvent(mintEventConfig(rumasFrontPage, onMintEvent));
  useContractEvent(batchMintEventConfig(rumasFrontPage, onMintEvent));

  return nextIdIsLoading || balanceIsLoading || listingsIsLoading ? (
    <LoadingScreen />
  ) : (
    <Stack spacing={3} sx={styles.stack}>
      <Stack spacing={2}>
        <Stack>
          <Typography variant="overline" component="div" sx={styles.collectionTypography}>
            Official J.Page Collection: Rumas
          </Typography>
          <Typography variant="h3">Beta Mint</Typography>
          <Stack direction="row">
            <Label variant="soft" color="error" sx={{ ...styles.mintDetails, mr: 1 }}>
              {minted} Minted
            </Label>
            <Label variant="soft" color="info" sx={{ ...styles.mintDetails, mr: 1 }}>
              {totalSupply} Supply
            </Label>
            <Label variant="soft" color="success" sx={styles.mintDetails}>
              {balanceOf} Owned By You
            </Label>
          </Stack>
        </Stack>
        <Stack direction="column" spacing={2}>
          <Typography variant="h5">Price: {price} ETH</Typography>
          <QuantityIncrementer quantity={quantity} setQuantity={setQuantity} nextId={nextId} />
        </Stack>
      </Stack>
      {!address ? (
        <Button fullWidth size="large" type="submit" variant="contained" disabled>
          Mint
        </Button>
      ) : (
        <MintButton address={address} quantity={quantity} />
      )}
      <Divider sx={styles.divider} />
      <Description />
      <Divider sx={styles.divider} />
      <Details />
      <Divider sx={styles.divider} />
      <Attributes />
    </Stack>
  );
};

export default memo(MintDetails);
