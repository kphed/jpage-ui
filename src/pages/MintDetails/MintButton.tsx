import { memo, useCallback, useEffect } from 'react';
import { usePrepareContractWrite, useContractWrite, useWaitForTransaction } from 'wagmi';
import { Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import { setInfo, setSuccess, setError, clearSnackbar } from '../../redux/slices/snackbar';
import { mintConfig, makeBatchMintConfig, transactionStateChangeHandler } from './data/contracts';

interface Props {
  quantity: number;
}

const getErrorMsg = (configError: any, writeError: any, waitError: any) => {
  if (configError) {
    switch (configError.shortMessage) {
      case 'The total cost (gas * gas fee + value) of executing this transaction exceeds the balance of the account.':
        return 'Insufficient Funds';
      default:
        return 'Error';
    }
  }

  return 'Error';
};

const BatchMint = memo(({ quantity }: Props) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    makeBatchMintConfig(quantity)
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
  const errorMsg = hasError ? getErrorMsg(configError, error, waitError) : '';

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
      {hasError ? errorMsg : 'Mint'}
    </Button>
  );
});

const SingleMint = () => {
  const { config, error: configError }: any = usePrepareContractWrite(mintConfig);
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
  const errorMsg = hasError ? getErrorMsg(configError, error, waitError) : '';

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
      {hasError ? errorMsg : 'Mint'}
    </Button>
  );
};

const MintButton = ({ quantity }: Props) => {
  return quantity === 1 ? <SingleMint /> : <BatchMint quantity={quantity} />;
};

export default memo(MintButton);
