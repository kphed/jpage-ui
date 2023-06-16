import { memo, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { usePrepareContractWrite, useContractWrite, useWaitForTransaction } from 'wagmi';
import { Button } from '@mui/material';
import { rumasFrontPage } from 'src/contracts/constants';
import { cancelConfig } from 'src/contracts/frontPage';
import { transactionStateChangeHandler } from 'src/contracts/utils';
import { setInfo, setSuccess, setError, clearSnackbar } from 'src/redux/slices/snackbar';

const CancelButton = ({ connected, id }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    cancelConfig(rumasFrontPage, id)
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
      style={{ backgroundColor: '#919EAB' }}
      disabled={!connected || hasError}
      onClick={() => write?.()}
    >
      Cancel
    </Button>
  );
};

export default memo(CancelButton);
