import { parseEther } from 'viem';

const {
  REACT_APP_RUMAS_CONTRACT_ADDRESS,
  REACT_APP_RUMAS_READER_CONTRACT_ADDRESS,
  REACT_APP_RUMAS_MINT_PRICE,
  REACT_APP_RUMAS_MAX_SUPPLY,
}: any = process.env;

export const contractAddress = REACT_APP_RUMAS_CONTRACT_ADDRESS;
export const mintPrice = REACT_APP_RUMAS_MINT_PRICE;
export const maxSupply = REACT_APP_RUMAS_MAX_SUPPLY;

export const nextIdConfig: any = {
  address: REACT_APP_RUMAS_CONTRACT_ADDRESS,
  abi: [
    {
      inputs: [],
      name: 'nextId',
      outputs: [
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
  ],
  functionName: 'nextId',
};

export const makeBalanceOfConfig: any = (owner: string) => ({
  address: REACT_APP_RUMAS_READER_CONTRACT_ADDRESS,
  abi: [
    {
      inputs: [
        {
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
      ],
      name: 'balanceOf',
      outputs: [
        {
          internalType: 'uint256',
          name: 'balance',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
  ],
  functionName: 'balanceOf',
  args: [owner],
});

export const mintConfig: any = {
  address: REACT_APP_RUMAS_CONTRACT_ADDRESS,
  abi: [
    {
      inputs: [],
      name: 'mint',
      outputs: [],
      stateMutability: 'payable',
      type: 'function',
    },
  ],
  functionName: 'mint',
  value: parseEther(REACT_APP_RUMAS_MINT_PRICE),
};

export const makeBatchMintConfig: any = (quantity: number) => ({
  address: REACT_APP_RUMAS_CONTRACT_ADDRESS,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'quantity',
          type: 'uint256',
        },
      ],
      name: 'batchMint',
      outputs: [],
      stateMutability: 'payable',
      type: 'function',
    },
  ],
  args: [quantity],
  functionName: 'batchMint',
  value: parseEther(REACT_APP_RUMAS_MINT_PRICE) * BigInt(quantity),
});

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

export const mintEventConfig = (callback: any) => ({
  address: REACT_APP_RUMAS_CONTRACT_ADDRESS,
  abi: [
    {
      anonymous: false,
      inputs: [],
      name: 'Mint',
      type: 'event',
    },
  ],
  eventName: 'Mint',
  listener() {
    if (callback) callback();
  },
});

export const batchMintEventConfig = (callback: any) => ({
  address: REACT_APP_RUMAS_CONTRACT_ADDRESS,
  abi: [
    {
      anonymous: false,
      inputs: [],
      name: 'BatchMint',
      type: 'event',
    },
  ],
  eventName: 'BatchMint',
  listener() {
    if (callback) callback();
  },
});

export const hasSufficientFunds = (quantity: number, balance: bigint) => {
  return balance === BigInt(0)
    ? false
    : !!(balance > BigInt(quantity) * parseEther(REACT_APP_RUMAS_MINT_PRICE));
};
