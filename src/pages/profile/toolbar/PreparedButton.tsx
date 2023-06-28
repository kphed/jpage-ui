import { memo, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useContractWrite, useWaitForTransaction } from 'wagmi';
import { Button } from '@mui/material';
import { transactionStateChangeHandler } from 'src/contracts/utils';
import { setInfo, setSuccess, setError, clearSnackbar } from 'src/redux/slices/snackbar';

const PreparedButton = ({ configError, contractWriteConfig, refetch }: any) => {
  const { data, error, status, write, reset }: any = useContractWrite(contractWriteConfig);
  const { data: waitData, error: waitError }: any = useWaitForTransaction({
    hash: data?.hash,
  });
  const dispatch = useDispatch();
  const onTransactionStateChange = useCallback(
    () =>
      transactionStateChangeHandler({
        tx: { status, data, error, waitError, waitData },
        snackbar: { dispatch, setInfo, setSuccess, setError, clearSnackbar },
        successCallback: refetch,
      }),
    [dispatch, data, error, status, waitData, waitError, refetch]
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
      style={{ width: '100px' }}
      size="large"
      type="submit"
      variant="contained"
      disabled={hasError}
      onClick={write}
    >
      Submit
    </Button>
  );
};

export default memo(PreparedButton);
