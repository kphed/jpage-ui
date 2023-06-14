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
