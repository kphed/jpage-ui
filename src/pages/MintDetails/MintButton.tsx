import { memo } from 'react';
import { parseEther } from 'viem';
import { usePrepareContractWrite, useContractWrite } from 'wagmi';
import { Button } from '@mui/material';

const rumaContractAddress = '0xC0BF43A4Ca27e0976195E6661b099742f10507e5';

const MintButton = () => {
  const { config }: any = usePrepareContractWrite({
    address: rumaContractAddress,
    abi: [
      {
        inputs: [],
        name: 'mint',
        outputs: [],
        stateMutability: 'payable',
        type: 'function',
      },
    ],
    functionName: 'mint',
    value: parseEther('0.069'),
  });
  const { data, error, status, write }: any = useContractWrite(config);

  console.log('\n===\n');
  console.log('data', data);
  console.log('error', error);
  console.log('status', status);
  console.log('\n===\n');

  return (
    <Button
      fullWidth
      size="large"
      type="submit"
      variant="contained"
      disabled={!!error}
      onClick={() => write?.()}
    >
      Mint
    </Button>
  );
};

export default memo(MintButton);
