import { memo, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { usePrepareContractWrite, useContractWrite, useWaitForTransaction } from 'wagmi';
import { rumasFrontPage } from 'src/contracts/constants';
import { batchEditConfig } from 'src/contracts/frontPage';
import { transactionStateChangeHandler } from 'src/contracts/utils';
import { setInfo, setSuccess, setError, clearSnackbar } from 'src/redux/slices/snackbar';
import PreparedButton from './PreparedButton';

const EditButton = ({ ids, prices }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    batchEditConfig(
      rumasFrontPage,
      ids,
      prices.map((price: any) => `${price}`)
    )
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
  const hasError = !!(
    error ||
    waitError ||
    configError ||
    !ids.length ||
    !prices.length ||
    ids.length !== prices.length
  );

  // Reset the transaction if the user rejects the transaction
  if (error && error.shortMessage === 'User rejected the request.') {
    reset();
  }

  useEffect(() => {
    (async () => onTransactionStateChange())();
  }, [onTransactionStateChange]);

  return <PreparedButton hasError={hasError} contractWrite={write} />;
};

export default memo(EditButton);
