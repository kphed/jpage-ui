import { memo, useCallback, useEffect } from 'react';
import { usePrepareContractWrite, useContractWrite, useWaitForTransaction } from 'wagmi';
import { Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import { setInfo, setSuccess, setError, clearSnackbar } from '../../redux/slices/snackbar';
import { mintConfig, makeBatchMintConfig, transactionStateChangeHandler } from './data/contracts';

interface Props {
  quantity: number;
}

const BatchMint = memo(({ quantity }: Props) => {
  const { config }: any = usePrepareContractWrite(makeBatchMintConfig(quantity));
  const { data, error, status, write }: any = useContractWrite(config);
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

  useEffect(() => {
    (async () => onTransactionStateChange())();
  }, [onTransactionStateChange]);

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
});

const SingleMint = () => {
  const { config }: any = usePrepareContractWrite(mintConfig);
  const { data, error, status, write }: any = useContractWrite(config);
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

  useEffect(() => {
    (async () => onTransactionStateChange())();
  }, [onTransactionStateChange]);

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

const MintButton = ({ quantity }: Props) => {
  return quantity === 1 ? <SingleMint /> : <BatchMint quantity={quantity} />;
};

export default memo(MintButton);
