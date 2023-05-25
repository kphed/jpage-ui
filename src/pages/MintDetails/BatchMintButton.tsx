import { memo } from 'react';
import { parseEther } from 'viem';
import { usePrepareContractWrite, useContractWrite } from 'wagmi';
import { Button } from '@mui/material';

const rumaContractAddress = '0xC0BF43A4Ca27e0976195E6661b099742f10507e5';

const BatchMintButton = ({ quantity }: any) => {
  const { config, error }: any = usePrepareContractWrite({
    address: rumaContractAddress,
    abi: [
      {
        inputs: [
          {
            internalType: 'uint256',
            name: 'quantity',
            type: 'uint256',
          },
        ],
        name: 'batchMint',
        outputs: [],
        stateMutability: 'payable',
        type: 'function',
      },
    ],
    args: [quantity],
    functionName: 'batchMint',
    value: parseEther('0.069') * BigInt(quantity),
  });
  const { write }: any = useContractWrite(config);

  return (
    <Button
      fullWidth
      size="large"
      type="submit"
      variant="contained"
      disabled={error}
      onClick={() => write?.()}
    >
      Mint
    </Button>
  );
};

export default memo(BatchMintButton);
