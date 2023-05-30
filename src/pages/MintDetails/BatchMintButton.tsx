import { memo, useCallback, useEffect } from 'react';
import { parseEther } from 'viem';
import { usePrepareContractWrite, useContractWrite, useWaitForTransaction } from 'wagmi';
import { Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import { setInfo, setSuccess, setError, clearSnackbar } from '../../redux/slices/snackbar';

const { REACT_APP_RUMA_CONTRACT_ADDRESS, REACT_APP_RUMA_MINT_PRICE }: any = process.env;

const BatchMintButton = ({ quantity }: any) => {
  const { config }: any = usePrepareContractWrite({
    address: REACT_APP_RUMA_CONTRACT_ADDRESS,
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
    value: parseEther(REACT_APP_RUMA_MINT_PRICE) * BigInt(quantity),
  });
  const { data, error, status, write }: any = useContractWrite(config);
  const { data: waitData, error: waitError }: any = useWaitForTransaction({
    hash: data?.hash,
  });
  const dispatch = useDispatch();
  const setSnackbar = useCallback(async () => {
    if (status === 'loading') {
      dispatch(setInfo('Awaiting user transaction signature'));
    } else if (waitData && !waitError) {
      dispatch(setSuccess(`Transaction confirmed: ${waitData.transactionHash}`));
    } else if (error || waitError) {
      const errorShortMessage = error && error.shortMessage;
      const waitErrorShortMessage = waitError && waitError.shortMessage;

      dispatch(setError(errorShortMessage || waitErrorShortMessage));
    } else if (status === 'idle') {
      dispatch(clearSnackbar());
    }
  }, [dispatch, error, status, waitData, waitError]);

  useEffect(() => {
    (async () => setSnackbar())();
  }, [setSnackbar]);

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
