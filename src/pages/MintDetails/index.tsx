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
  mintedLabel: { textTransform: 'uppercase', mr: 'auto', mt: 1 },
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
              J.PAGE Rumas - Pre-Launch Collection
            </Typography>
          </Link>
          <Typography variant="h3">Early Supporter</Typography>
          <Label variant="soft" color="primary" sx={styles.mintedLabel}>
            {minted} / {totalSupply} Minted
          </Label>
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
