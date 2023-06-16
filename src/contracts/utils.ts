import { AbiCoder } from 'ethers';

export const transactionStateChangeHandler = async ({ tx, snackbar }: any) => {
  const { status, data, error, waitData, waitError } = tx;
  const { dispatch, setInfo, setSuccess, setError, clearSnackbar } = snackbar;

  if (status === 'loading') {
    dispatch(setInfo({ text: 'Transaction pending.' }));
  } else if (waitData && !waitError) {
    dispatch(
      setSuccess({
        text: `Transaction successful!`,
        externalLink: `https://etherscan.io/tx/${waitData.transactionHash}`,
        externalLinkText: 'Etherscan',
      })
    );
  } else if (error || waitError) {
    const errorShortMessage = error && error.shortMessage;
    const waitErrorShortMessage = waitError && waitError.shortMessage;

    if (errorShortMessage === 'User rejected the request.') {
      dispatch(clearSnackbar());

      return;
    }

    dispatch(
      setError({
        text: errorShortMessage || waitErrorShortMessage,
        ...(data
          ? { externalLink: `https://etherscan.io/tx/${data.hash}`, externalLinkText: 'Etherscan' }
          : {}),
      })
    );
  } else if (status === 'idle') {
    dispatch(clearSnackbar());
  }
};

export const decodeAllListings = (listings: string) => {
  const abiCoder = AbiCoder.defaultAbiCoder();
  const listingsWithoutPrefix = listings.slice(2).match(/.{1,192}/g);

  return listingsWithoutPrefix?.map((listing) => {
    const data = abiCoder.decode(['uint256', 'address', 'uint96'], `0x${listing}`);

    return {
      id: data[0],
      seller: data[1],
      price: data[2],
    };
  });
};

export const decodeListingsByAccount = (listings: string) => {
  const abiCoder = AbiCoder.defaultAbiCoder();
  const listingsWithoutPrefix = listings.slice(2).match(/.{1,128}/g);

  return listingsWithoutPrefix?.map((listing) => {
    const data = abiCoder.decode(['uint256', 'uint96'], `0x${listing}`);

    return {
      id: data[0],
      price: data[1],
    };
  });
};
