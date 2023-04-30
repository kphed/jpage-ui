import { useState } from 'react';
import { useAccount, usePrepareContractWrite, useContractWrite, useContractRead } from 'wagmi';
import {
  Stack,
  Button,
  Divider,
  Typography,
  Dialog,
  TextField,
  InputAdornment,
} from '@mui/material';
import { BigNumber } from 'bignumber.js';
import Label from '../components/label';
import Image from '../components/image';
import { useSnackbar, VariantType, SnackbarOrigin } from '../components/snackbar';

const MOONBOOK: any = '0xb04cb6c52e73cf3e2753776030ce85a36549c9c2';

const toWei = (int: number | string | BigNumber) =>
  new BigNumber(int).multipliedBy(1e18).toFixed(0);

const ApproveActionButton = ({ collectionAddress }: any) => {
  const { config, error }: any = usePrepareContractWrite({
    address: collectionAddress,
    abi: [
      {
        inputs: [
          {
            internalType: 'address',
            name: 'operator',
            type: 'address',
          },
          {
            internalType: 'bool',
            name: 'approved',
            type: 'bool',
          },
        ],
        name: 'setApprovalForAll',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
    ],
    functionName: 'setApprovalForAll',
    args: [MOONBOOK, true],
  });
  const { data, isLoading, isSuccess, write } = useContractWrite(config);

  console.log('\n\n\n');
  console.log('setApprovalForAll');
  console.log('data', data);
  console.log('isLoading', isLoading);
  console.log('isSuccess', isSuccess);
  console.log('\n\n\n');

  return (
    <Button fullWidth size="large" type="submit" variant="contained" onClick={() => write?.()}>
      Approve
    </Button>
  );
};

const ListActionButton = ({ id, price }: any) => {
  const { config, error }: any = usePrepareContractWrite({
    address: MOONBOOK,
    abi: [
      {
        inputs: [
          {
            internalType: 'uint256',
            name: 'id',
            type: 'uint256',
          },
          {
            internalType: 'uint96',
            name: 'price',
            type: 'uint96',
          },
        ],
        name: 'list',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
      },
    ],
    functionName: 'list',
    args: [id, price],
  });
  const { data, isLoading, isSuccess, write } = useContractWrite(config);

  console.log('\n\n\n');
  console.log('list');
  console.log('data', data);
  console.log('isLoading', isLoading);
  console.log('isSuccess', isSuccess);
  console.log('\n\n\n');

  return (
    <Button fullWidth size="large" type="submit" variant="contained" onClick={() => write?.()}>
      List
    </Button>
  );
};

const ListButtons = ({ id, price, collectionAddress }: any) =>
  price.isZero() ? (
    <Button fullWidth size="large" type="submit" variant="contained" disabled>
      List
    </Button>
  ) : (
    <ListActionButton id={id} collectionAddress={collectionAddress} price={toWei(price)} />
  );

const ListDialog = ({ id, owner, collectionAddress, open, handleClose }: any) => {
  const [price, setPrice] = useState(new BigNumber(0));
  const {
    data: isApprovedForAll,
    isError,
    isLoading,
  } = useContractRead({
    address: collectionAddress,
    abi: [
      {
        inputs: [
          {
            internalType: 'address',
            name: '',
            type: 'address',
          },
          {
            internalType: 'address',
            name: '',
            type: 'address',
          },
        ],
        name: 'isApprovedForAll',
        outputs: [
          {
            internalType: 'bool',
            name: '',
            type: 'bool',
          },
        ],
        stateMutability: 'view',
        type: 'function',
      },
    ],
    functionName: 'isApprovedForAll',
    args: [owner, MOONBOOK],
  });

  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={handleClose}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ pt: 2.5, px: 3 }}
      >
        <Typography variant="h6">Price</Typography>

        <Button size="small" sx={{ alignSelf: 'flex-end' }} onClick={handleClose}>
          Cancel
        </Button>
      </Stack>

      <Stack sx={{ p: 2.5 }} spacing={3}>
        <TextField
          type="number"
          value={price}
          onChange={({ target: { value } }) => {
            setPrice(new BigNumber(value));
          }}
          placeholder="Search..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Image
                  alt="Opensea Logo"
                  src="/assets/logos/eth.png"
                  sx={{ height: '24px', width: '24px' }}
                />
              </InputAdornment>
            ),
          }}
        />
        {isApprovedForAll ? (
          <ListButtons id={id} price={price} collectionAddress={collectionAddress} />
        ) : (
          <ApproveActionButton collectionAddress={collectionAddress} />
        )}
      </Stack>
    </Dialog>
  );
};

