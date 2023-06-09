import { memo, useState } from 'react';
import BigNumber from 'bignumber.js';
import { useContractRead, useContractEvent } from 'wagmi';
import { Link } from 'react-router-dom';
import { Stack, Divider, Typography } from '@mui/material';
import Label from '../../components/label';
import Details from './Details';
import Description from './Description';
import Attributes from './Attributes';
import MintButton from './MintButton';
import QuantityIncrementer from './QuantityIncrementer';
import {
  nextIdConfig,
  mintPrice,
  contractAddress,
  mintEventConfig,
  batchMintEventConfig,
  maxSupply,
} from './data/contracts';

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
  const { data: nextId, refetch }: any = useContractRead(nextIdConfig);
  const price = new BigNumber(mintPrice).multipliedBy(quantity).toFixed();
  const minted = !nextId ? '0' : (nextId - 1).toLocaleString();
  const totalSupply = parseInt(maxSupply, 10).toLocaleString();

  useContractEvent(mintEventConfig(refetch));
  useContractEvent(batchMintEventConfig(refetch));

  return (
    <Stack spacing={3} sx={styles.stack}>
      <Stack spacing={2}>
        <Stack>
          <Link to={`/collections/${contractAddress}`} style={styles.link}>
            <Typography variant="overline" component="div" sx={styles.collectionTypography}>
              Official J.Page Collection: Rumas
            </Typography>
          </Link>
          <Typography variant="h3">Beta Mint</Typography>
          <Stack direction="row">
            <Label variant="soft" color="error" sx={{ ...styles.mintDetails, mr: 1 }}>
              {minted} Minted
            </Label>
            <Label variant="soft" color="info" sx={{ ...styles.mintDetails, mr: 1 }}>
              {totalSupply} Available
            </Label>
            <Label variant="soft" color="success" sx={styles.mintDetails}>
              {totalSupply} Owned By You
            </Label>
          </Stack>
        </Stack>
        <Stack direction="column" spacing={2}>
          <Typography variant="h5">Price: {price} ETH</Typography>
          <QuantityIncrementer quantity={quantity} setQuantity={setQuantity} nextId={nextId} />
        </Stack>
      </Stack>
      <MintButton quantity={quantity} />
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
