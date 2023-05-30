import { memo, useCallback, useEffect } from 'react';
import { Button } from '@mui/material';
import { useContractWrite, usePrepareContractWrite } from 'wagmi';
import { useDispatch } from 'react-redux';
import { setInfo, setSuccess, setError, clearSnackbar } from '../../../redux/slices/snackbar';
import CustomConnectButton from './CustomConnectButton';

const DeployButton = ({ collectionAddress }: any) => {
  const { config }: any = usePrepareContractWrite({
    address: '0x5E5713a0d915701F464DEbb66015adD62B2e6AE9',
    abi: [
      {
        inputs: [
          {
            internalType: 'contract ERC721',
            name: 'collection',
            type: 'address',
          },
        ],
        name: 'createPage',
        outputs: [
          {
            internalType: 'address',
            name: 'page',
            type: 'address',
          },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
      },
    ],
    functionName: 'createPage',
    args: [collectionAddress],
  });
  const { data, error, isLoading, isSuccess, isError, write } = useContractWrite(config);
  const dispatch = useDispatch();

  const setSnackbar = useCallback(async () => {
    if (isLoading) {
      dispatch(setInfo({ text: 'User confirming request' }));
    } else if (data && isSuccess) {
      const truncatedHash = `${data.hash.slice(0, 6)}...${data.hash.slice(-4)}`;

      dispatch(setSuccess({ text: `Transaction confirmed: ${truncatedHash}` }));
    } else if (error && isError) {
      dispatch(setError({ text: error.message }));
    } else if (!isLoading && !isSuccess && !isError) {
      dispatch(clearSnackbar());
    }
  }, [dispatch, data, error, isLoading, isSuccess, isError]);

  useEffect(() => {
    (async () => setSnackbar())();
  }, [setSnackbar]);

  return (
    <Button fullWidth size="large" type="submit" variant="contained" onClick={() => write?.()}>
      Deploy Market
    </Button>
  );
};

const Buttons = ({ address, collectionAddress, contractExists }: any) => {
  let button;

  if (contractExists === false) {
    button = <DeployButton collectionAddress={collectionAddress} />;
  } else {
    button = (
      <Button fullWidth size="large" type="submit" variant="contained" disabled>
        Coming Soon
      </Button>
    );
  }

  return !address ? <CustomConnectButton /> : button;
};

export default memo(Buttons);
