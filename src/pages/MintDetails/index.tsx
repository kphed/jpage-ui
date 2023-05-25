import { memo, useState } from 'react';
import BigNumber from 'bignumber.js';
import { useContractRead } from 'wagmi';
import { Link } from 'react-router-dom';
import { Stack, Divider, Typography } from '@mui/material';
import Label from '../../components/label';
import Attributes from './Attributes';
import MintButton from './MintButton';
import BatchMintButton from './BatchMintButton';
import QuantityIncrementer from './QuantityIncrementer';

const rumaContractAddress = '0xC0BF43A4Ca27e0976195E6661b099742f10507e5';

const description1 = `Dive into 'Rumas', a technicolor universe where each vibrant figure is a conduit of celestial blessings. Scored a red one? Fortune will smile upon you. Caught a pink one? Expect romance to bloom. Assemble all 7 colors, and anticipate blessings that outshine unicorns.`;

const description2 = `'Rumas' is more than a treasure trove of fortunes. It's your gateway to pioneering NFT innovation, hand-in-hand with J.Page - a royalty-free, no-fee marketplace with the lowest gas prices.`;

const attributes = [
  {
    trait_type: 'Blessing',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Background',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Face',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Eyewear',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Headgear',
    value: 'Unrevealed',
  },
  {
    trait_type: 'Shell',
    value: 'Unrevealed',
  },
];

const MintDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const { data: currentIndex } = useContractRead({
    address: rumaContractAddress,
    abi: [
      {
        inputs: [],
        name: 'currentIndex',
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
    ],
    functionName: 'currentIndex',
    cacheOnBlock: true,
    structuralSharing: (a: any, b: any) => {
      const aStr = a ? a.toString() : '0';
      const bStr = b ? b.toString() : '0';

      return aStr === bStr ? aStr : bStr;
    },
  });
  const price = new BigNumber('0.069').multipliedBy(quantity).toFixed(3);

  return (
    <Stack
      spacing={3}
      sx={{
        p: (theme) => ({
          md: theme.spacing(0, 5, 0, 2),
        }),
      }}
    >
      <Stack spacing={2}>
        <Stack>
          <Link to="/collections/0x" style={{ textDecoration: 'none' }}>
            <Typography variant="overline" component="div" sx={{ color: '#2065d1' }}>
              JPAGE Rumas - Beta Exclusive
            </Typography>
          </Link>
          <Typography variant="h3">Early Supporter Mint</Typography>
          <Label
            variant="soft"
            color="primary"
            sx={{ textTransform: 'uppercase', mr: 'auto', mt: 1 }}
          >
            {currentIndex === undefined ? '...' : currentIndex} / 10,000 Minted
          </Label>
        </Stack>
        <Stack direction="column" spacing={2}>
          <Typography variant="h5">Price: {price} ETH</Typography>
          <QuantityIncrementer
            quantity={quantity}
            setQuantity={setQuantity}
            currentIndex={currentIndex}
          />
        </Stack>
      </Stack>
      {quantity === 1 ? <MintButton /> : <BatchMintButton quantity={quantity} />}
      <Divider sx={{ borderStyle: 'dashed' }} />
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        DESCRIPTION
      </Typography>
      <Typography paragraph>{description1}</Typography>
      <Typography paragraph>{description2}</Typography>
      <Divider sx={{ borderStyle: 'dashed' }} />
      <Attributes attributes={attributes} />
    </Stack>
  );
};

export default memo(MintDetails);
