import { useState } from 'react';
import { useContractRead } from 'wagmi';
import { Stack, Button, Typography, Dialog, TextField, InputAdornment } from '@mui/material';
import { BigNumber } from 'bignumber.js';
import Image from '../../Image';
import ApproveButton from '../buttons/ApproveButton';
import ListButtons from '../buttons/ListButtons';

const MOONBOOK: any = '0xb04cb6c52e73cf3e2753776030ce85a36549c9c2';

const ListDialog = ({ id, owner, collectionAddress, open, handleClose }: any) => {
  const [price, setPrice] = useState(new BigNumber(0));
  const { data: isApprovedForAll } = useContractRead({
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
          <ApproveButton collectionAddress={collectionAddress} />
        )}
      </Stack>
    </Dialog>
  );
};

export default ListDialog;
