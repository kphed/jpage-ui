import { memo, useCallback, useEffect } from 'react';
import {
  usePrepareContractWrite,
  useContractWrite,
  useWaitForTransaction,
  useAccount,
  useBalance,
} from 'wagmi';
import { parseEther } from 'viem';
import { Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import { setInfo, setSuccess, setError, clearSnackbar } from '../../redux/slices/snackbar';
import { rumasFrontPage, mintPrice } from '../../contracts/constants';
import { mintConfig, batchMintConfig } from '../../contracts/frontPage';
import { transactionStateChangeHandler } from '../../contracts/utils';

const hasSufficientFunds = (quantity: number = 1, balance: bigint = BigInt(0)) => {
  return balance === BigInt(0) ? false : !!(balance > BigInt(quantity) * parseEther(mintPrice));
};

const BatchMint = memo(({ quantity }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    batchMintConfig(rumasFrontPage, quantity, mintPrice)
  );
  const { data, error, status, write, reset }: any = useContractWrite(config);
  const { data: waitData, error: waitError }: any = useWaitForTransaction({
    hash: data?.hash,
  });
  const dispatch = useDispatch();
  const onTransactionStateChange = useCallback(
    async () =>
      transactionStateChangeHandler({
        tx: { status, data, error, waitError, waitData },
        snackbar: { dispatch, setInfo, setSuccess, setError, clearSnackbar },
      }),
    [dispatch, data, error, status, waitData, waitError]
  );
  const hasError = !!(error || waitError || configError);

  // Reset the transaction if the user rejects the transaction
  if (error && error.shortMessage === 'User rejected the request.') {
    reset();
  }

  useEffect(() => {
    (async () => onTransactionStateChange())();
  }, [onTransactionStateChange]);

  return (
    <Button
      fullWidth
      size="large"
      type="submit"
      variant="contained"
      disabled={hasError}
      onClick={() => write?.()}
    >
      {hasError ? 'Error' : 'Mint'}
    </Button>
  );
});

const SingleMint = () => {
  const { config, error: configError }: any = usePrepareContractWrite(
    mintConfig(rumasFrontPage, mintPrice)
  );
  const { data, error, status, write, reset }: any = useContractWrite(config);
  const { data: waitData, error: waitError }: any = useWaitForTransaction({
    hash: data?.hash,
  });
  const dispatch = useDispatch();
  const onTransactionStateChange = useCallback(
    () =>
      transactionStateChangeHandler({
        tx: { status, data, error, waitError, waitData },
        snackbar: { dispatch, setInfo, setSuccess, setError, clearSnackbar },
      }),
    [dispatch, data, error, status, waitData, waitError]
  );
  const hasError = !!(error || waitError || configError);

  // Reset the transaction if the user rejects the transaction
  if (error && error.shortMessage === 'User rejected the request.') {
    reset();
  }

  useEffect(() => {
    (async () => onTransactionStateChange())();
  }, [onTransactionStateChange]);

  return (
    <Button
      fullWidth
      size="large"
      type="submit"
      variant="contained"
      disabled={hasError}
      onClick={() => write?.()}
    >
      {hasError ? 'Error' : 'Mint'}
    </Button>
  );
};

const InsufficientFunds = () => (
  <Button fullWidth size="large" type="submit" variant="contained" disabled>
    Insufficient Funds
  </Button>
);

const MintButton = ({ quantity }: any) => {
  const { address } = useAccount();
  const { data: balance } = useBalance({ address });
  const sufficientFunds: boolean = hasSufficientFunds(quantity, balance && balance.value);
  const mintButton = quantity === 1 ? <SingleMint /> : <BatchMint quantity={quantity} />;

  return !sufficientFunds ? <InsufficientFunds /> : mintButton;
};

export default memo(MintButton);