const MarketplaceIcons = () => (
  <Stack
    direction="row"
    alignItems="center"
    spacing={1}
    sx={{
      paddingTop: '8px',
      paddingBottom: '8px',
    }}
  >
    <Image
      alt="Opensea Logo"
      src="/assets/logos/jpage-logo.png"
      sx={{ height: '24px', width: '24px' }}
    />
    <Image
      alt="Opensea Logo"
      src="/assets/logos/opensea-logo.png"
      sx={{ height: '24px', width: '24px', opacity: 0.25 }}
    />
    <Image
      alt="Blur Logo"
      src="/assets/logos/blur-logo.png"
      sx={{ height: '24px', width: '24px', opacity: 0.25 }}
    />
  </Stack>
);

const Header = ({ name, userIsOwner, owner }: any) => {
  const truncatedAddress = `${owner.slice(0, 6)}...${owner.slice(owner.length - 6)}`;

  return (
    <Stack spacing={2}>
      <Stack>
        <Typography variant="h3">{name}</Typography>
        <Typography variant="caption" component="div" sx={{ color: 'text.secondary' }}>
          Owned by {userIsOwner ? 'you' : truncatedAddress}
        </Typography>
      </Stack>
      <MarketplaceIcons />
      <Stack direction="row" alignItems="center" spacing={0.5}>
        <Typography variant="h5">Price: 1.00 ETH</Typography>
      </Stack>
    </Stack>
  );
};

const ActionButtons = ({ id, owner, collectionAddress, userIsOwner }: any) => {
  const [open, setOpen] = useState(false);
  const openDialog = () => setOpen(true);
  const closeDialog = () => setOpen(false);

  return userIsOwner ? (
    <>
      <ListDialog
        id={id}
        owner={owner}
        collectionAddress={collectionAddress}
        open={open}
        handleClose={closeDialog}
      />
      <Stack direction="row" spacing={2}>
        <Button fullWidth size="large" type="submit" variant="contained" onClick={openDialog}>
          List
        </Button>
      </Stack>
    </>
  ) : (
    <Stack direction="row" spacing={2}>
      <Button
        fullWidth
        disabled={false}
        size="large"
        color="warning"
        variant="contained"
        onClick={() => {}}
        sx={{ whiteSpace: 'nowrap' }}
      >
        Offer
      </Button>

      <Button fullWidth size="large" type="submit" variant="contained">
        Buy
      </Button>
    </Stack>
  );
};

const Description = ({ description }: any) => (
  <>
    <Typography variant="overline" sx={{ color: 'text.secondary' }}>
      DESCRIPTION
    </Typography>
    <Typography paragraph>{description}</Typography>
  </>
);

const Attributes = ({ attributes }: any) => (
  <>
    <Typography variant="overline" sx={{ color: 'text.secondary' }}>
      ATTRIBUTES
    </Typography>

    {attributes.map(({ trait_type, value }: any) => (
      <Stack
        key={`${trait_type}: ${value}`}
        direction="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Typography variant="subtitle2">{trait_type}</Typography>
        <div>
          <Label variant="soft" color="primary" sx={{ textTransform: 'uppercase', mr: 'auto' }}>
            {value}
          </Label>
        </div>
      </Stack>
    ))}
  </>
);

const ProductDetailsSummary = ({
  id,
  collectionAddress,
  owner,
  name,
  description,
  attributes,
}: any) => {
  const { address }: any = useAccount();
  const userIsOwner = address.toLowerCase() === owner.toLowerCase();

  return (
    <Stack
      spacing={3}
      sx={{
        p: (theme) => ({
          md: theme.spacing(0, 5, 0, 2),
        }),
      }}
    >
      <Header name={name} userIsOwner={userIsOwner} owner={owner} />
      <ActionButtons
        id={id}
        owner={owner}
        collectionAddress={collectionAddress}
        userIsOwner={userIsOwner}
      />
      <Divider sx={{ borderStyle: 'dashed' }} />
      <Description description={description} />
      <Divider sx={{ borderStyle: 'dashed' }} />
      <Attributes attributes={attributes} />
    </Stack>
  );
};

export default ProductDetailsSummary;
