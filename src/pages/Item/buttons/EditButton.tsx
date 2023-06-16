import { memo, useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { usePrepareContractWrite, useContractWrite, useWaitForTransaction } from 'wagmi';
import { Stack, Button, TextField } from '@mui/material';
import { rumasFrontPage } from 'src/contracts/constants';
import { editConfig } from 'src/contracts/frontPage';
import { transactionStateChangeHandler } from 'src/contracts/utils';
import { setInfo, setSuccess, setError, clearSnackbar } from 'src/redux/slices/snackbar';

const PreparedEditButton = ({ id, price }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    editConfig(rumasFrontPage, id, `${price}`)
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
      Update
    </Button>
  );
};

const EditButton = ({ connected, id }: any) => {
  const [price, setPrice] = useState(0);

  return (
    <Stack direction="row" spacing={2}>
      <TextField
        fullWidth
        label="New Price (ETH)"
        value={price}
        disabled={!connected}
        onChange={(e) => setPrice(parseFloat(e.target.value))}
        type="number"
        inputProps={{
          style: {
            height: '16px',
          },
        }}
      />
      {price ? (
        <PreparedEditButton id={id} price={price} />
      ) : (
        <Button fullWidth size="large" type="submit" variant="contained" disabled={!connected}>
          Update
        </Button>
      )}
    </Stack>
  );
};

export default memo(EditButton);
